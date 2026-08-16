import type { Medication } from '../../models';

export function renderOfferAlertForm(medication?: Medication): string {
    const medicationLabel = medication?.medications ?? 'Medicamento de interés';

    return `
        <section class="card shadow-sm border-0 p-3">
            <header class="mb-3">
                <h2 class="h5 mb-1">Alerta de ofertas</h2>
                <p class="text-muted mb-0">Recibe novedades y descuentos para ${medicationLabel}.</p>
            </header>

            <div id="offer-alert-error" class="alert alert-danger d-none" role="alert"></div>
            <div id="offer-alert-success" class="alert alert-success d-none" role="alert">
                Formulario enviado con éxito. Te contactaremos a tu correo.
            </div>

            <form class="offer-alert-form" novalidate>
                <div class="nombre">
                    <label class="form-label">Nombre</label>
                    <input type="text" class="form-control" placeholder="Ana Torres" name="name" required>
                </div>

                <div class="email">
                    <label class="form-label">Email</label>
                    <input type="email" class="form-control" name="email" placeholder="ejemplo@correo.com" required>
                </div>

                <div class="medicamento">
                    <label class="form-label">Medicamento de interés</label>
                    <input type="text" class="form-control" name="preferredMedicine" >
                </div>

                <div class="mensaje">
                    <label class="form-label">Mensaje</label>
                    <textarea class="form-control" name="message" rows="3" placeholder="Cuéntanos qué oferta te interesa"></textarea>
                </div>

                <div class="notificacion">
                    <input class="form-check-input" type="checkbox" id="notifications" name="notifications">
                    <label class="form-check-label" for="notifications"></label>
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

    const form = section.querySelector<HTMLFormElement>('form.offer-alert-form');
    const errorBox = section.querySelector<HTMLElement>('#offer-alert-error');
    const successBox = section.querySelector<HTMLElement>('#offer-alert-success');

    const showError = (message: string) => {
        if (!errorBox) return;
        errorBox.textContent = message;
        errorBox.classList.remove('d-none');
        if (successBox) {
            successBox.classList.add('d-none');
        }
    };

    if (form && errorBox && successBox) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            errorBox.textContent = '';
            errorBox.classList.add('d-none');

            const validationMessage = validateOfferAlertForm(form);
            if (validationMessage) {
                showError(validationMessage);
                return;
            }

            successBox.textContent = 'Formulario enviado con éxito. Te contactaremos a tu correo.';
            successBox.classList.remove('d-none');
            form.reset();

            const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Formulario enviado';
            }
        });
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