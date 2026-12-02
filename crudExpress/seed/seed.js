import "dotenv/config";
import mongoose from "mongoose";
import Product from "../models/product-model.js";

const products = [
  {
    title: "Mechanical Keyboard",
    slug: "mechanical-keyboard",
    description: "RGB backlit mechanical keyboard with tactile switches",
    price: 120,
    discountPrice: 99,
    category: "peripherals",
    images: ["https://placehold.co/600x400?text=Keyboard"],
    stock: 15,
  },
  {
    title: "Wireless Gaming Mouse",
    slug: "wireless-gaming-mouse",
    description: "Lightweight ergonomic wireless mouse",
    price: 65,
    category: "peripherals",
    images: ["https://placehold.co/600x400?text=Mouse"],
    stock: 30,
  },
  {
    title: "27-inch 4K IPS Monitor",
    slug: "27-inch-4k-monitor",
    description: "Color-accurate IPS display for development and design",
    price: 380,
    discountPrice: 340,
    category: "monitors",
    images: ["https://placehold.co/600x400?text=Monitor"],
    stock: 8,
  },
  {
    title: "Ultrawide 34-inch Curved Monitor",
    slug: "ultrawide-34-curved-monitor",
    description: "Curved ultrawide display with 144Hz refresh rate",
    price: 520,
    discountPrice: 479,
    category: "monitors",
    images: ["https://placehold.co/600x400?text=Ultrawide"],
    stock: 5,
  },
  {
    title: "24-inch Full HD Monitor",
    slug: "24-inch-full-hd-monitor",
    description: "Budget-friendly office monitor with thin bezels",
    price: 140,
    category: "monitors",
    images: ["https://placehold.co/600x400?text=FHD+Monitor"],
    stock: 25,
  },
  {
    title: "USB-C Docking Station",
    slug: "usb-c-docking-station",
    description: "11-in-1 dock with HDMI, Ethernet and SD card reader",
    price: 89,
    discountPrice: 74,
    category: "accessories",
    images: ["https://placehold.co/600x400?text=Dock"],
    stock: 40,
  },
  {
    title: "Noise Cancelling Headphones",
    slug: "noise-cancelling-headphones",
    description: "Over-ear Bluetooth headphones with 30h battery life",
    price: 220,
    discountPrice: 189,
    category: "audio",
    images: ["https://placehold.co/600x400?text=Headphones"],
    stock: 18,
  },
  {
    title: "USB Condenser Microphone",
    slug: "usb-condenser-microphone",
    description: "Cardioid microphone for streaming and podcasts",
    price: 95,
    category: "audio",
    images: ["https://placehold.co/600x400?text=Microphone"],
    stock: 22,
  },
  {
    title: "Bluetooth Speaker",
    slug: "bluetooth-speaker",
    description: "Portable waterproof speaker with deep bass",
    price: 70,
    discountPrice: 55,
    category: "audio",
    images: ["https://placehold.co/600x400?text=Speaker"],
    stock: 35,
  },
  {
    title: "1080p Webcam",
    slug: "1080p-webcam",
    description: "Full HD webcam with autofocus and built-in microphone",
    price: 60,
    category: "peripherals",
    images: ["https://placehold.co/600x400?text=Webcam"],
    stock: 28,
  },
  {
    title: "Laptop Stand Aluminum",
    slug: "laptop-stand-aluminum",
    description:
      "Adjustable foldable aluminum stand for laptops up to 17 inches",
    price: 35,
    category: "accessories",
    images: ["https://placehold.co/600x400?text=Laptop+Stand"],
    stock: 50,
  },
  {
    title: "External SSD 1TB",
    slug: "external-ssd-1tb",
    description: "Portable NVMe SSD with up to 1050MB/s read speed",
    price: 110,
    discountPrice: 94,
    category: "storage",
    images: ["https://placehold.co/600x400?text=SSD"],
    stock: 20,
  },
  {
    title: "Internal NVMe SSD 2TB",
    slug: "internal-nvme-ssd-2tb",
    description: "PCIe Gen4 M.2 SSD for desktops and laptops",
    price: 160,
    category: "storage",
    images: ["https://placehold.co/600x400?text=NVMe"],
    stock: 12,
  },
  {
    title: "Ergonomic Office Chair",
    slug: "ergonomic-office-chair",
    description: "Mesh back chair with lumbar support and adjustable armrests",
    price: 270,
    discountPrice: 239,
    category: "furniture",
    images: ["https://placehold.co/600x400?text=Chair"],
    stock: 0,
    isAvailable: false,
  },
  {
    title: "Large Desk Mat",
    slug: "large-desk-mat",
    description: "Extended anti-slip mouse and keyboard mat, 90x40 cm",
    price: 25,
    category: "accessories",
    images: ["https://placehold.co/600x400?text=Desk+Mat"],
    stock: 60,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    await Product.deleteMany({}); // чтобы повторный запуск не падал на unique slug
    const created = await Product.insertMany(products);

    console.log(`Created ${created.length} products`);
  } catch (err) {
    console.error("Seed error:", err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
