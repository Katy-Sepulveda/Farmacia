import type { Medication } from "../../models";
import { PurchaseStatus } from "../../models";
//import { renderIcon  as renderGenericIcon } from "../../utils/icon.utils";

function renderIcon(): HTMLElement {
    const icon = document.createElement('span');
    icon.textContent = '💊';
    icon.className = 'medication-icon';
    return icon;
}

const formatMoney = (value: number): string =>
  new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(value);

const getStatusLabel = (status?: PurchaseStatus): string => {
  switch (status) {
    case PurchaseStatus.PAID:
      return "Pagado";
    case PurchaseStatus.SHIPPED:
      return "Enviado";
    case PurchaseStatus.DELIVERED:
      return "Entregado";
    case PurchaseStatus.CANCELLED:
      return "Cancelado";
    default:
      return "Por confirmar";
  }
};

function hasStock(medication: Medication): boolean {
  return Boolean(medication.availability) && medication.availableQuantity > 0;
}

function requiresPrescription(medication: Medication): boolean {
  return medication.prescriptionPolicy;
}

export function generateMedicationCardHTML(medication: Medication): string {
  if (!medication) {
    return "<p>Información de medicamento no disponible</p>";
  }

  const title = medication.medications || "Medicamento sin nombre";
  const id = medication.id || "desconocido";
  const description = medication.description || "Descripción pendiente";
  const laboratory = medication.laboratory || "Laboratorio no informado";
  const ingredient = medication.activeIngredient || "Ingrediente activo desconocido";
  const available = medication.availableQuantity ?? 0;
  const presentation = medication.presentation || "Presentación no disponible";
  const image = medication.imageUrl || "/images/portada.png";
  const prescriptionRequired = requiresPrescription(medication);
  const statusLabel = getStatusLabel(medication.status);
  const price = formatMoney(medication.price ?? 0);

  return `
    <article class="medication-card card shadow-sm border-0 h-100" data-id="${id}">
      <img src="${image}" alt="${title}" class="card-img-top medication-image" />
      <div class="card-body">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h3 class="h6 mb-0">${title}</h3>
          <span class="badge ${hasStock(medication) ? "bg-success" : "bg-secondary"}">
            ${hasStock(medication) ? "En stock" : "Sin stock"}
          </span>
        </div>

        <p class="mb-1"><strong>Ingrediente:</strong> ${ingredient}</p>
        <p class="mb-1"><strong>Presentación:</strong> ${presentation}</p>
        <p class="mb-1"><strong>Laboratorio:</strong> ${laboratory}</p>
        <p class="mb-1"><strong>Disponibles:</strong> ${available}</p>
        <p class="mb-1"><strong>Estado:</strong> ${statusLabel}</p>
        <p class="mb-1"><strong>Precio:</strong> ${price}</p>
        <p class="mb-1"><strong>Receta:</strong> ${prescriptionRequired ? "Requiere receta" : "Sin receta"}</p>
        <p class="text-muted small">${description}</p>
      </div>
    </article>
  `;
}

export function createMedicationCardElement(medication: Medication): HTMLElement {
  try {
    const article = document.createElement('article');
        article.className = 'medication-card';

        const title = document.createElement('h3');
        title.textContent = medication?.medications ?? 'Medicamento sin nombre';

        const subtitle = document.createElement('p');
        subtitle.textContent = medication?.laboratory ?? 'Laboratorio no informado';

        const icon = renderIcon();

        article.appendChild(icon);
        article.appendChild(title);
        article.appendChild(subtitle);

        return article;
  } catch (error) {
    const medicationId = String(medication?.id ?? "desconocido");
    console.error(`[Farmacia] Error al crear la tarjeta del medicamento (${medicationId}):`, error);

    const fallbackArticle = document.createElement("article");
    fallbackArticle.className = "card border-0 shadow-sm p-3";

    const icon = renderIcon();
    const message = document.createElement("p");
    message.textContent = "No se puede cargar este medicamento.";

    fallbackArticle.appendChild(icon);
    fallbackArticle.appendChild(message);

    return fallbackArticle;
  }
}