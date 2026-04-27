export interface InventoryItem {
  id: number;
  name: string;
  stock: number;
  priority: "low" | "medium" | "high";
}

// Hardcoded inventory items used by the internal dashboard.
// TODO (Improve internal software): Replace this with a real data source
// (e.g. PostgreSQL via @workspace/db) once the schema is finalized.
export const inventoryItems: InventoryItem[] = [
  { id: 1, name: "USB-C Charging Cable", stock: 42, priority: "low" },
  { id: 2, name: "Laptop Docking Station", stock: 3, priority: "high" },
  { id: 3, name: "Wireless Mouse", stock: 17, priority: "medium" },
  { id: 4, name: "Mechanical Keyboard", stock: 0, priority: "high" },
  { id: 5, name: "27\" Monitor", stock: 8, priority: "medium" },
  { id: 6, name: "Webcam 1080p", stock: 25, priority: "low" },
  { id: 7, name: "Noise-Cancelling Headset", stock: 2, priority: "high" },
  { id: 8, name: "Standing Desk Mat", stock: 11, priority: "low" },
];
