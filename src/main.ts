

import './styles/global.css';

import { MedicationService } from './services/medication.service';
import { MedicationBoardView } from './views/MedicationBoard.view';

async function bootstrap(): Promise<void> {
  const view = new MedicationBoardView();

  try {
    view.medicationLoading();
    const medications = await MedicationService.getMedications();

    if (medications.length === 0) {
      view.medicationEmpty();
      return;
    }

    view.renderMedicationCards(medications);
    view.renderSalesBanner(medications);
  } catch (error) {
    console.error('Error al inicializar medications data:', error);
    const errorMessage = error instanceof Error ? error.message : 'Error al cargar los medicamentos';
    view.medicationError(errorMessage, () => bootstrap());
  }
}

await bootstrap();