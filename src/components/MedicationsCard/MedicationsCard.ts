import type { Medication } from "../../models";
import { PurchaseStatus } from "../../models";

function createMedicationIcon(): HTMLElement {
    const icon = document.createElement('span');
    icon.textContent = '';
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
  const imageUrl = medication.imageUrl  || 'http://localhost:5173/images/blanco.jpg' ||'Imagen del medicamento no disponible';
  

  const prescriptionRequired = requiresPrescription(medication);
  const statusLabel = getStatusLabel(medication.status);
  const price = formatMoney(medication.price ?? 0);

  return `
    <article class="medication-card card shadow-sm border-0 h-100" data-id="${id}">
    <img src="${imageUrl}" alt="${title}" class="card-img-top" onerror="this.src='http://localhost:5173/images/blanco.jpg'";>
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

    const image = document.createElement('img');
    image.src = medication?.imageUrl || 'http://localhost:5173/images/blanco.jpg' ||'Imagen del medicamento no disponible';
    image.alt = medication?.medications ?? 'Medicamento';
    image.className = 'medication-image';

    const body = document.createElement('div')
    body.className = 'p-4';

    const title = document.createElement('h3');
    title.textContent = medication?.medications ||'Medicamento sin nombre';
    title.className = 'mb-2 text-lg font-bold text-slate-900';

    const subtitle = document.createElement('p');
    subtitle.textContent = medication?.laboratory || 'Laboratorio inexistente';
    subtitle.className = 'mb-2 text-sm text-slate-500';

    const price = document.createElement('p');
    const priceValue = typeof medication?.price === 'number'
      ? `${new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(medication.price)}`
      : 'Precio no informado';
    price.textContent = priceValue;
    price.className = 'mb-3 text-base font-semibold text-emerald-700';

    const stock = document.createElement('span');
    const inStock = Number(medication?.availableQuantity ?? 0) > 0;
    stock.textContent = inStock ? 'En stock' : 'Agotado';
    stock.className = inStock
      ? 'inline-block rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800'
      : 'inline-block rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700';

    const buyButton = document.createElement('button');
    buyButton.type = 'button';
    buyButton.textContent = inStock ? 'Comprar' : 'Agotado';
    buyButton.disabled = !inStock;
    buyButton.className = inStock
      ? 'mt-4 w-full rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700'
      : 'mt-4 w-full rounded-xl bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-500 cursor-not-allowed';

    const icon = createMedicationIcon();
    icon.style.display = 'none';

    body.appendChild(title);
    body.appendChild(subtitle);
    body.appendChild(price);
    body.appendChild(stock);
    body.appendChild(buyButton);

    article.appendChild(image);
    article.appendChild(icon);
    article.appendChild(body);

    return article;
  } catch (error) {
    const medicationId = String(medication?.id ?? "desconocido");
    console.error(`[Farmacia] Error al crear la tarjeta del medicamento (${medicationId}):`, error);

    const fallbackArticle = document.createElement("article");
    fallbackArticle.className = "card border-0 shadow-sm p-3";

    const icon = createMedicationIcon();
    const message = document.createElement("p");
    message.textContent = "No se puede cargar este medicamento.";

    fallbackArticle.appendChild(icon);
    fallbackArticle.appendChild(message);

    return fallbackArticle;
  }
}