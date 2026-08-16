import { describe, expect, it } from 'vitest';
import {
    createBannerSkeletonElement,
    createGridSkeletonElement,
    createMedicationCardSkeleton,
} from '../../src/components/LoadingSkeleton/LoadingSkeleton';

describe('LoadingSkeleton', () => {
    it('crea el skeleton del banner con la estructura esperada', () => {
        const bannerSkeleton = createBannerSkeletonElement();

        expect(bannerSkeleton.tagName).toBe('DIV');
        expect(bannerSkeleton.classList.contains('skeleton-card')).toBe(true);
        expect(bannerSkeleton.querySelectorAll('.skeleton').length).toBeGreaterThan(0);
    });

        it('crea el skeleton de la tarjeta de medicamento', () => {
        const cardSkeleton = createMedicationCardSkeleton();

        expect(cardSkeleton.tagName).toBe('ARTICLE');
        expect(cardSkeleton.classList.contains('skeleton-card')).toBe(true);
        expect(cardSkeleton.querySelectorAll('.skeleton').length).toBeGreaterThan(0);
    });

    it('crea un grid de skeletons con la cantidad indicada', () => {
        const grid = createGridSkeletonElement(3);

        expect(grid.classList.contains('row')).toBe(true);
        expect(grid.querySelectorAll('.col-12').length).toBe(3);
        expect(grid.querySelectorAll('.skeleton-card').length).toBe(3);
    });
});
