import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MedicationService } from '../../src/services/medication.service';
import { PurchaseStatus, type Medication } from '../../src/models';

describe('MedicationService' , () => {
    const mockMedications = [
    {
        id: '1',
        medications: 'Paracetamol',
        activeIngredient: 'Acetaminofén',
        dose: '500 mg',
        laboratory: 'Laboratorio Chile',
        presentation: 'Tabletas',
        description: 'Alivia el dolor leve y la fiebre.',
        imageUrl: '/images/paracetamol.jpg',
        availability: true,
        availableQuantity: 24,
        prescriptionPolicy: false,
        status: PurchaseStatus.PAID,
        expiration: '2028-08-12',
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
        description: 'Antibiótico indicado para infecciones.',
        imageUrl: '/images/amoxicilina.jpg',
        availability: true,
        availableQuantity: 10,
        prescriptionPolicy: true,
        status: PurchaseStatus.SHIPPED,
        expiration: '2027-11-18',
        price: 1450,
        onSale: true,
        originalPrice: 1800,
    },
    ];

    beforeEach(() => {
        vi.restoreAllMocks();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    
    it('getAllMedication parsea correctamente la respuesta del fetch', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockMedications,
        }),
    );

    const result = await MedicationService.getAllMedication(0);

    expect(result).toHaveLength(2);
    expect(result[0].id).toBe('1');
    expect(result[0].status).toBe(PurchaseStatus.PAID);
    expect(result[0].expiration).toBeInstanceOf(Date);
    expect(result[1].onSale).toBe(true);
    expect(result[1].originalPrice).toBe(1800);
    });

    it('debe aplicar retardo simulado cuando delayMs > 0', async () => {
        vi.stubGlobal('fetch',vi.fn().mockResolvedValue({
            ok: true,
            json: async () => [],
        }));

        const startTime = Date.now();
        await MedicationService.getAllMedication(8);
        const elapsedTime = Date.now() - startTime;

        expect(elapsedTime).toBeGreaterThanOrEqual(4);
        
    });
    
    it('debe lanzar error cuando response.ok es false', async () => {
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: false,
        status: 404,
        statusText: 'Not Found',
    }));

    await expect(MedicationService.getAllMedication(0)).rejects.toThrow(
        'Error HTTP al obtener los medicamentos: status 404 (Not Found)',
        );
    });

    it('debe lanzar error cuando la respuesta JSON no es un array', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ error: 'Invalid payload' }),
    }));

    await expect(MedicationService.getAllMedication(0)).rejects.toThrow(
        'La respuesta de medicamento no tiene un formato válido (se esperaba un array).',
        );
    });

    it('Debe ibtener el medicamento destacado correctamente', () => {
        const list: Medication[] = [
            {
            id: '1',
            medications: 'Paracetamol',
            price: 900,
            status: PurchaseStatus.PAID,
            activeIngredient: 'Paracetamol',
            dose: '500 mg',
            presentation: 'Tableta',
            description: 'Analgésico',
            imageUrl: 'https://example.com/paracetamol.png',
            availability: true,
            availableQuantity: 50,
            prescriptionPolicy: false,
            expiration: new Date ('2028-12-31'),
            },
            {
            id: '2',
            medications: 'Amoxicilina',
            activeIngredient: 'Amoxicilina',
            dose: '500 mg',
            laboratory: 'Farmacia Salud',
            presentation: 'Cápsulas',
            description: 'Antibiótico indicado para infecciones bacterianas de uso médico.',
            imageUrl: 'http://localhost:5173/images/amoxicilina.jpg',
            availability: true,
            availableQuantity: 18,
            prescriptionPolicy: true,
            status: PurchaseStatus.PAID,
            expiration: new Date('2027-11-18'),
            price: 1450,
            onSale: true,
            originalPrice: 1800,
            },

        ];

        const featured = MedicationService.getFeaturedMedicine(list);
        expect(featured?.id).toBe('2');
    });


    it('getFeaturedMedicine devuelve null si no hay medicamentos', () => {
        expect(MedicationService.getFeaturedMedicine([])).toBeNull();
    });

    it('getSalesMedications devuelve solo medicamentos sin oferta', () => {
        const list:Medication [] = [
        {id: '1',
            medications: 'Paracetamol',
            price: 900,
            status: PurchaseStatus.PAID,
            activeIngredient: 'Paracetamol',
            dose: '500 mg',
            presentation: 'Tableta',
            description: 'Analgésico',
            imageUrl: 'https://example.com/paracetamol.png',
            availability: true,
            availableQuantity: 50,
            prescriptionPolicy: false,
            expiration: new Date ('2028-12-31'),

        },
        ];

        const sales = MedicationService.getSalesMedications(list) ;
        expect(sales).toHaveLength(1);
        expect(sales[0].medications).toBe('Paracetamol');
    });
});

