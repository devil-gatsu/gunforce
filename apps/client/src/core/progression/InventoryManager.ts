import type { AvatarEquipment, AvatarSlotKey } from "../constants/avatarSlots.js";
import { ProgressionManager } from "./ProgressionManager.js";

export interface CosmeticShopItem {
  id: string;
  name: string;
  description: string;
  slot: "helmet" | "hairBack";
  baseItemId: string;
  tint: number;
  priceGold: number;
  rarity: "common" | "rare";
}

const STORAGE_KEY = "gunforce.inventory.v1";

export const COSMETIC_CATALOG: CosmeticShopItem[] = [
  { id: "helmet_blue", name: "Capacete Ártico", description: "Capacete com acabamento azul-gelo.", slot: "helmet", baseItemId: "helmet_default", tint: 0x55c9ff, priceGold: 80, rarity: "common" },
  { id: "helmet_red", name: "Capacete Carmesim", description: "Visual vermelho para pilotos agressivos.", slot: "helmet", baseItemId: "helmet_default", tint: 0xff6464, priceGold: 100, rarity: "rare" },
  { id: "helmet_gold", name: "Capacete Dourado", description: "Acabamento dourado para pilotos veteranos.", slot: "helmet", baseItemId: "helmet_default", tint: 0xffd166, priceGold: 140, rarity: "rare" },
  { id: "hairback_blue", name: "Cabelo Azul Neon", description: "Uma tonalidade azul vibrante para o piloto.", slot: "hairBack", baseItemId: "hairback_default", tint: 0x60a5fa, priceGold: 65, rarity: "common" },
  { id: "hairback_violet", name: "Cabelo Violeta", description: "Uma tonalidade violeta para destacar seu avatar.", slot: "hairBack", baseItemId: "hairback_default", tint: 0xc084fc, priceGold: 90, rarity: "rare" },
  { id: "hairback_green", name: "Cabelo Esmeralda", description: "Visual verde intenso para seu piloto.", slot: "hairBack", baseItemId: "hairback_default", tint: 0x4ade80, priceGold: 85, rarity: "common" },
];

interface InventoryData {
  owned: string[];
}

export class InventoryManager {
  private static read(): InventoryData {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Partial<InventoryData>;
      return { owned: Array.isArray(parsed.owned) ? parsed.owned.filter((id): id is string => typeof id === "string") : [] };
    } catch {
      return { owned: [] };
    }
  }

  private static write(data: InventoryData): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
  }

  public static getOwnedItems(): string[] {
    return this.read().owned;
  }

  public static owns(itemId: string): boolean {
    return this.read().owned.includes(itemId);
  }

  public static purchase(itemId: string): { success: boolean; reason?: "not_found" | "owned" | "insufficient_gold" } {
    const item = COSMETIC_CATALOG.find((entry) => entry.id === itemId);
    if (!item) return { success: false, reason: "not_found" };
    const inventory = this.read();
    if (inventory.owned.includes(itemId)) return { success: false, reason: "owned" };
    if (!ProgressionManager.spendGold(item.priceGold)) return { success: false, reason: "insufficient_gold" };
    inventory.owned.push(itemId);
    this.write(inventory);
    return { success: true };
  }

  public static equip(itemId: string): AvatarEquipment | null {
    const item = COSMETIC_CATALOG.find((entry) => entry.id === itemId);
    if (!item || !this.owns(itemId)) return null;
    let equipment: AvatarEquipment = {};
    try {
      equipment = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}") as AvatarEquipment;
    } catch {}
    equipment[item.slot] = item.id;
    try { localStorage.setItem("gunforce.avatarEquipment", JSON.stringify(equipment)); } catch {}
    return equipment;
  }

  public static unequip(slot: AvatarSlotKey): AvatarEquipment {
    let equipment: AvatarEquipment = {};
    try {
      equipment = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}") as AvatarEquipment;
    } catch {}
    equipment[slot] = null;
    try { localStorage.setItem("gunforce.avatarEquipment", JSON.stringify(equipment)); } catch {}
    return equipment;
  }
}
