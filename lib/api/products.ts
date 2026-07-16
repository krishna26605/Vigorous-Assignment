import { Product } from "@/types/table";

// Helper to generate a realistic set of 50 products
const MOCK_PRODUCTS: Product[] = [
  { id: "prod-1", name: "Quantum Book Pro 16", category: "Electronics", price: 1899.99, stock: 45, status: "in-stock", createdAt: "2026-01-10T08:00:00Z" },
  { id: "prod-2", name: "ErgoDesk Height Adjustable", category: "Furniture", price: 649.99, stock: 12, status: "in-stock", createdAt: "2026-01-12T14:30:00Z" },
  { id: "prod-3", name: "AcousticSpace ANC Headphones", category: "Electronics", price: 299.99, stock: 4, status: "low-stock", createdAt: "2026-01-15T09:15:00Z" },
  { id: "prod-4", name: "UltraWide 49-inch Curved Monitor", category: "Electronics", price: 1099.99, stock: 0, status: "out-of-stock", createdAt: "2026-01-18T16:00:00Z" },
  { id: "prod-5", name: "SwiftPoint Ergonomic Mouse", category: "Accessories", price: 89.99, stock: 150, status: "in-stock", createdAt: "2026-01-20T11:22:00Z" },
  { id: "prod-6", name: "KeyVoyager Mechanical Keyboard", category: "Accessories", price: 159.99, stock: 2, status: "low-stock", createdAt: "2026-01-22T10:05:00Z" },
  { id: "prod-7", name: "ComfyBack Mesh Office Chair", category: "Furniture", price: 399.99, stock: 18, status: "in-stock", createdAt: "2026-01-25T13:40:00Z" },
  { id: "prod-8", name: "MultiPort USB-C Charging Hub", category: "Accessories", price: 59.99, stock: 95, status: "in-stock", createdAt: "2026-01-28T08:50:00Z" },
  { id: "prod-9", name: "Nomad Leather Tech Organizer", category: "Apparel", price: 79.99, stock: 30, status: "in-stock", createdAt: "2026-02-01T15:10:00Z" },
  { id: "prod-10", name: "Terra Waterproof Backpack 25L", category: "Apparel", price: 129.99, stock: 0, status: "out-of-stock", createdAt: "2026-02-03T12:00:00Z" },
  { id: "prod-11", name: "VisionGlass Screen Protector Pro", category: "Accessories", price: 24.99, stock: 400, status: "in-stock", createdAt: "2026-02-05T07:15:00Z" },
  { id: "prod-12", name: "SoundBar CineWave 5.1", category: "Electronics", price: 499.99, stock: 8, status: "low-stock", createdAt: "2026-02-08T18:30:00Z" },
  { id: "prod-13", name: "FlexiStand Tablet Holder", category: "Accessories", price: 34.99, stock: 220, status: "in-stock", createdAt: "2026-02-10T14:45:00Z" },
  { id: "prod-14", name: "AeroCool Laptop Cooling Pad", category: "Accessories", price: 42.50, stock: 65, status: "in-stock", createdAt: "2026-02-12T11:00:00Z" },
  { id: "prod-15", name: "SolarBank 20000mAh Charger", category: "Electronics", price: 69.99, stock: 0, status: "out-of-stock", createdAt: "2026-02-15T16:20:00Z" },
  { id: "prod-16", name: "Lumina RGB Smart Desk Lamp", category: "Furniture", price: 89.99, stock: 40, status: "in-stock", createdAt: "2026-02-18T09:00:00Z" },
  { id: "prod-17", name: "AirPurify BreatheClear Home", category: "Electronics", price: 219.99, stock: 3, status: "low-stock", createdAt: "2026-02-20T10:30:00Z" },
  { id: "prod-18", name: "Titanium RFID Minimalist Wallet", category: "Apparel", price: 49.99, stock: 110, status: "in-stock", createdAt: "2026-02-22T13:15:00Z" },
  { id: "prod-19", name: "HydroSip Vacuum Insulated Bottle", category: "Apparel", price: 32.99, stock: 180, status: "in-stock", createdAt: "2026-02-25T15:40:00Z" },
  { id: "prod-20", name: "DeskPad Merino Wool Felt Large", category: "Furniture", price: 55.00, stock: 60, status: "in-stock", createdAt: "2026-02-28T08:22:00Z" },
  { id: "prod-21", name: "CoreFlex Resistance Bands Set", category: "Fitness", price: 29.99, stock: 85, status: "in-stock", createdAt: "2026-03-01T14:00:00Z" },
  { id: "prod-22", name: "UltraGrip Gym Training Gloves", category: "Fitness", price: 19.99, stock: 130, status: "in-stock", createdAt: "2026-03-03T11:45:00Z" },
  { id: "prod-23", name: "SpeedJump Weighted Rope", category: "Fitness", price: 22.50, stock: 4, status: "low-stock", createdAt: "2026-03-05T09:30:00Z" },
  { id: "prod-24", name: "PureWhey Isolate Protein 2kg", category: "Fitness", price: 64.99, stock: 0, status: "out-of-stock", createdAt: "2026-03-08T17:50:00Z" },
  { id: "prod-25", name: "SmartScale Body Composition", category: "Fitness", price: 49.99, stock: 50, status: "in-stock", createdAt: "2026-03-10T08:10:00Z" },
  { id: "prod-26", name: "ThermoShaker Leakproof Bottle", category: "Fitness", price: 15.99, stock: 240, status: "in-stock", createdAt: "2026-03-12T12:00:00Z" },
  { id: "prod-27", name: "YogaMat Eco-Friendly Cork", category: "Fitness", price: 45.00, stock: 15, status: "in-stock", createdAt: "2026-03-15T09:00:00Z" },
  { id: "prod-28", name: "Pebble Wireless Keypad", category: "Accessories", price: 39.99, stock: 75, status: "in-stock", createdAt: "2026-03-18T14:30:00Z" },
  { id: "prod-29", name: "FlexCable Braided USB-C (3-pack)", category: "Accessories", price: 19.99, stock: 320, status: "in-stock", createdAt: "2026-03-20T10:15:00Z" },
  { id: "prod-30", name: "ScreenClean Spray Kit", category: "Accessories", price: 14.99, stock: 0, status: "out-of-stock", createdAt: "2026-03-22T08:45:00Z" },
  { id: "prod-31", name: "LuxePen Brushed Aluminum Stylus", category: "Accessories", price: 29.99, stock: 90, status: "in-stock", createdAt: "2026-03-25T11:00:00Z" },
  { id: "prod-32", name: "SmartLock Biometric Padlock", category: "Electronics", price: 79.99, stock: 2, status: "low-stock", createdAt: "2026-03-28T16:25:00Z" },
  { id: "prod-33", name: "MiniProjector PocketCinema 1080p", category: "Electronics", price: 349.99, stock: 14, status: "in-stock", createdAt: "2026-03-30T19:50:00Z" },
  { id: "prod-34", name: "RingLight Streaming Kit Premium", category: "Electronics", price: 119.99, stock: 35, status: "in-stock", createdAt: "2026-04-02T13:40:00Z" },
  { id: "prod-35", name: "MicPod Condenser USB Microphone", category: "Electronics", price: 149.99, stock: 0, status: "out-of-stock", createdAt: "2026-04-05T09:12:00Z" },
  { id: "prod-36", name: "CineCam 4K Action Camera", category: "Electronics", price: 249.99, stock: 11, status: "in-stock", createdAt: "2026-04-08T15:30:00Z" },
  { id: "prod-37", name: "WoodStand Dual Monitor Riser", category: "Furniture", price: 129.99, stock: 8, status: "in-stock", createdAt: "2026-04-10T11:15:00Z" },
  { id: "prod-38", name: "CableSpool Under Desk Organizer", category: "Furniture", price: 24.99, stock: 150, status: "in-stock", createdAt: "2026-04-12T14:40:00Z" },
  { id: "prod-39", name: "ClampLight Flexible Reading Lamp", category: "Furniture", price: 34.99, stock: 3, status: "low-stock", createdAt: "2026-04-15T08:20:00Z" },
  { id: "prod-40", name: "AcousticPanel Soundproofing (12-pack)", category: "Furniture", price: 89.99, stock: 40, status: "in-stock", createdAt: "2026-04-18T10:00:00Z" },
  { id: "prod-41", name: "CanvasArt abstract Print 3-piece", category: "Furniture", price: 119.99, stock: 0, status: "out-of-stock", createdAt: "2026-04-20T17:10:00Z" },
  { id: "prod-42", name: "Voyager Duffel Bag Leather 40L", category: "Apparel", price: 199.99, stock: 22, status: "in-stock", createdAt: "2026-04-22T13:45:00Z" },
  { id: "prod-43", name: "WindBlocker Softshell Jacket", category: "Apparel", price: 149.99, stock: 16, status: "in-stock", createdAt: "2026-04-25T11:30:00Z" },
  { id: "prod-44", name: "DryFoot Waterproof Socks", category: "Apparel", price: 29.99, stock: 80, status: "in-stock", createdAt: "2026-04-28T09:00:00Z" },
  { id: "prod-45", name: "ActiveStride Running Shoes", category: "Apparel", price: 129.99, stock: 5, status: "low-stock", createdAt: "2026-05-01T07:22:00Z" },
  { id: "prod-46", name: "SunShield UV Sunglasses Polarized", category: "Apparel", price: 59.99, stock: 120, status: "in-stock", createdAt: "2026-05-04T14:15:00Z" },
  { id: "prod-47", name: "ComfortSlouch Beanie Merino", category: "Apparel", price: 24.99, stock: 0, status: "out-of-stock", createdAt: "2026-05-06T18:00:00Z" },
  { id: "prod-48", name: "MerinoWool Base Layer Shirt", category: "Apparel", price: 89.99, stock: 28, status: "in-stock", createdAt: "2026-05-09T08:40:00Z" },
  { id: "prod-49", name: "GripSock Non-slip Yoga Socks", category: "Apparel", price: 14.99, stock: 140, status: "in-stock", createdAt: "2026-05-12T10:10:00Z" },
  { id: "prod-50", name: "TerraExplorer Hiking Boots", category: "Apparel", price: 179.99, stock: 9, status: "in-stock", createdAt: "2026-05-15T06:30:00Z" }
];

export interface FetchProductsParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  category?: string;
  status?: string;
}

export async function fetchProducts(params: FetchProductsParams): Promise<{ data: Product[]; totalRecords: number }> {
  // Simulate network delay to make loading and refetching states clearly visible
  await new Promise((resolve) => setTimeout(resolve, 800));

  let filtered = [...MOCK_PRODUCTS];

  // 1. Text Search across name and category
  if (params.search) {
    const searchLower = params.search.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
    );
  }

  // 2. Custom Filtering (Category & Status)
  if (params.category) {
    filtered = filtered.filter((p) => p.category === params.category);
  }
  if (params.status) {
    filtered = filtered.filter((p) => p.status === params.status);
  }

  // 3. Server-side Sorting
  if (params.sortBy) {
    const field = params.sortBy as keyof Product;
    const order = params.sortOrder === "desc" ? -1 : 1;
    
    filtered.sort((a, b) => {
      const aVal = a[field];
      const bVal = b[field];

      if (typeof aVal === "string" && typeof bVal === "string") {
        return aVal.localeCompare(bVal) * order;
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * order;
      }
      
      // Fallback
      if (aVal < bVal) return -1 * order;
      if (aVal > bVal) return 1 * order;
      return 0;
    });
  }

  const totalRecords = filtered.length;

  // 4. Server-side Pagination
  const startIndex = (params.page - 1) * params.limit;
  const paginatedData = filtered.slice(startIndex, startIndex + params.limit);

  return {
    data: paginatedData,
    totalRecords,
  };
}
