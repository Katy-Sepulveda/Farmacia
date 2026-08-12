import { describe, expect, it } from 'vitest';
import { renderOfferAlertForm } from '../../src/components/OfferAlert/OfferAlert';

describe('renderOfferAlertForm', () => {
  it('renders the offer alert form with the main fields', () => {
    const html = renderOfferAlertForm({
        id: '1',
        medications: 'Ibuprofeno',
        activeIngredient: 'Ibuprofeno',
        dose: '200mg',
        presentation: 'Tabletas',
        description: 'Antiinflamatorio',
        imageUrl: '/images/ibuprofeno.jpg',
        availability: true,
        availableQuantity: 10,
        prescriptionPolicy: false,
        status: 'PAID' as never,
        price: 1200,
    });

    expect(html).toContain('Alerta de ofertas');
    expect(html).toContain('name="name"');
    expect(html).toContain('name="email"');
    expect(html).toContain('name="preferredMedicine"');
    expect(html).toContain('name="message"');
  });
});
