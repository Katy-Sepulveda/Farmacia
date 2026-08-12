
import type { Medication } from "../../models";
import { renderIcon } from '../../utils/icon.utils';
import { Pill, FileText, Truck, ShieldCheck } from 'lucide'; //npm install lucide


export function createSalesBanner(medication : Medication): HTMLElement{
    const container = document.createElement('section');
    container.className = 'sales-banner';

    const title =medication.medications || 'Medicamento en oferta';
    const imageUrl = medication.imageUrl || 'images/default-medication.png';
    const precio = medication.price
    ? `Precio ${new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(medication.price)}`
    : 'Precio no disponible';


    container.innerHTML = `
        <div class="sales-banner-content">
        <h2>${title}</h2>
        <img src="${imageUrl}" alt="${title}" class="img-fluid mb-3">
        <p>${precio}</p>
        <div class="d-flex gap-3">
            <span><i class="bi bi-capsule"></i> Píldoras</span>
            <span><i class="bi bi-file-medical"></i> Receta</span>
            <span><i class="bi bi-truck"></i> Envío</span>
            <span><i class="bi bi-shield-check"></i> Salud</span>
        </div>
        <button class="btn btn-primary mt-3">Comprar</button>
    </div>
    `;
    
    return container;

}

