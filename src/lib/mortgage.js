/** Аннуитетный платёж: равные ежемесячные суммы на весь срок. */
export function calculateMortgage({ price, downPercent, years, rate }) {
  const downPayment = Math.round((price * downPercent) / 100)
  const loan = price - downPayment
  const months = years * 12
  const monthlyRate = rate / 100 / 12
  const monthly =
    monthlyRate === 0 ? loan / months : (loan * monthlyRate) / (1 - (1 + monthlyRate) ** -months)
  const total = monthly * months

  return { downPayment, loan, monthly, total, overpayment: total - loan }
}

export const DEFAULT_TERMS = { downPercent: 30, years: 15, rate: 18 }
