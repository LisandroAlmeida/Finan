// Data de vencimento da conta no mês da fatura (YYYY-MM-DD): usa o dia de vencimento
// cadastrado na conta, limitado ao último dia do mês (ex.: dia 31 em fevereiro).
export function billDueDate(billMonth: string, dueDay: number | null | undefined): string | null {
  if (!dueDay) return null;
  const [yearText, monthText] = billMonth.split("-");
  const year = Number(yearText);
  const monthNumber = Number(monthText);
  const lastDayOfMonth = new Date(year, monthNumber, 0).getDate();
  const dayOfMonth = Math.min(dueDay, lastDayOfMonth);
  return `${yearText}-${monthText}-${String(dayOfMonth).padStart(2, "0")}`;
}

// Paga depois do vencimento (as datas são YYYY-MM-DD, então a comparação de texto vale).
export function isPaidLate(paidAt: string | null, dueDate: string | null): boolean {
  if (!paidAt || !dueDate) return false;
  return paidAt > dueDate;
}
