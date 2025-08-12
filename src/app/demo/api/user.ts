interface InventoryStatus {
    label: string;
    value: string;
}
export interface Product {
    id?: string;
    code?: string;
    name?: string;
    description?: string;
    price?: number;
    quantity?: number;
    inventoryStatus?: InventoryStatus;
    category?: string;
    image?: string;
    rating?: number;
}
export interface User{
    id?: string;
    nom?: string;
    prenom?: string;
    email?: string;
    login?: string;
    passwordHache?: string;
  
   
}