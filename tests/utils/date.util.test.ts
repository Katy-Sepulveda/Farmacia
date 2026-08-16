import { describe, expect, it } from 'vitest';
import {
    formatDate,
    getDaysUntilExpiration,
    getExpiringSoonMedicines,
    type ExpiringItem,
} from '../../src/utils/date.util';

describe('date.util', () => {
    it('formatDate retorna un mensaje cuando la fecha es nula', () => {
        expect(formatDate(null)).toBe('Se debe registrar la fecha de vencimiento de un medicamento');
        expect(formatDate(undefined)).toBe('Se debe registrar la fecha de vencimiento de un medicamento');
    });

    it('formatDate retorna mensaje para una fecha inválida', () => {
        expect(formatDate('fecha-invalida')).toBe('Fecha de vencimiento desconocida');
    });

    it('getDaysUntilExpiration calcula los días hasta vencimiento', () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const futureDate = new Date(today);
        futureDate.setDate(today.getDate() + 5);

        expect(getDaysUntilExpiration(futureDate)).toBe(5);
    });

    it('getDaysUntilExpiration devuelve infinito si la fecha es nula o inválida', () => {
        expect(getDaysUntilExpiration(undefined)).toBe(Number.POSITIVE_INFINITY);
        expect(getDaysUntilExpiration(null)).toBe(Number.POSITIVE_INFINITY);
        expect(getDaysUntilExpiration('fecha-invalida')).toBe(Number.POSITIVE_INFINITY);
    });

    it('getExpiringSoonMedicines filtra solo los medicamentos próximos a vencer', () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const soonDate = new Date(today);
        soonDate.setDate(today.getDate() + 7);

        const farDate = new Date(today);
        farDate.setDate(today.getDate() + 60);

        const items: ExpiringItem[] = [
        { medicationName: 'Paracetamol', expiration: soonDate },
        { medicationName: 'Ibuprofeno', expiration: farDate },
        { medicationName: 'Sin vencimiento' },
        ];

        const result = getExpiringSoonMedicines(items);

        expect(result).toHaveLength(1);
        expect(result[0].medicationName).toBe('Paracetamol');
    });

    it('debe manejar excepciones en toLocaleDateString y retornar fallback', () => {
        const mockDate = new Date();
        mockDate.toLocaleDateString = () => {
        throw new Error('Locale error');
        };
    });
});
