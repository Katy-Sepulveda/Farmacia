import { PurchaseStatus, type Medication } from '../models';

export const purchasesList: Medication[] = [
{
    id: '1',
    medications: 'Paracetamol',
    activeIngredient: 'Acetaminophen',
    dose: '500mg',
    laboratory: 'Pharma Inc.',
    presentation: 'Tablets',
    description: 'Analgésico y antipirético para aliviar el dolor y la fiebre.',
    imageUrl: 'http://localhost:5173/images/paracetamol.jpg',
    availability: true,
    availableQuantity: 100,
    prescriptionPolicy: false,
    status: PurchaseStatus.PENDING,
    price: 990,
  },
  {
    id:'3',
    medications: 'Amoxicilina',
    activeIngredient: 'Amoxicilina',
    dose: '500mg',
    laboratory: 'Pharma Inc.',
    presentation: 'Capsulas',
    description: 'Antibiótico para tratar infecciones bacterianas comunes.',
    imageUrl: 'http://localhost:5173/images/amoxicilina.jpg',
    availability: true,
    availableQuantity: 75,
    prescriptionPolicy: true,
    status: PurchaseStatus.PENDING,
    price: 1500,
  },
  {
    id: '2',
    medications: 'Ibuprofeno',
    activeIngredient: 'Ibuprofeno',
    dose: '200mg',
    laboratory: 'Pharma Inc.',
    presentation: 'Tablets',
    description: 'Antiinflamatorio y analgésico para el alivio de dolor leve a moderado.',
    imageUrl: 'http://localhost:5173/images/ibuprofeno.jpg',
    availability: true,
    availableQuantity: 50,
    prescriptionPolicy: false,
    status: PurchaseStatus.PENDING,
    price: 1200,
    onSale: false,
  },
  {
    id: '4',
    medications: 'Cetirizina',
    activeIngredient: 'Cetirizina',
    dose: '10mg',
    laboratory: 'Pharma Inc.',
    presentation: 'Tablets',
    description: 'Antihistamínico para el alivio de alergias estacionales y urticaria.',
    imageUrl: 'http://localhost:5173/images/cetirizina.jpg',
    availability: true,
    availableQuantity: 30,
    prescriptionPolicy: false,
    status: PurchaseStatus.PENDING,
    price: 800,
    onSale: false,
  },
  {
    id: '5',
    medications: 'Omeprazol',
    activeIngredient: 'Omeprazol',
    dose: '20mg',
    laboratory: 'Pharma Inc.',
    presentation: 'Capsulas',
    description: 'Inhibidor de la bomba de protones para reducir la acidez estomacal.',
    imageUrl: 'http://localhost:5173/images/omeprazol.jpg',
    availability: true,
    availableQuantity: 60,
    prescriptionPolicy: true,
    status: PurchaseStatus.PENDING,
    price: 1800,
    onSale: true,
  },
  {
    id: '6',
    medications: 'Metformina',
    activeIngredient: 'Metformina',
    dose: '500mg',
    laboratory: 'Pharma Inc.',
    presentation: 'Tablets',
    description: 'Medicamento para el control de glucosa en pacientes con diabetes tipo 2.',
    imageUrl: 'http://localhost:5173/images/metformina.jpg',
    availability: true,
    availableQuantity: 40,
    prescriptionPolicy: true,
    status: PurchaseStatus.PENDING,
    price: 1300,
    onSale: false,
  }
];

export const validateMedicationData = (items: Medication[]): void => {
  const requiredKeys: (keyof Medication)[] = [
    'id',
    'medications',
    'activeIngredient',
    'dose',
    'presentation',
    'description',
    'imageUrl',
    'availability',
    'availableQuantity',
    'prescriptionPolicy',
    'status',
    'price',
  ];

  items.forEach((item, index) => {
    requiredKeys.forEach((key) => {
      const value = item[key];
      if (value === undefined || value === null || value === '') {
        throw new Error(`Inconsistencia en datos simulados: el campo '${key}' falta o es inválido en el índice ${index}`);
      }
    });

    if (typeof item.price !== 'number' || Number.isNaN(item.price)) {
      throw new Error(`Inconsistencia en datos simulados: 'price' debe ser un número válido en el índice ${index}`);
    }

    if (typeof item.availableQuantity !== 'number' || item.availableQuantity < 0) {
      throw new Error(`Inconsistencia en datos simulados: 'availableQuantity' debe ser un número mayor o igual a 0 en el índice ${index}`);
    }
  });
};
