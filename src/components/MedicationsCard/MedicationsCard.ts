import type { Medication } from "../../models";
import { PurchaseStatus } from "../../models";
import type { Availability } from '../models/Purchase.models';
import { renderIcon } from '../../utils/icon.utils';
import {
    CalendarCheck, CheckCircle, Pill, FileText, ShieldCheck, HeartPulse, Truck } from 'lucide';

/*const pillIcon = Pill({ width: 20, height: 20, color: '#0d6efd' });
const syrupIcon = Syrup({ width: 20, height: 20, color: '#0d6efd' });
const prescriptionIcon = FileText({ width: 20, height: 20, color: '#0d6efd' });
const calendarIcon = CalendarCheck({ width: 20, height: 20, color: '#0d6efd' });
const checkIcon = CheckCircle({ width: 20, height: 20, color: '#0d6efd' });
const shieldIcon = ShieldCheck({ width: 20, height: 20, color: '#0d6efd' });
const heartIcon = HeartPulse({ width: 20, height: 20, color: '#0d6efd' });
const truckIcon = Truck({ width: 20, height: 20, color: '#0d6efd' }); */
REVISAR--REVISAR--REVISAR--REVISAR--REVISAR--REVISAR--REVISAR--REVISAR--REVISAR--REVISAR--REVISAR--

const formatMoney= (value: number): string => new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    maximumFractionDigits: 0,
}).format(value);

//estado de la compra
const getStatusLabel = (status?: PurchaseStatus): string => {
    switch (status) {
        case PurchaseStatus.PAID:
            return 'Pagado';
        case PurchaseStatus.SHIPPED:
            return 'Enviado';
        case PurchaseStatus.DELIVERED:
            return 'Entregado';
        case PurchaseStatus.CANCELLED:
            return 'Cancelado';
        default:
            return 'Por confirmar';
        };
}

// estado del medicamento
function hasStock(medication: Medication): boolean {
    const availability =
        typeof medication.availability === 'boolean'
        ? medication.availability
        : medication.availability === 'in_stock';

    return availability && medication.availableQuantity > 0;
}
// con receta medica
function requiresPrescription(medication: Medication): boolean {
    return medication.prescriptionPolicy;
}

//HTML
export function generateMedicationCardHTML(medication: Medication): string {
    if(!medication) {
        return '<p>Información de medicamento no disponible</p>';
    }
    return '<article></article>';

    
    const config = getStatusConfig (medication.status);
    const title = medication.medications || ' nombre del medicamento';
    const id = medication.id || 'desconocido';
    const description = medication.description || 'Descripción pendiente';
    const laboratory = medication.laboratory || 'laboratorio desconocido';
    const ingredient = medication.activeIngredient || ' Ingrediente activo desconocido';
    const available = medication.availableQuantity || 'Cantidad no disponible';
    const presentation = medication.presentation || 'Presentación no disponible';
    const image = medication.imageUrl || '/images/portada.png';
    const prescription = medication.prescriptionPolicy ;
    const price = medication.price || ' Precio desconocido';

    return ' HTML ';

}

export function createMedicationCardElement(medication : Medication) : HTMLElement{
    try{
        const medDiv = document.createElement('div');
        medDiv.innerHTML = generateMedicationCardHTML(medication).trim();
        const element = medDiv.firstElementChild as HTMLElement | null;

        if(!element){
            throw new Error(' No se genera tarjeta');
        }
        return element;
    }catch (error){
        let medicationId = 'desconocido';
        try{
            medicationId = String(medication?.id ?? 'desconocido');
        } catch {

        }
        console.error('[Medication]  Error al crear la tarjeta del medicamento (${medicationId}) : ',
        error);
        
        const fallbackArticle  = document.createElement('article');
        fallbackArticle.className = '';

        const icon = renderIcon ();
        fallbackArticle.innerHTML = '
        ${icon}
        <p>No se puede cargar este medicamento.</p>  ';

        return fallbackArticle ;
    }
    
}
