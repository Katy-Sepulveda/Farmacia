import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MedicationBoardView } from '../../src/views/MedicationBoard.view';
import { PurchaseStatus, type Medication } from '../../src/models';

describe('MedicationBoardView', () => {
    let bannerContainer: HTMLElement ;
    let medicationsContainer: HTMLElement;
    let offerAlertContainer: HTMLElement;
    let medicationCounter: HTMLElement ;

    const mockMedication: Medication[] = [
        {
        id: '1',
        medications: 'Paracetamol',
        activeIngredient: 'Acetaminofén',
        dose: '500 mg',
        laboratory: 'Laboratorio Chile',
        presentation: 'Tabletas',
        description: 'Alivia el dolor y la fiebre.',
        imageUrl: '/images/paracetamol.jpg',
        availability: true,
        availableQuantity: 20,
        prescriptionPolicy: false,
        status: PurchaseStatus.PAID,
        expiration: new Date('2028-08-12'),
        price: 990,
        onSale: false,
        },
        {
        id: '2',
        medications: 'Amoxicilina',
        activeIngredient: 'Amoxicilina',
        dose: '500 mg',
        laboratory: 'Farmacia Salud',
        presentation: 'Cápsulas',
        description: 'Antibiótico de uso indicado.',
        imageUrl: '/images/amoxicilina.jpg',
        availability: true,
        availableQuantity: 7,
        prescriptionPolicy: true,
        status: PurchaseStatus.SHIPPED,
        expiration: new Date('2027-11-18'),
        price: 1450,
        onSale: true,
        originalPrice: 1800,
        },
    ];

    beforeEach(() => {
        document.body.innerHTML = `
        <div id="banner-container"></div>
        <div id="medications-container"></div>
        <div id="offer-alert-container"></div>
        <div id="medication-counter"></div>
        `;

        bannerContainer = document.getElementById('banner-container')!;
        medicationsContainer = document.getElementById('medications-container')!;
        offerAlertContainer = document.getElementById('offer-alert-container')!;
        medicationCounter = document.getElementById('medication-counter')!;

    });

    afterEach(() => {
        document.body.innerHTML = '';
        vi.restoreAllMocks();
    });

    it('muestra textos de carga mientras se cargan los datos', () => {
        const view = new MedicationBoardView();

        view.medicationLoading();

        expect(document.getElementById('banner-container')?.textContent).toContain('Cargando banner');
        expect(document.getElementById('medications-container')?.textContent).toContain('Cargando medicamentos');
    });

    it('renderiza las tarjetas y actualiza el contador de medicamentos', () => {
        const view = new MedicationBoardView();

        view.renderMedicationCards(mockMedication);

        const medicationsContainer = document.getElementById('medications-container');
        expect(medicationsContainer?.querySelectorAll('.medication-card')).toHaveLength(2);
        expect(document.getElementById('medication-counter')?.textContent).toContain('2 medicamentos disponibles');
    });

    it('renderiza el formulario de alerta para una tarjeta seleccionada', () => {
        const view = new MedicationBoardView();
        view.renderMedicationCards(mockMedication);

        const firstCard = document.querySelector('[data-id="1"]') as HTMLElement;
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Solicitar oferta';
        firstCard.appendChild(button);

        button.click();

        const offerAlert = document.getElementById('offer-alert-container');
        expect(offerAlert?.querySelector('.offer-alert-form')).not.toBeNull();
        expect(offerAlert?.querySelector('input[name="preferredMedicine"]')?.getAttribute('value')).toBe('Paracetamol');
    });

    it('vacía los contenedores y reinicia el contador', () => {
        const view = new MedicationBoardView();
        view.renderMedicationCards(mockMedication);

        view.medicationsEmpty();

        expect(document.getElementById('medication-counter')?.textContent).toBe('0 medicamentos disponibles');
        expect(document.getElementById('medications-container')?.children).toHaveLength(0);
        expect(document.getElementById('banner-container')?.children).toHaveLength(0);
    });

    it('muestra el estado de error con botón de reintento', () => {
        const view = new MedicationBoardView();
        const onRetry = vi.fn();

        view.medicationError('No se pudo cargar la farmacia', onRetry);

        const banner = document.getElementById('banner-container');
        expect(banner?.textContent).toContain('No hay medicamentos disponibles.');
        expect(banner?.querySelector('button')?.textContent).toBe('Reintentar');
    });

    it('renderiza el banner de oferta si existe un medicamento destacado', () => {
        const view = new MedicationBoardView();

        view.renderSalesBanner(mockMedication);

        expect(document.getElementById('banner-container')?.querySelector('.sales-banner')).not.toBeNull();
        expect(document.getElementById('banner-container')?.textContent).toContain('Amoxicilina');
    });

    it('renderOfferAlertForm maneja errores y muestra fallback', () => {
        const view = new MedicationBoardView();
        const original = document.getElementById;
        document.getElementById = vi.fn().mockImplementation((id: string) => {
        if (id === 'offer-alert-container') {
            return document.createElement('div');
        }
        return original.call(document, id);
        });

        view.renderOfferAlertForm(mockMedication[0]);

        const container = document.getElementById('offer-alert-container');
        expect(container?.querySelector('.offer-alert-form')).not.toBeNull();
    });
});
