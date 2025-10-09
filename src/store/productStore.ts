import { create } from "zustand";
import { persist } from "zustand/middleware";

type Product = {
  id: number;
  name: string;
  price: number;
};

type ProductStore = {
  products: Product[];
  addProduct: (name: string, price: number) => void;
  removeProduct: (id: number) => void;
  updatePrice: (id: number, newPrice: number) => void;
};

export const useProductStore = create<ProductStore>()(
  persist(
    (set) => ({
      products: [],
      addProduct: (name, price) =>
        set((state) => ({
          products: [...state.products, { id: Date.now(), name, price }],
        })),
      removeProduct: (id) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      updatePrice: (id, newPrice) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, price: newPrice } : p
          ),
        })),
    }),
    {
      name: "product-storage", // 🔹 key trong localStorage
    }
  )
);
