import type { AvatarEquipment, AvatarSlotKey } from "../constants/avatarSlots.js";
import { ProgressionManager } from "./ProgressionManager.js";
import { DRAGONBOUND_AVATARS } from "../constants/dragonboundAvatarCatalog.js";

export interface CosmeticShopItem {
  id: string;
  name: string;
  description: string;
  slot: AvatarSlotKey;
  baseItemId: string;
  tint: number;
  priceGold: number;
  rarity: "common" | "rare" | "epic";
  category: "head" | "body" | "eyes" | "flag" | "pet";
}

const STORAGE_KEY = "gunforce.inventory.v1";
const STARTER_ITEMS = ["helmet_default", "hairback_default", "face_default", "face_female", "body_default", "body_female", "eyes_open", "eyes_open_female", "flag_default", "pet_default"];

// Every entry below maps to an actual PNG already present in public/sprites/avatars/default.
const BASE_COSMETIC_CATALOG: CosmeticShopItem[] = [
  { id: "helmet_default", name: "Capacete de Combate", description: "Capacete padrão do piloto.", slot: "helmet", baseItemId: "helmet_default", tint: 0xffffff, priceGold: 60, rarity: "common", category: "head" },
  { id: "helmet_blue", name: "Capacete Ártico", description: "Acabamento azul-gelo.", slot: "helmet", baseItemId: "helmet_default", tint: 0x55c9ff, priceGold: 80, rarity: "common", category: "head" },
  { id: "helmet_red", name: "Capacete Carmesim", description: "Visual vermelho para pilotos agressivos.", slot: "helmet", baseItemId: "helmet_default", tint: 0xff6464, priceGold: 100, rarity: "rare", category: "head" },
  { id: "helmet_gold", name: "Capacete Dourado", description: "Acabamento dourado de edição especial.", slot: "helmet", baseItemId: "helmet_default", tint: 0xffd166, priceGold: 140, rarity: "epic", category: "head" },
  { id: "hairback_default", name: "Cabelo Clássico", description: "Cabelo padrão do piloto.", slot: "hairBack", baseItemId: "hairback_default", tint: 0xffffff, priceGold: 45, rarity: "common", category: "head" },
  { id: "hairback_blue", name: "Cabelo Azul Neon", description: "Tonalidade azul vibrante.", slot: "hairBack", baseItemId: "hairback_default", tint: 0x60a5fa, priceGold: 65, rarity: "common", category: "head" },
  { id: "hairback_violet", name: "Cabelo Violeta", description: "Tonalidade violeta rara.", slot: "hairBack", baseItemId: "hairback_default", tint: 0xc084fc, priceGold: 90, rarity: "rare", category: "head" },
  { id: "hairback_green", name: "Cabelo Esmeralda", description: "Visual verde intenso.", slot: "hairBack", baseItemId: "hairback_default", tint: 0x4ade80, priceGold: 85, rarity: "common", category: "head" },
  { id: "face_default", name: "Rosto Masculino", description: "Modelo facial masculino original.", slot: "face", baseItemId: "face_default", tint: 0xffffff, priceGold: 35, rarity: "common", category: "head" },
  { id: "face_female", name: "Rosto Feminino", description: "Modelo facial feminino original.", slot: "face", baseItemId: "face_female", tint: 0xffffff, priceGold: 35, rarity: "common", category: "head" },
  { id: "body_default", name: "Uniforme de Piloto", description: "Uniforme masculino original.", slot: "body", baseItemId: "body_default", tint: 0xffffff, priceGold: 50, rarity: "common", category: "body" },
  { id: "body_female", name: "Uniforme de Pilota", description: "Uniforme feminino original.", slot: "body", baseItemId: "body_female", tint: 0xffffff, priceGold: 50, rarity: "common", category: "body" },
  { id: "eyes_open", name: "Olhos Abertos", description: "Expressão padrão do piloto.", slot: "eyes", baseItemId: "eyes_open", tint: 0xffffff, priceGold: 25, rarity: "common", category: "eyes" },
  { id: "eyes_open_female", name: "Olhos Abertos — Feminino", description: "Expressão feminina original.", slot: "eyes", baseItemId: "eyes_open_female", tint: 0xffffff, priceGold: 25, rarity: "common", category: "eyes" },
  { id: "eyes_closed", name: "Olhos Fechados", description: "Expressão alternativa masculina.", slot: "eyes", baseItemId: "eyes_closed", tint: 0xffffff, priceGold: 25, rarity: "common", category: "eyes" },
  { id: "eyes_closed_female", name: "Olhos Fechados — Feminino", description: "Expressão alternativa feminina.", slot: "eyes", baseItemId: "eyes_closed_female", tint: 0xffffff, priceGold: 25, rarity: "common", category: "eyes" },
  { id: "flag_default", name: "Bandeira Gunforce", description: "Bandeira original do esquadrão.", slot: "flag", baseItemId: "flag_default", tint: 0xffffff, priceGold: 40, rarity: "common", category: "flag" },
  { id: "pet_default", name: "Pollito Guardião", description: "Mascote companheiro do piloto.", slot: "pet", baseItemId: "pet_default", tint: 0xffffff, priceGold: 120, rarity: "rare", category: "pet" },
];

const DRAGONBOUND_SHOP_ITEMS: CosmeticShopItem[] = DRAGONBOUND_AVATARS.filter(item => item.shop).map(item => ({
  id: `db-avatar-${item.id}`,
  name: item.name,
  description: `Peça original Dragonbound • ${item.category}`,
  slot: item.type === "h" ? "helmet" : item.type === "b" ? "body" : item.type === "g" ? "eyes" : "flag",
  baseItemId: `db-avatar-${item.id}`,
  tint: 0xffffff,
  priceGold: item.goldPerm || item.cashPerm || 1000,
  rarity: (item.goldPerm >= 100000 || item.cashPerm >= 10000 ? "epic" : item.goldPerm >= 20000 || item.cashPerm >= 3000 ? "rare" : "common") as "common" | "rare" | "epic",
  category: item.category === "glasses" ? "eyes" : item.category,
}));

export const COSMETIC_CATALOG: CosmeticShopItem[] = [...BASE_COSMETIC_CATALOG, ...DRAGONBOUND_SHOP_ITEMS];

interface InventoryData { owned: string[]; }

export class InventoryManager {
  private static read(): InventoryData {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") as Partial<InventoryData>;
      return { owned: [...new Set([...STARTER_ITEMS, ...(Array.isArray(parsed.owned) ? parsed.owned.filter((id): id is string => typeof id === "string") : [])])] };
    } catch { return { owned: [] }; }
  }

  private static write(data: InventoryData): void {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
  }

  public static getOwnedItems(): string[] { return this.read().owned; }
  public static owns(itemId: string): boolean { return this.read().owned.includes(itemId); }

  public static purchase(itemId: string): { success: boolean; reason?: "not_found" | "owned" | "insufficient_gold" } {
    const item = COSMETIC_CATALOG.find(entry => entry.id === itemId);
    if (!item) return { success: false, reason: "not_found" };
    const inventory = this.read();
    if (inventory.owned.includes(itemId)) return { success: false, reason: "owned" };
    if (!ProgressionManager.spendGold(item.priceGold)) return { success: false, reason: "insufficient_gold" };
    inventory.owned.push(itemId);
    this.write(inventory);
    return { success: true };
  }

  public static equip(itemId: string): AvatarEquipment | null {
    const item = COSMETIC_CATALOG.find(entry => entry.id === itemId);
    if (!item || !this.owns(itemId)) return null;
    let equipment: AvatarEquipment = {};
    try { equipment = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}") as AvatarEquipment; } catch {}
    equipment[item.slot] = item.id;
    try { localStorage.setItem("gunforce.avatarEquipment", JSON.stringify(equipment)); } catch {}
    return equipment;
  }

  public static unequip(slot: AvatarSlotKey): AvatarEquipment {
    let equipment: AvatarEquipment = {};
    try { equipment = JSON.parse(localStorage.getItem("gunforce.avatarEquipment") || "{}") as AvatarEquipment; } catch {}
    equipment[slot] = null;
    try { localStorage.setItem("gunforce.avatarEquipment", JSON.stringify(equipment)); } catch {}
    return equipment;
  }
}
