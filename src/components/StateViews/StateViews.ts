//Listo

export function createErrorView(
    message: string = 'Ocurrió un problema al cargar el carrito.',
    onRetry?: () => void
    ): HTMLElement {
    const container = document.createElement('div');
    container.className = 'error-view';

    container.innerHTML = `
    <h3 class="error-title">¡Ups! Ocurrió un problema al cargar el carrito</h3>
    <p class ="error-text">${message}</p>
    `;

    if(onRetry) {
        const retryButton = document.createElement('button');
        retryButton.className = 'button';
        retryButton.textContent = 'Reintentar';
        retryButton.addEventListener('click', onRetry);
        container.appendChild(retryButton);
    }
    return container;
}

export function createOutOfStockView(): HTMLElement {
    const container = document.createElement('div');
    container.className = 'out-of-stock-view';

    const message = document.createElement('p');
    message.className = 'out-of-stock-text';
    message.textContent = 'Lo sentimos, este producto está agotado.';

    message.setAttribute('role', 'alert');
    container.appendChild(message);

    return container;
}

