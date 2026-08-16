import { describe, expect, it } from 'vitest';
import { createSalesBanner } from '../../src/components/SalesBanner/SalesBanner';
import { PurchaseStatus, type Medication } from '../../src/models';

describe ('SalesBanner Component', () => { 
    
    const SalesBannerMedication: Medication = {
        id: '1',
        medications: 'Paracetamol',
        activeIngredient: 'Acetaminofén',
        dose: '500 mg',
        laboratory: 'Laboratorio Chile',
        presentation: 'Tabletas',
        description: 'Alivia el dolor leve y la fiebre de forma segura y efectiva.',
        imageUrl: '/images/paracetamol.jpg',
        availability: true,
        availableQuantity: 24,
        prescriptionPolicy: false,
        status: PurchaseStatus.PAID,
        expiration: new Date('2028-08-12'),
        price: 990,
        onSale: false,
    };


    it('crea un banner con el título y el precio del medicamento', () => {
        const banner = createSalesBanner(SalesBannerMedication);
        
        expect(banner.tagName).toBe('SECTION');
        expect(banner.classList.contains('sales-banner')).toBe(true);
        expect(banner.querySelector('h2')?.textContent).toBe('Paracetamol');
        expect(banner.querySelector('p')?.textContent).toContain('Precio');
        expect(banner.querySelector('p')?.textContent).toContain('$');
    });
    
    it('usa un valor por defecto si no llega nombre o precio', () => {
        const defaultMedication: Medication = {
        id: '0',
        medications: '',
        activeIngredient: '',
        dose: '',
        presentation: '',
        description: '',
        imageUrl: '',
        availability: false,
        availableQuantity: 0,
        prescriptionPolicy: false,
        status: PurchaseStatus.CANCELLED,
        expiration: new Date(),
        price: 0,
    };
    
    const banner = createSalesBanner(defaultMedication);
    
    expect(banner.querySelector('h2')?.textContent).toBe('Medicamento en oferta');
    expect(banner.querySelector('p')?.textContent).toBe('Precio no disponible');
});

it('incluye el botón Comprar y las características del banner', () => {
    const banner = createSalesBanner(SalesBannerMedication);
    
    expect(banner.querySelector('button')?.textContent).toContain('Comprar');
    expect(banner.querySelectorAll('span').length).toBeGreaterThan(0);
    expect(banner.querySelector('img')?.getAttribute('alt')).toBe('Paracetamol');
});
});
