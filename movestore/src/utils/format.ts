export const formatCurrency = (
  amount: number,
  locale = 'pt-BR',
  currency = 'BRL'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};

export const formatNumber = (number: number, locale = 'pt-BR'): string => {
  return new Intl.NumberFormat(locale).format(number);
};
