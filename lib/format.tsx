export function formatDate(date: Date | string) {
    return new Date(date).toLocaleDateString('es-AR', { timeZone: 'UTC' });
}
export function formatAmount(amount: number | string) {
    return Number(amount).toLocaleString('es-AR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}