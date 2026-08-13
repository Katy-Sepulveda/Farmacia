
export enum PurchaseStatus {
    PAID = 'PAID',
    SHIPPED ='SHIPPED',
    DELIVERED ='DELIVERED',
    CANCELLED ='CANCELLED'
}
export type Availability = 'in_stock' | 'out_of_stock';
export type PrescriptionPolicy = 'required' | 'not_required';

export interface Medication {
    id: string;
    medications: string;
    activeIngredient: string;
    dose: string;
    laboratory?: string;
    presentation: string;
    description: string;
    imageUrl: string;
    availability: boolean;
    availableQuantity: number;
    prescriptionPolicy:boolean;
    status: PurchaseStatus;
    expirationdate: Date;
    onSale?: boolean;
    price: number;
    originalPrice?: number;
}
