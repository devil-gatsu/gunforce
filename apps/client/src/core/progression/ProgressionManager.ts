export interface ProgressionProfile {
  level: number;
  xp: number;
  gold: number;
  wins: number;
  matches: number;
  totalDamage: number;
  dailyDate: string;
  dailyDamage: number;
  dailyWins: number;
}

export interface ProgressionReward {
  xp: number;
  gold: number;
  levelUps: number;
  profile: ProgressionProfile;
}

const STORAGE_KEY = "gunforce.progression.v1";
const DAILY_DAMAGE_GOAL = 500;

const defaultProfile = (): ProgressionProfile => ({
  level: 1,
  xp: 0,
  gold: 100,
  wins: 0,
  matches: 0,
  totalDamage: 0,
  dailyDate: new Date().toISOString().slice(0, 10),
  dailyDamage: 0,
  dailyWins: 0,
});

export class ProgressionManager {
  private static read(): ProgressionProfile {
    let profile = defaultProfile();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) profile = { ...profile, ...JSON.parse(raw) };
    } catch {
      // Keep a usable local profile if storage is unavailable or malformed.
    }
    const today = new Date().toISOString().slice(0, 10);
    if (profile.dailyDate !== today) {
      profile.dailyDate = today;
      profile.dailyDamage = 0;
      profile.dailyWins = 0;
    }
    return profile;
  }

  private static write(profile: ProgressionProfile): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Progression remains available for this session if browser storage is blocked.
    }
  }

  private static xpForNextLevel(level: number): number {
    return 100 + Math.max(0, level - 1) * 75;
  }

  private static applyReward(profile: ProgressionProfile, xp: number, gold: number): number {
    profile.xp += xp;
    profile.gold += gold;
    let levelUps = 0;
    let required = this.xpForNextLevel(profile.level);
    while (profile.xp >= required) {
      profile.xp -= required;
      profile.level += 1;
      levelUps += 1;
      required = this.xpForNextLevel(profile.level);
    }
    return levelUps;
  }

  public static getProfile(): ProgressionProfile {
    const profile = this.read();
    this.write(profile);
    return profile;
  }

  public static getNextLevelXp(level: number): number {
    return this.xpForNextLevel(level);
  }

  public static spendGold(amount: number): boolean {
    const cost = Math.max(0, Math.floor(amount));
    const profile = this.read();
    if (profile.gold < cost) return false;
    profile.gold -= cost;
    this.write(profile);
    return true;
  }

  public static recordDamage(amount: number): ProgressionReward {
    const profile = this.read();
    const safeDamage = Math.max(0, Math.floor(amount));
    profile.totalDamage += safeDamage;
    profile.dailyDamage += safeDamage;

    const damageXp = Math.floor(safeDamage / 10);
    const damageGold = Math.floor(safeDamage / 25);
    let xp = damageXp;
    let gold = damageGold;

    if (profile.dailyDamage >= DAILY_DAMAGE_GOAL && profile.dailyDamage - safeDamage < DAILY_DAMAGE_GOAL) {
      xp += 50;
      gold += 50;
    }

    const levelUps = this.applyReward(profile, xp, gold);
    this.write(profile);
    return { xp, gold, levelUps, profile };
  }

  public static recordVictory(defeatedBots: number): ProgressionReward {
    const profile = this.read();
    profile.matches += 1;
    profile.wins += 1;
    profile.dailyWins += 1;

    let xp = 100 + Math.max(1, defeatedBots) * 25;
    let gold = 50 + Math.max(1, defeatedBots) * 15;
    if (profile.dailyWins === 1) {
      xp += 75;
      gold += 50;
    }

    const levelUps = this.applyReward(profile, xp, gold);
    this.write(profile);
    return { xp, gold, levelUps, profile };
  }

  public static getDailyMissions() {
    const profile = this.getProfile();
    return [
      { id: "damage", title: "Causar 500 de dano", progress: Math.min(profile.dailyDamage, DAILY_DAMAGE_GOAL), goal: DAILY_DAMAGE_GOAL, completed: profile.dailyDamage >= DAILY_DAMAGE_GOAL, reward: "50 XP + 50 Gold" },
      { id: "victory", title: "Vencer uma partida", progress: Math.min(profile.dailyWins, 1), goal: 1, completed: profile.dailyWins >= 1, reward: "75 XP + 50 Gold" },
    ];
  }
}
