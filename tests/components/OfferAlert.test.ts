import { describe, expect, it } from 'vitest';
import {
  createOfferAlertFormElement,
  renderOfferAlertForm,
} from '../../src/components/OfferAlert/OfferAlert';
import { PurchaseStatus, type Medication } from '../../src/models';

describe('renderOfferAlertForm', () => {
  const mockMedication: Medication = {
    id: '1',
    medications: 'Paracetamol',
    activeIngredient: 'Acetaminofén',
    dose: '500 mg',
    laboratory: 'Laboratorio Chile',
    presentation: 'Tabletas',
    description: 'Alivia el dolor leve y la fiebre de forma segura y efectiva.',
    imageUrl: 'http://localhost:5173/images/paracetamol.jpg',
    availability: true,
    availableQuantity: 24,
    prescriptionPolicy: false,
    status: PurchaseStatus.PAID,
    expiration: new Date('2028-08-12'),
    price: 990,
    onSale: false,
  };

  it('debe renderizar el formulario con los campos principales', () => {
    const html = renderOfferAlertForm(mockMedication);

    expect(html).toContain('Alerta de ofertas');
    expect(html).toContain('Nombre');
    expect(html).toContain('Email');
    expect(html).toContain('Medicamento de interés');
    expect(html).toContain('Paracetamol');
    expect(html).toContain('name="name"');
    expect(html).toContain('name="email"');
    expect(html).toContain('name="preferredMedicine"');
    /*expect(html).toContain('.offer-alert-form');
    expect(html).toContain('.nombre');
    expect(html).toContain('.email');
    expect(html).toContain('.medicamento');
    expect(html).toContain('Paracetamol');
    expect(html).toContain('.nombre');
    expect(html).toContain('mensaje');
    expect(html).toContain('notificacion'); */
  });

  it('debe usar un texto por defecto cuando no llega medicamento', () => {
    const html = renderOfferAlertForm();

    expect(html).toContain('Medicamento de interés');
    expect(html).toContain('Recibe novedades y descuentos para Medicamento de interés.');
  });

  it('debe crear un HTMLElement con el formulario dentro', () => {
    const element = createOfferAlertFormElement(mockMedication);

    expect(element).toBeInstanceOf(HTMLElement);
    expect(element.querySelector('.offer-alert-form')).not.toBeNull();
    expect(element.querySelector('#offer-alert-error')).not.toBeNull();
  });

  it('debe mostrar un error cuando el formulario se envía vacío', () => {
    const element = createOfferAlertFormElement();
    const form = element.querySelector<HTMLFormElement>('.offer-alert-form');
    const errorBlock = element.querySelector<HTMLElement>('#offer-alert-error');

    expect(form).not.toBeNull();
    expect(errorBlock).not.toBeNull();

    form?.dispatchEvent(
      new Event('submit', {
        bubbles: true,
        cancelable: true,
      }),
    );

  it ('debe reiniciar el formulario al precional el botón', () => {
    /*const element = createOfferAlertFormElement(mockMedication);
    const alert = element.querySelector('.offer-alert-form') as HTMLElement;
    const name =element.querySelector('.nombre') as HTMLElement;
    const emailInput=element.querySelector('.email') as HTMLElement;
    const drug =element.querySelector('.medicamento') as HTMLElement;
    const message= element.querySelector('.mensaje') as HTMLElement;
    const notification= element.querySelector('.notificacion') as HTMLElement;*/
    const element = createOfferAlertFormElement(mockMedication);
    const form = element.querySelector<HTMLFormElement>('.offer-alert-form');
    const nameInput = form?.querySelector<HTMLInputElement>('input[name="name"]');
    const emailInput = form?.querySelector<HTMLInputElement>('input[name="email"]');
    const errorBlock = element.querySelector<HTMLElement>('#offer-alert-error');

    expect(form).not.toBeNull();
    expect(nameInput).not.toBeNull();
    expect(emailInput).not.toBeNull();
    

    if (emailInput) {
      emailInput.value = 'medication@farmacia.cl';
    }

    form?.dispatchEvent(
      new Event('submit', {
        bubbles: true,
        cancelable: true,
      }),


    );
  
    expect(element.innerHTML).toContain('¡Estás Registro para recibir las ofertas!')
    expect(errorBlock?.textContent).toContain('El nombre es requerido');
    expect(errorBlock?.textContent).toContain('El correo es requerodo')

  const submitButton = element.querySelector('btn') as HTMLButtonElement;
  expect(submitButton).not.toBeNull();
  
  submitButton.dispatchEvent(new Event('click', {bubbles: true}));
  document.body.appendChild(element);
  submitButton.click();

  const reinstantiateForm = document.body.querySelector('.offer-alert-form');
  expect(reinstantiateForm).not.toBeNull();
  document.body.removeChild(document.body.firstChild!);


  
  });
});


