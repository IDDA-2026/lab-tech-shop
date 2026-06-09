/** @typedef {{ cardholderName: string, cardNumber: string, expiry: string, cvc: string, email: string }} PaymentForm */

export const initialPaymentForm = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
  email: "",
};

/** @param {PaymentForm} form */
export function validatePaymentForm(form) {
  const errors = {};

  if (!form.cardholderName.trim()) {
    errors.cardholderName = "Cardholder name is required.";
  }

  const cardDigits = form.cardNumber.replace(/\s/g, "");
  if (cardDigits.length < 13) {
    errors.cardNumber = "Enter at least 13 digits.";
  }

  if (!/^\d{2}\/\d{2}$/.test(form.expiry.trim())) {
    errors.expiry = "Use MM/YY format.";
  }

  if (!/^\d{3,4}$/.test(form.cvc.trim())) {
    errors.cvc = "Enter 3 or 4 digits.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}
