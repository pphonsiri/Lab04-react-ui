import type { Product } from '../types/product';

export const products: Product[] = [
    { id: 1, name: 'Logitech G pro X Superlight', category: "Mouse", price: 4290, stock: 12, isActive: true },
    { id: 2, name: 'Razer DeathAdder V3', category: "Mouse", price: 2590, stock: 5, isActive: true },
    { id: 3, name: 'SteelSeries Rival 3', category: "Mouse", price: 990, stock: 0, isActive: false },
    { id: 4, name: 'Keychron K8 Pro', category: "Keyboard", price: 3890, stock: 8, isActive: true },
    { id: 5, name: 'Royal Kludge RK84', category: "Keyboard", price: 2190, stock: 0, isActive: false },
    { id: 6, name: 'Akko 3068B', category: "Keyboard", price: 2790, stock: 15, isActive: true },
    { id: 7, name: 'Dell S2721DGF 27', category: "Monitor", price: 11900, stock: 10, isActive: true },
    { id: 8, name: 'LG 24GN650', category: "Monitor", price: 6490, stock: 7, isActive: true },
]