export function validatePersonName(raw, fieldLabel = "full name") {
  const normalized = raw.trim().replace(/\s+/g, " ");
  if (!normalized) {
    return {
      valid: false,
      value: "",
      error: `Please enter the ${fieldLabel}.`
    };
  }
  const letterCount = (normalized.match(/\p{L}/gu) || []).length;
  if (normalized.length < 2 || letterCount < 2) {
    return {
      valid: false,
      value: normalized,
      error: `Please enter a valid ${fieldLabel} using at least 2 letters.`
    };
  }
  return { valid: true, value: normalized };
}
export function validateAndNormalizePhone(raw) {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      value: "",
      error: "Please enter a contact phone or WhatsApp number."
    };
  }
  if (/[a-zA-Z]/.test(trimmed) || /[^\d+\-\s().]/.test(trimmed)) {
    return {
      valid: false,
      value: trimmed,
      error: "Use digits only with an optional + country code (for example, +234 810 072 3836 or 0810 072 3836)."
    };
  }
  const plusCount = (trimmed.match(/\+/g) || []).length;
  if (plusCount > 1 || plusCount === 1 && !trimmed.startsWith("+")) {
    return {
      valid: false,
      value: trimmed,
      error: "The + sign may only appear at the beginning of the phone number."
    };
  }
  let compact = trimmed.replace(/[\s().-]/g, "");
  if (compact.startsWith("00")) {
    compact = `+${compact.slice(2)}`;
  }
  const digitsOnly = compact.replace(/\D/g, "");
  if (!digitsOnly) {
    return {
      valid: false,
      value: "",
      error: "Please enter a valid contact phone or WhatsApp number."
    };
  }
  if (/^(\d)\1+$/.test(digitsOnly)) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a real contact phone or WhatsApp number."
    };
  }
  if (compact.startsWith("+234")) {
    let national = compact.slice(4);
    if (national.length === 11 && /^0[789][01]\d{8}$/.test(national)) {
      national = national.slice(1);
    }
    if (!/^[1-9]\d{9}$/.test(national)) {
      return {
        valid: false,
        value: trimmed,
        error: "Nigerian numbers after +234 must contain 10 digits (for example, +234 810 072 3836)."
      };
    }
    return {
      valid: true,
      value: `+234 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`
    };
  }
  if (!compact.startsWith("+") && compact.startsWith("234")) {
    const national = compact.slice(3);
    if (!/^[1-9]\d{9}$/.test(national)) {
      return {
        valid: false,
        value: trimmed,
        error: "Nigerian numbers starting with 234 must have 13 digits total (for example, +234 810 072 3836)."
      };
    }
    return {
      valid: true,
      value: `+234 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`
    };
  }
  if (!compact.startsWith("+") && compact.startsWith("0")) {
    if (/^0[789][01]\d{8}$/.test(compact)) {
      const national = compact.slice(1);
      return {
        valid: true,
        value: `+234 ${national.slice(0, 3)} ${national.slice(3, 6)} ${national.slice(6)}`
      };
    }
    if (/^0[1-9]\d{7,9}$/.test(compact)) {
      return {
        valid: true,
        value: `+234 ${compact.slice(1)}`
      };
    }
    return {
      valid: false,
      value: trimmed,
      error: "Nigerian local numbers should be 11 digits starting with 0 (for example, 0810 072 3836)."
    };
  }
  if (compact.startsWith("+")) {
    if (!/^\+[1-9]\d{6,14}$/.test(compact)) {
      return {
        valid: false,
        value: trimmed,
        error: "International phone numbers must start with + followed by 7 to 15 digits (for example, +44 7700 900077)."
      };
    }
    return {
      valid: true,
      value: compact
    };
  }
  return {
    valid: false,
    value: trimmed,
    error: "Enter a Nigerian number starting with 0 or +234, or an international number starting with + and your country code."
  };
}
