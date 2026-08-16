import { describe, expect, it } from 'vitest';
import {
  createMedicationCardElement,
  generateMedicationCardHTML,
} from '../../src/components/MedicationsCard/MedicationsCard';
import { PurchaseStatus, type Medication } from '../../src/models';

describe('medicationCard Medication', () => {
  const baseMedication: Medication ={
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

  it('renderiza los datos principales del medicamento', () => {
    const html = generateMedicationCardHTML(baseMedication);

    expect(html).toContain('Paracetamol');
    expect(html).toContain('Acetaminofén');
    expect(html).toContain('Laboratorio Chile');
    expect(html).toContain('Tabletas');
    expect(html).toContain('Pagado');
    expect(html).toContain('En stock');
    expect(html).toContain('Sin receta');
    expect(html).toContain('990');
  });

  it('devuelve un mensaje por defecto si no llega un medicamento', () => {
    const html = generateMedicationCardHTML(null as unknown as Medication);

    expect(html).toContain('Información de medicamento no disponible');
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

  it('crea un elemento article con la información del medicamento', () => {
    const element = createMedicationCardElement(baseMedication);

    expect(element.tagName).toBe('ARTICLE');
    expect(element.classList.contains('medication-card')).toBe(true);
    expect(element.querySelector('h3')?.textContent).toBe('Paracetamol');
    expect(element.querySelector('p')?.textContent).toContain('Laboratorio Chile');
    expect(element.querySelector('.medication-icon')?.textContent).toBe('💊');
  });

  
});
