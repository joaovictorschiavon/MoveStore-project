import { CheckoutForm, FormErrors } from '../types';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateCEP = (cep: string): boolean => {
  const cepRegex = /^\d{5}-?\d{3}$/;
  return cepRegex.test(cep);
};

export const validateCheckoutForm = (form: CheckoutForm): FormErrors => {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = 'Nome é obrigatório';
  }

  if (!form.email.trim()) {
    errors.email = 'Email é obrigatório';
  } else if (!validateEmail(form.email)) {
    errors.email = 'Email inválido';
  }

  if (!form.address.trim()) {
    errors.address = 'Endereço é obrigatório';
  }

  if (!form.cep.trim()) {
    errors.cep = 'CEP é obrigatório';
  } else if (!validateCEP(form.cep)) {
    errors.cep = 'CEP deve ter o formato XXXXX-XXX';
  }

  return errors;
};
