export function formatDate(date?: Date | string | number | null): string {
    if (!date) {
        return 'Se debe registrar la fecha de vencimiento de un medicamento';
    }

    const parsed = date instanceof Date ? date : new Date(date);

    if (Number.isNaN(parsed.getTime())) {
        return 'Fecha de vencimiento desconocida';
    }

    return new Intl.DateTimeFormat('es-CL', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        }).format(parsed);
    
}
export type ExpiringItem = {
    medicationName: string;
    expiration?: Date | string | number | null;
};

export function getDaysUntilExpiration(date?: Date | string | number | null): number {
    if(date === null || date ===undefined){
        return Number.POSITIVE_INFINITY;
    }

    const parsed = date instanceof Date ? date : new Date(date);
    if (!date || Number.isNaN(parsed.getTime())) {
        return Number.POSITIVE_INFINITY;
    }
    const today = new Date();
    today.setHours(0,0,0,0);

    const targetDay = new Date(parsed);
    targetDay.setHours(0,0,0,0);

    const difference = targetDay.getTime() - today.getTime();
    return Math.ceil(difference / (1000 * 60 *60 *24));
}

export function getExpiringSoonMedicines(items: ExpiringItem[]): ExpiringItem[] {
    return items.filter((item) => {
        if (!item.expiration) return false;

    const daysLeft = getDaysUntilExpiration(item.expiration);
    return Number.isFinite(daysLeft) && daysLeft >= 0 && daysLeft <= 30;
    });
}