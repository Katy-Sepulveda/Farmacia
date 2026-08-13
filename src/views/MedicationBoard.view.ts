import type { Medication } from '../models';
import { createMedicationCardElement } from '../components/MedicationsCard';
import { createErrorView } from '../components/StateViews/StateViews';
import { createOfferAlertFormElement } from '../components/OfferAlert/OfferAlert';

import { MedicationService } from '../services/medication.service';
import { createSalesBanner } from '../components/SalesBanner/SalesBanner';


export class MedicationBoardView {
    private bannerContainer: HTMLElement | null;
    private medicationsContainer: HTMLElement | null;
    private offerAlertContainer: HTMLElement | null;
    private readonly medicationCounter: HTMLElement | null;


    constructor() {
        this.bannerContainer = document.getElementById('banner-container');
        this.medicationsContainer = document.getElementById('medications-container');
        this.offerAlertContainer = document.getElementById('offer-alert-container');
        this.medicationCounter = document.getElementById('medication-counter');
    
    }
    

    medicationLoading(): void {
        if (this.bannerContainer) {
            this.bannerContainer.innerHTML = '<p>Cargando banner...</p>';
        }
        if (this.medicationsContainer) {
            this.medicationsContainer.innerHTML = '<p>Cargando medicamentos...</p>';
        }
    }

    renderOfferAlertForm(medication?: Medication): void {
        if (!this.offerAlertContainer) return;
        
        try {
            const offertAlertElement = createOfferAlertFormElement (medication);
            this.offerAlertContainer.replaceChildren(offertAlertElement);
        }catch(offertAlertError){
            console.error(
                '[Farmacia] Error al renderizar el formulario de ofertas:', offertAlertError);
                this.offerAlertContainer.innerHTML = '<p>No se pudo cargar la alerta de oferta.</p>';
        }
    
    }
        
    medicationsEmpty(): void{
        if(this.medicationCounter){
            this.medicationCounter.innerHTML =  '0 medicamentos disponibles';
        }
        if (this.medicationsContainer){
            this.medicationsContainer.replaceChildren();
        }
        if(this.bannerContainer){
            this.bannerContainer.replaceChildren();
        }
    }

    medicationEmpty(): void {
        this.medicationsEmpty();
    }

    medicationError(message : string, onRetry?: () => void): void{
        if(this.medicationCounter){
            this.medicationCounter.textContent = '0 medicamentos disponibles';
        }
        if(this.bannerContainer){
            this.bannerContainer.replaceChildren(
                createErrorView(message, onRetry));
            this.bannerContainer.innerHTML =  '<p>No hay medicamentos disponibles.</p>';
            }
        if(this.medicationsContainer){
            this.medicationsContainer.replaceChildren();
        }
    }

    renderMedicationCards(medications: Medication[]): void {
        if(!this.medicationsContainer) {
            console.error(
            '[Farmacia] Error crítco, no se encontró');
            return;
        }
        this.medicationsContainer.replaceChildren(...medications.map((m) => createMedicationCardElement(m)));

        if (this.medicationCounter){
            this.medicationCounter.innerHTML = `<span>${medications.length} medicamentos disponibles</span>`;
        }

        const featuredMedication = MedicationService.getFeaturedMedicine(medications);
        this.setupMedicationClick(medications, featuredMedication);
    }
    
    renderSalesBanner(medications: Medication[]) : void{
        const salesBanner = MedicationService.getFeaturedMedicine(medications);
        if(this.bannerContainer && salesBanner) {
            try{
                const bannerElement = createSalesBanner(salesBanner);
                this.bannerContainer.replaceChildren(bannerElement);
            }catch (error)
            {
                console.error('[Farmacia] Error al renderizar el banner' , error);
                this.bannerContainer.replaceChildren();
            }
        }
    }

private setupMedicationClick(medications: Medication[], salesBanner : Medication | null): void {
    const handleMedicationClick = (event: Event) =>{
        const target = event.target as HTMLElement;
        const button = target.closest('button');
        if(!button || button.disabled) 
            return; 
    
        const card = target.closest('[data-id]') as HTMLElement | null;
        const medicationId = card?.getAttribute('data-id');

        let selectedMedication : Medication | undefined;
        if(medicationId){
            selectedMedication = medications.find((m) => m.id === medicationId);
        }
        
        if (this.bannerContainer?. contains(target)){
            selectedMedication = salesBanner || undefined;
        }
        
        if(selectedMedication){
            this.renderOfferAlertForm(selectedMedication);
            this.medicationsContainer?.scrollIntoView({behavior: 'smooth'});
        }
    };


    if (this.medicationsContainer){
        this.medicationsContainer.addEventListener('click', handleMedicationClick);
    }
    if(this.bannerContainer){
        this.bannerContainer.addEventListener('click', handleMedicationClick);
    }
}

}