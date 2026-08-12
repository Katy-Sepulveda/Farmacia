//Banner de ofertas destacado
/*export function createBannerSkeletonElement(): HTMLElement {
    const skeleton = document.createElement ('div')
    skeleton.className = ''
}*/

export function createBannerSkeletonElement(): HTMLElement {
    const skeleton = document.createElement('div');
    skeleton.className = 'skeleton-card p-4 rounded-4 mb-4';

    skeleton.innerHTML = `
        <div class="skeleton skeleton-rect mb-3" style="height: 200px; border-radius: 1rem;"></div>
    <div class="d-flex justify-content-between align-items-center mb-3">
        <div class="skeleton skeleton-line" style="width: 55%; height: 24px;"></div>
        <div class="skeleton skeleton-badge" style="width: 90px; height: 28px;"></div>
    </div>
    <div class="skeleton skeleton-line mb-2" style="width: 75%; height: 18px;"></div>
    <div class="skeleton skeleton-line" style="width: 40%; height: 18px;"></div>
    `;

    return skeleton;
}

export function createMedicationCardSkeleton(): HTMLElement {
    const card = document.createElement('article');
    card.className = 'card h-100 shadow-sm border-0 skeleton-card';

    card.innerHTML = `
    <div class="skeleton skeleton-rect" style="height: 180px; border-top-left-radius: .5rem; border-top-right-radius: .5rem;"></div>
    <div class="card-body">
        <div class="skeleton skeleton-line mb-2" style="width: 70%; height: 18px;"></div>
        <div class="skeleton skeleton-line mb-3" style="width: 50%; height: 16px;"></div>
        <div class="skeleton skeleton-line mb-3" style="width: 100%; height: 14px;"></div>
        <div class="skeleton skeleton-line mb-3" style="width: 90%; height: 14px;"></div>
        <div class="skeleton skeleton-line mb-4" style="width: 60%; height: 18px;"></div>
        <div class="skeleton skeleton-rect" style="width: 100%; height: 40px; border-radius: .5rem;"></div>
    </div>
    `;

    return card;
}

export function createGridSkeletonElement(count: number): HTMLElement {
    const container = document.createElement('div');
    container.className = 'row gx-4 gy-4';

    for (let i = 0; i < count; i += 1) {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-xl-4';
    col.appendChild(createMedicationCardSkeleton());
    container.appendChild(col);
    }

    return container;
}
