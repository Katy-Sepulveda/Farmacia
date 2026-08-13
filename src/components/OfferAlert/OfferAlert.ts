import type { Medication } from '../../models';

export function renderOfferAlertForm(medication?: Medication): string {
    const medicationLabel = medication?.medications ?? 'Medicamento de interés';

    return `
        <section class="card shadow-sm border-0 p-3">
            <header class="mb-3">
                <h2 class="h5 mb-1">Alerta de ofertas</h2>
                <p class="text-muted mb-0">Recibe novedades y descuentos para ${medicationLabel}.</p>
            </header>

            <form class="offer-alert-form" novalidate>
                <div class="mb-3">
                    <label class="form-label">Nombre</label>
                    <input type="text" class="form-control" name="name" required>
                </div>

                <div class="mb-3">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" name="email" required>
                </div>

                <div class="mb-3">
                    <label class="form-label">Medicamento de interés</label>
                    <input type="text" class="form-control" name="preferredMedicine" value="${medicationLabel}">
                </div>

                <div class="mb-3">
                    <label class="form-label">Mensaje</label>
                    <textarea class="form-control" name="message" rows="3" placeholder="Cuéntanos qué oferta te interesa"></textarea>
                </div>

                <div class="form-check mb-3">
                    <input class="form-check-input" type="checkbox" id="notifications" name="notifications">
                    <label class="form-check-label" for="notifications">Quiero recibir alertas por correo</label>
                </div>

                <button type="submit" class="btn btn-primary w-100">Enviar alerta</button>
            </form>
        </section>
    `;
}

export function createOfferAlertFormElement(medication?: Medication): HTMLElement {
    const card = document.createElement('div');
    card.innerHTML = renderOfferAlertForm(medication).trim();

    const section = card.firstElementChild as HTMLElement | null;
    if (!section) {
        throw new Error('No se pudo crear el formulario de oferta');
    }

    return section;
}

export function validateOfferAlertForm(form: HTMLFormElement): string | null {
    const name = form.querySelector<HTMLInputElement>('input[name="name"]')?.value.trim() ?? '';
    const email = form.querySelector<HTMLInputElement>('input[name="email"]')?.value.trim() ?? '';

    if (!name) {
        return 'El nombre es requerido';
    }

    if (!email) {
        return 'El email es requerido';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'El email no es válido';
    }

    return null;
}