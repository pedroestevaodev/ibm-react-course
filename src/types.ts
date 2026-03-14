export interface PlantProduct {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export interface CartItem extends PlantProduct {
  quantity: number;
}

export interface CartState {
  cart: CartItem[];
}
