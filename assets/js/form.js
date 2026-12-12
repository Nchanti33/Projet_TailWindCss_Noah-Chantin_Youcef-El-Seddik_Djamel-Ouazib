/*
 * Nomade — validation des formulaires marqués data-validate
 *
 * - S'appuie sur l'API de validation HTML (required, type, pattern, min…)
 *   et affiche des messages en français sous chaque champ.
 * - Les classes Tailwind ajoutées/retirées sont écrites EN ENTIER ci-dessous
 *   pour que Tailwind les détecte (cf. chapitre 9 : classes détectables).
 * - Retour visuel : bordure rouge/verte, message d'erreur, bandeau de
 *   synthèse en cas d'erreur, bandeau de succès après l'envoi simulé.
 */

const stateClasses = {
  invalid: [
    "border-red-600",
    "focus:border-red-600",
    "focus:ring-red-600/20",
    "dark:border-red-400",
  ],
  valid: ["border-brand-600", "dark:border-brand-400"],
};

const messages = {
  valueMissing: "Ce champ est obligatoire.",
  typeMismatch: {
    email: "Saisissez une adresse e-mail valide (ex. : prenom@exemple.fr).",
    tel: "Saisissez un numéro de téléphone valide.",
    default: "Le format de cette valeur est incorrect.",
  },
  patternMismatch: "Le format de cette valeur est incorrect.",
  tooShort: (field) => `Saisissez au moins ${field.minLength} caractères.`,
  rangeUnderflow: (field) =>
    field.type === "date"
      ? "Choisissez une date à partir d’aujourd’hui."
      : `La valeur minimale est ${field.min}.`,
  rangeOverflow: (field) => `La valeur maximale est ${field.max}.`,
};

function getMessage(field) {
  const v = field.validity;
  if (v.valueMissing) return field.dataset.msgRequired || messages.valueMissing;
  if (v.typeMismatch) return messages.typeMismatch[field.type] || messages.typeMismatch.default;
  if (v.patternMismatch) return field.dataset.msgPattern || messages.patternMismatch;
  if (v.tooShort) return messages.tooShort(field);
  if (v.rangeUnderflow) return messages.rangeUnderflow(field);
  if (v.rangeOverflow) return messages.rangeOverflow(field);
  if (v.customError) return field.validationMessage;
  return "Valeur invalide.";
}

// Le conteneur d'un champ porte data-field ; il contient le <p data-error>
function getErrorElement(field) {
  return field.closest("[data-field]")?.querySelector("[data-error]");
}

function setFieldState(field, isValid) {
  const error = getErrorElement(field);
  // Pour les groupes radio / checkbox on ne colore pas les cases elles-mêmes
  const isChoice = field.type === "radio" || field.type === "checkbox";

  if (!isChoice) {
    field.classList.remove(...stateClasses.invalid, ...stateClasses.valid);
    field.classList.add(...(isValid ? stateClasses.valid : stateClasses.invalid));
  }

  const group =
    field.type === "radio" ? field.form.querySelectorAll(`[name="${field.name}"]`) : [field];
  group.forEach((input) => input.setAttribute("aria-invalid", String(!isValid)));

  if (error) {
    error.textContent = isValid ? "" : getMessage(field);
    error.classList.toggle("hidden", isValid);
  }
}

function validateField(field) {
  // Règle métier : la date de retour doit suivre la date de départ
  if (field.name === "retour") {
    const depart = field.form.elements.depart;
    field.setCustomValidity(
      field.value && depart.value && field.value <= depart.value
        ? "La date de retour doit être postérieure à la date de départ."
        : "",
    );
  }
  const isValid = field.checkValidity();
  setFieldState(field, isValid);
  return isValid;
}

function initForm(form) {
  const fields = [...form.elements].filter((el) => el.willValidate && el.type !== "submit");
  const summary = form.querySelector("[data-form-error]");
  const success = form.querySelector("[data-form-success]");
  const submit = form.querySelector('[type="submit"]');

  // Date minimale = aujourd'hui pour les champs date
  const today = new Date().toISOString().split("T")[0];
  form.querySelectorAll('input[type="date"]').forEach((input) => (input.min = today));

  // Préremplissage depuis l'URL (ex. contact.html?destination=islande)
  const destination = new URLSearchParams(window.location.search).get("destination");
  const select = form.elements.destination;
  if (destination && select && [...select.options].some((option) => option.value === destination)) {
    select.value = destination;
  }

  function clearStates() {
    fields.forEach((field) => {
      delete field.dataset.touched;
      field.removeAttribute("aria-invalid");
      field.classList.remove(...stateClasses.invalid, ...stateClasses.valid);
      const error = getErrorElement(field);
      if (error) {
        error.textContent = "";
        error.classList.add("hidden");
      }
    });
    summary?.classList.add("hidden");
  }

  form.addEventListener("reset", () => {
    clearStates();
    success?.classList.add("hidden");
  });

  fields.forEach((field) => {
    // Validation à la sortie du champ, puis en direct une fois « touché »
    field.addEventListener("blur", () => {
      field.dataset.touched = "true";
      validateField(field);
    });
    field.addEventListener(
      field.type === "radio" || field.type === "checkbox" || field.tagName === "SELECT"
        ? "change"
        : "input",
      () => {
        if (field.dataset.touched) validateField(field);
      },
    );
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success?.classList.add("hidden");

    const invalidFields = fields.filter((field) => {
      field.dataset.touched = "true";
      return !validateField(field);
    });

    if (invalidFields.length > 0) {
      if (summary) {
        // Un groupe de boutons radio ne compte que pour un seul champ
        const count = new Set(invalidFields.map((field) => field.name)).size;
        summary.querySelector("[data-error-count]").textContent =
          count === 1
            ? "Le formulaire contient 1 champ à corriger."
            : `Le formulaire contient ${count} champs à corriger.`;
        summary.classList.remove("hidden");
      }
      invalidFields[0].focus();
      return;
    }

    summary?.classList.add("hidden");

    // Envoi simulé (maquette) : bouton désactivé pendant « l'envoi »
    const label = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = "Envoi en cours…";

    setTimeout(() => {
      submit.disabled = false;
      submit.innerHTML = label;
      form.reset(); // déclenche aussi clearStates() via l'écouteur « reset »
      if (success) {
        success.classList.remove("hidden");
        success.focus();
      }
    }, 1200);
  });
}

document.querySelectorAll("form[data-validate]").forEach(initForm);
