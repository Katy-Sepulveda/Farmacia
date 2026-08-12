

import './styles/global.css';

import { MedicationService} from './services/medication.service';
import { MedicationBoardView } from './views/MedicationBoard.view';

//import {PurchaseStatus,type Availability, type PrescriptionPolicy, type Medication} from './models';


async function bootstrap(): Promise<void> {
  const view = new MedicationService();
  try {
    view.medicationLoading();
    const medications = await MedicationService.getMedications();

    if(medications.length === 0) {
      view.medicationEmpty();
      return;
    } 
    view.renderMedicationCards(medications);
  } catch (error) {
    console.error('Error al inicioalizar medications data:', error);
    const errorMessage = 
      error instanceof Error ? error.message : 'Error al caragr los medicamentos';
    view.medicationError(errorMessage, () => bootstrap());
  }
}

await bootstrap(); 