import type {Medication} from '../models';
import{MedicationService} from '../services/medication.service';
import {createMedicationCardElement} from '../components/MedicationsCard';
import {createSalesBanner} from '../components/SalesBanner/SalesBanner';
import { createBannerSkeletonElement, createMedicationCardSkeleton} from'../components/LoadingSkeleton/LoadingSkeleton';
import {createErrorView, createOutOfStockView} from'../components/StateViews/StateViews';
import{createOfferAlertFormElement} from'../components/OfferAlert/OfferAlert';

export class MedicationBoardView {
    private bannerContainer: HTMLElement | null;
    private medicationsContainer: HTMLElement | null;
    private dealAlertContainer : HTMLElement | null; //REVISAR  
    private offerAlertContainer: HTMLElement | null;


    constructor() {
        this.bannerContainer = document.getElementById('banner-container');
        this.medicationsContainer = document.getElementById('medications-container');
    
    }

    medicationLoading(): void {
        if (this.bannerContainer) {
            this.bannerContainer.innerHTML = '<p>Cargando banner...</p>';
        }
        if (this.medicationsContainer) {
            this.medicationsContainer.innerHTML = '<p>Cargando medicamentos...</p>';
        }
    }
    //Formulario
    renderSalesMedicationsForm(selectedMedication?: Medication): void {
        if(!this.medicationsContainer) return;

        try {
            const formElement = createSalesMedicationsForm(selectedMedication, (data) =>
                console.log('Formulario enviado con exito:', data)
        );
            this.medicationsContainer.replaceChildren(formElement);
        } catch (error) {
            console.error('Error al renderizar el formulario de ventas de medicamentos:', error);
            this.medicationsContainer.replaceChildren();
        }
    }
//ofertas
renderSalesMedications(medications: Medication[]): void {
    if(!this.salesContainer){
        console.error('No se encontró el contenedor de ofertas de medicamentos');
        return;
    }

    if(this.medicationCounter){
        const count = medications.length;
        const label = count === 1 ? 'Medicamento en stock' : 'Medicamento en stock';
        this.medicationCounter.innerHTML = '<span> ${count} ${label} </span>';
    }




    const SalesBanner = MedicationService.getSalesBanner(medications);
    if (this.bannerContainer && SalesBanner) {
        try{
            const bannerElement = createSalesBannerElement(SalesBanner);
            this.bannerContainer.replaceChildren(bannerElement);
        } catch (error) {
            console.error('Error al renderizar el banner de ofertas de medicamentos:', error);
            this.bannerContainer.replaceChildren();
        }
    }
// click
private setupMedicationClick(medications: Medication[], salesMedications: Medication | null): void {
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
        }else if (this.bannerContainer?. contains(target)){
            selectedMedication = salesMedications || undefined;
        }
        
        if(selectedMedication){
            this.renderSalesMedicationsForm(selectedMedication);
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

//agotado
medicationsEmpty(): void{
    if(this.medicationCounter){
        this.medicationCounter.innerHTML = '<span> ${count} ${label} </span>';
    }
    if (this.medicationsContainer){
        this.medicationsContainer.replaceChildren()
    }
    if(this.bannerContainer){
        this.bannerContainer.replaceChildren();
    }

    //Global
    medicationError(message : string, onRetr?: () => void): void{
        if(this.medicationCounter){
            this.medicationCounter.innerHTML = '<span> = 0 medicamentos </span>';
        }
        if(this.bannerContainer){
            this.bannerContainer.replaceChildren(
                createErrorStateElement(MessageChannel, onRetry),
            );
        }
        if(this.medicationsContainer){
            this.medicationsContainer.replaceChildren();
        }
    }

}



    