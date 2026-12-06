import type { Product } from "./types";
export const products: Product[] = [
  { id: 1, name: "Aero 14 Laptop", price: 1299, rating: 4.7, category: "Laptops", emoji: "💻", color: "#dbe4ff", description: "14-inch OLED display, 32 GB RAM and a 1 TB SSD. Fast builds wherever you work." },
  { id: 2, name: "Forge 16 Workstation", price: 2199, rating: 4.8, category: "Laptops", emoji: "🖥️", color: "#e3dcff", description: "16-inch mini-LED, discrete GPU and serious cooling for heavy compiles." },
  { id: 3, name: "Tactile 75 Keyboard", price: 139, rating: 4.6, category: "Keyboards", emoji: "⌨️", color: "#ffe8cc", description: "Hot-swappable 75% board with a gasket mount and a satisfying typing feel." },
  { id: 4, name: "Silent Pro Keyboard", price: 99, rating: 4.3, category: "Keyboards", emoji: "🎹", color: "#d3f4e3", description: "Low-profile wireless keyboard with quiet switches and 3 device slots." },
  { id: 5, name: "Vista 27\" 4K Monitor", price: 429, rating: 4.5, category: "Displays", emoji: "🖼️", color: "#d5eefb", description: "IPS panel with 60 W USB-C charging and crisp text for long coding days." },
  { id: 6, name: "Ultrawide 34\"", price: 649, rating: 4.4, category: "Displays", emoji: "📺", color: "#ffd9e0", description: "Curved 3440×1440 screen with room for editor, browser and terminal." },
  { id: 7, name: "Glide Mouse", price: 79, rating: 4.2, category: "Accessories", emoji: "🖱️", color: "#fdf1b8", description: "Ergonomic multi-device mouse with silent clicks." },
  { id: 8, name: "Hub 9-in-1 USB-C", price: 59, rating: 4.1, category: "Accessories", emoji: "🔌", color: "#e4e8ee", description: "HDMI, Ethernet, SD card reader and 100 W pass-through charging." },
  { id: 9, name: "Pulse ANC Headphones", price: 249, rating: 4.6, category: "Audio", emoji: "🎧", color: "#e8d9ff", description: "Noise cancelling, 40-hour battery and a clear microphone for calls." },
  { id: 10, name: "Beam Webcam 4K", price: 119, rating: 4.0, category: "Audio", emoji: "📷", color: "#d7f0e0", description: "Auto-framing, dual microphones and a privacy shutter." },
];
