import type { Medication } from '../../models';
import { renderIcon } from '../../utils/icon.utils';
import { } from 'lucide';
export function renderOfferAlertForm(medication?: Medication): string {
    const medicationBadge = medication?.medications ?? 'Medicamento de interés';

    return `
    <section class="card shadow-sm border-0 p-3">
        <header class="mb-3">
            <h2 class="h5 mb-1">Alerta de ofertas</h2>
            <p class="text-muted mb-0">Recibe novedades y descuentos para ${medicationLabel}.</p>
        </header>

        <form class="offer-alert-form">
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
                <label class="form-label">Tipo de oferta</label>
                <select class="form-select" name="category">
                    <option value="general">General</option>
                    <option value="descuento">Descuento</option>
                    <option value="envio">Envío gratis</option>
                </select>
            </div>

            <div class="form-check mb-3">
                <input class="form-check-input" type="checkbox" id="notifications" name="notifications">
                <label class="form-check-label" for="notifications">
                    Quiero recibir alertas por correo
                </label>
            </div>

            <div class="mb-3">
                <label class="form-label">Comentarios</label>
                <textarea class="form-control" name="message" rows="3"></textarea>
            </div>

            <button type="submit" class="btn btn-primary w-100">Enviar alerta</button>
        </form>

        <div class="alert alert-success d-none mt-3" role="alert"></div>
    </section>
    `;




    const mailIcon = renderIcon();
    const userIcon = renderIcon();
    const medicationIcon = renderIcon();

    return '
    <section>
        <header>
            <div>${medicationIcon}</div>
            <h2>Recibe ofertas</h2>
        </header>
        ${medicationBadge}
        <form>
        <div>
            <label> ${mailIcon} <span>Email</span> </label>
            <input type= "email" id= "email" name="email" placeholder="ejemplo@correo.com" required/>
        </div>
        
        <div>
            <label> ${userIcon} <span>Cantidad de medicamentos</span></label>
            <input type= "number" id= "cantidad" name="cantidad" placeholder="1" required/>
        </div>
        <div id="bloque-error" ></div>
        <button type="submit" class=btn > ${renderIcon} <span>Quiero recibir alertas de ofertas</span>
        </button>
        </form>
    </section>
}

function renderSuccessState(
    sectionElement: HTMLElement,
    email: String): void{
        const 
    } 

export function createOfferAlertFormElement()
/*form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const values = {
    name: String(formData.get('name') ?? '').trim(),
    email: String(formData.get('email') ?? '').trim(),
    preferredMedicine: String(formData.get('preferredMedicine') ?? '').trim(),
    notifications: formData.get('notifications') === 'on',
    message: String(formData.get('message') ?? '').trim(),
  };

  if (!values.name || !values.email) {
    showAlert('Completa nombre y email', 'danger');
    return;
  }

  onSubmit(values);
  showAlert('Alerta guardada. Te avisaremos cuando haya una oferta.', 'success');
  form.reset();
}); */