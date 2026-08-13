import { type Medication, PurchaseStatus } from '../models';
import { APP_CONFIG } from '../config/App.config';

export class MedicationService {
    private static DATA_URL = APP_CONFIG.MEDICATIONS_DATA_URL;

    private static delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
    }

    static async getAllMedication(
    delayMs: number = APP_CONFIG.SIMULATED_NETWORK_DELAY_MS,
    ): Promise<Medication[]>{
    if (delayMs > 0) {
    await this.delay(delayMs);
    }

    const response = await fetch(this.DATA_URL );

    if (!response.ok) {
        throw new Error('Error al obtener los medicamentos');
    }

    const rawData = await response.json();
    if (!Array.isArray(rawData)) {
        throw new Error('Los datos recibidos no son un arreglo de medicamentos'); 
    }

    return rawData.map((item: any) => ({
            id: String(item.id),
            medications: String(item.medications),
            activeIngredient: String(item.activeIngredient),
            dose: String(item.dose),
            laboratory: item.laboratory ? String(item.laboratory) : undefined,
            presentation: String(item.presentation),
            description: String(item.description),
            status: item.status as PurchaseStatus,
            imageUrl: String(item.imageUrl),
            availability: Boolean(item.availability),
            availableQuantity: Number(item.availableQuantity),
            prescriptionPolicy: Boolean(item.prescriptionPolicy),
            expiration: item.expiration ? new Date(item.expiration) : new Date(),
            onSale: Boolean(item.onSale),
            price: Number(item.price),
            originalPrice: item.originalPrice !== undefined ? Number(item.originalPrice) : undefined,
        }));
    }

    static async getMedications(
        delayMs: number = APP_CONFIG.SIMULATED_NETWORK_DELAY_MS,
    ): Promise<Medication[]> {
        return this.getAllMedication(delayMs);
    }

    static getFeaturedMedicine(medications: Medication[]): Medication| null {
        if(!medications || medications.length === 0) {
            return null;
        }
        return medications.find(medication => medication.onSale) || medications[0];
    }
    static getSalesMedications(medications: Medication[]): Medication[] {
        if(medications.length <= 1)
            return medications;
        return medications.filter(medication => !medication.onSale);
    }
    
}
