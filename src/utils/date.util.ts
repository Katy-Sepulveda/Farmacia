export function formatDate(date?: Date | string | number | null): string {
    if (date === null || date === undefined || date === '') {
        return 'Se debe registrar la fecha de vencimiento de un medicamento';
    }

    try {
        const parsed = date instanceof Date ? new Date(date.getTime()) : new Date(date);

        if (Number.isNaN(parsed.getTime())) {
            return 'Fecha de vencimiento desconocida';
        }

        return new Intl.DateTimeFormat('es-CL', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        }).format(parsed);
    } catch {
        return 'Fecha de vencimiento desconocida';
    }
}

export type ExpiringItem = {
    medicationName: string;
    expiration?: Date | string | number | null;
};

export function getDaysUntilExpiration(date?: Date | string | number | null): number {
    if (date === null || date === undefined || date === '') {
        return Number.POSITIVE_INFINITY;
    }

    try {
        const parsed = date instanceof Date ? new Date(date.getTime()) : new Date(date);

        if (Number.isNaN(parsed.getTime())) {
            return Number.POSITIVE_INFINITY;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const targetDay = new Date(parsed);
        targetDay.setHours(0, 0, 0, 0);

        const difference = targetDay.getTime() - today.getTime();
        return Math.ceil(difference / (1000 * 60 * 60 * 24));
    } catch {
        return Number.POSITIVE_INFINITY;
    }
}

export function getExpiringSoonMedicines(items: ExpiringItem[]): ExpiringItem[] {
    return items.filter((item) => {
        if (!item.expiration) {
            return false;
        }

        try {
            const daysLeft = getDaysUntilExpiration(item.expiration);
            return Number.isFinite(daysLeft) && daysLeft >= 0 && daysLeft <= 30;
        } catch {
            return false;
        }
    });
}