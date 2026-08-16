import { describe, expect, it , vi} from 'vitest';
import {
    createErrorView,
    createOutOfStockView,
} from '../../src/components/StateViews/StateViews';

    describe('StateViews components', () => {
    it('crea una vista de error con el mensaje indicado', () => {
        const onRetry = vi.fn();
        const element = createErrorView('No se pudo cargar la farmacia', onRetry);

        expect(element .classList.contains('error-view')).toBe(true);
        expect(element .querySelector('.error-title')?.textContent).toContain('Ocurrió un problema');
        expect(element .querySelector('.error-text')?.textContent).toBe('No se pudo cargar la farmacia');
        
    
    });

    it('añade el botón Reintentar cuando se pasa una callback', () => {
        const onRetry = () => {};
        const errorView = createErrorView('Error de carga', onRetry);
        const retryButton = errorView.querySelector('button');

        expect(retryButton).not.toBeNull();
        expect(retryButton?.textContent).toBe('Reintentar');
    });
    

    it('crea una vista de agotado con el mensaje correcto', () => {
        const outOfStockView = createOutOfStockView();

        expect(outOfStockView.classList.contains('out-of-stock-view')).toBe(true);
        expect(outOfStockView.querySelector('.out-of-stock-text')?.textContent).toBe('Lo sentimos, este producto está agotado.');
        expect(outOfStockView.querySelector('[role="alert"]')).not.toBeNull();
    });
});
