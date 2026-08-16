import { describe, it, expect } from 'vitest';
import { APP_CONFIG } from '../../src/config/app.config';

describe('app.config', () => {
    it('Debe tener definida la ruta de datos.', () => {
    expect(APP_CONFIG.MEDICATIONS_DATA_URL).toBe('./data/medications.json');
    expect(typeof APP_CONFIG.SIMULATED_NETWORK_DELAY_MS).toBe('number');
    });
});