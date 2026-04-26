/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Acoustics Max',
    price: 349.00,
    description: 'High-fidelity audio with active noise cancellation and minimalist design.',
    image: 'https://picsum.photos/seed/headphones-test/600/600',
    category: 'Audio',
  },
  {
    id: 'p2',
    name: 'Chronos Smartwatch',
    price: 199.99,
    description: 'Stay connected with health tracking and a sleek, modern digital interface.',
    image: 'https://picsum.photos/seed/watch-test/600/600',
    category: 'Wearables',
  },
  {
    id: 'p3',
    name: 'Lumina Keyboard',
    price: 129.50,
    description: 'Minimalist wireless mechanical keyboard with quiet switches and soft backlight.',
    image: 'https://picsum.photos/seed/keyboard-test/600/600',
    category: 'Accessories',
  },
  {
    id: 'p4',
    name: 'Ocular VR',
    price: 499.00,
    description: 'Immersive virtual reality experience with lightweight comfort.',
    image: 'https://picsum.photos/seed/vr-test/600/600',
    category: 'Tech',
  },
  {
    id: 'p5',
    name: 'Prism Mouse',
    price: 89.00,
    description: 'Precision optical mouse with ergonomic design and sustainable materials.',
    image: 'https://picsum.photos/seed/mouse-test/600/600',
    category: 'Accessories',
  },
  {
    id: 'p6',
    name: 'Nova Speaker',
    price: 159.00,
    description: 'Powerful room-filling sound in a compact, architectural form factor.',
    image: 'https://picsum.photos/seed/speaker-test/600/600',
    category: 'Audio',
  },
];
