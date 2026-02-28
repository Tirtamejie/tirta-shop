export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Water Bottle - Stainless Steel",
    price: 250000,
    description:
      "Botol air premium berbahan stainless steel berkualitas tinggi dengan teknologi insulasi ganda. Menjaga minuman tetap dingin hingga 24 jam atau panas hingga 12 jam. Kapasitas 750ml, bebas BPA, dan ramah lingkungan.",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
    category: "Bottles",
    stock: 50,
    featured: true,
  },
  {
    id: "2",
    name: "Glass Water Dispenser 5L",
    price: 450000,
    description:
      "Dispenser air kaca premium dengan kapasitas 5 liter. Dilengkapi dengan keran stainless steel dan tutup anti-debu. Desain elegan cocok untuk rumah atau kantor. Mudah dibersihkan dan tahan lama.",
    image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=800&q=80",
    category: "Dispensers",
    stock: 30,
    featured: true,
  },
  {
    id: "3",
    name: "Ceramic Water Filter",
    price: 350000,
    description:
      "Filter air keramik dengan teknologi penyaringan 7 tahap. Menghilangkan bakteri, klorin, dan kotoran hingga 99.9%. Kapasitas 8 liter dengan desain modern. Hemat energi tanpa listrik.",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80",
    category: "Filters",
    stock: 25,
    featured: true,
  },
  {
    id: "4",
    name: "Eco-Friendly Tumbler 500ml",
    price: 175000,
    description:
      "Tumbler ramah lingkungan dengan bahan bambu dan stainless steel. Kapasitas 500ml dengan desain minimalis modern. Anti-tumpah dan mudah dibawa kemana saja. Tersedia dalam berbagai warna.",
    image: "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=800&q=80",
    category: "Bottles",
    stock: 100,
    featured: false,
  },
  {
    id: "5",
    name: "Smart Water Purifier",
    price: 1250000,
    description:
      "Pemurni air pintar dengan teknologi UV dan RO. Dilengkapi dengan indikator digital untuk kualitas air dan masa pakai filter. Kapasitas 10 liter per jam. Cocok untuk keluarga besar.",
    image: "https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800&q=80",
    category: "Filters",
    stock: 15,
    featured: true,
  },
  {
    id: "6",
    name: "Portable Water Jug 2L",
    price: 125000,
    description:
      "Teko air portable dengan kapasitas 2 liter. Bahan plastik food-grade bebas BPA. Dilengkapi dengan tutup flip-top yang mudah dibuka. Ideal untuk piknik dan perjalanan.",
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80",
    category: "Bottles",
    stock: 75,
    featured: false,
  },
  {
    id: "7",
    name: "Alkaline Water Pitcher",
    price: 550000,
    description:
      "Pitcher air alkali dengan filter mineral 5 tahap. Meningkatkan pH air menjadi 8.5-9.5 untuk kesehatan optimal. Kapasitas 3.5 liter dengan indikator penggantian filter. Desain ergonomis dan modern.",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800&q=80",
    category: "Filters",
    stock: 40,
    featured: false,
  },
  {
    id: "8",
    name: "Kids Water Bottle Set",
    price: 200000,
    description:
      "Set 2 botol air untuk anak-anak dengan desain karakter lucu. Kapasitas 400ml per botol, bebas BPA, dan anti-bocor. Dilengkapi dengan sedotan silikon yang aman. Mudah dibersihkan.",
    image: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=800&q=80",
    category: "Bottles",
    stock: 60,
    featured: false,
  },
];

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
