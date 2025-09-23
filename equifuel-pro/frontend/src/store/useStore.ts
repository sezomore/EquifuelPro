import { create } from "zustand";

// Types for Horse Profile
export interface HorseProfile {
  name: string;
  age_years: number;
  weight_kg: number;
  activity_level:
    | "maintenance"
    | "light_work"
    | "moderate_work"
    | "heavy_work"
    | "very_heavy_work";
  life_stage: "young" | "mature" | "senior";
  sex: "mare" | "stallion" | "gelding";
  discipline?: "jumping" | "dressage" | "eventing" | "endurance" | "racing" | "general";
  climate?: "temperate" | "hot" | "cold";
}

// Types for Diet Input
export interface ForageItem {
  forage_id: number;
  amount_kg_per_day: number;
  name?: string; // For display purposes
  analysis_json?: Record<string, any>; // For lot analysis
}

export interface FeedItem {
  feed_id: number;
  amount_kg_per_day: number;
  name?: string; // For display purposes
}

export interface SupplementItem {
  supplement_id: number;
  amount_per_day: number;
  unit: "servings" | "g" | "ml";
  name?: string; // For display purposes
  actives_json?: Record<string, number>; // For nutrient content
}

export interface DietInput {
  forages: ForageItem[];
  feeds: FeedItem[];
  supplements: SupplementItem[];
}

// Types for Schedule
export interface MealSlot {
  time_24h: string;
  label: string;
}

export interface Schedule {
  meals: MealSlot[];
  work_blocks: string[];
  timezone: string;
}

// Types for Requirement Overrides
export interface RequirementOverrides {
  sweat_mult?: number;
  vit_e_iu?: number;
}

// Store interface
interface Store {
  // Horse Profile state
  horseProfile: HorseProfile;
  setHorseProfile: (profile: Partial<HorseProfile>) => void;
  resetHorseProfile: () => void;

  // Diet Input state
  dietInput: DietInput;
  setDietInput: (diet: Partial<DietInput>) => void;
  addForage: (forage: ForageItem) => void;
  updateForage: (index: number, forage: Partial<ForageItem>) => void;
  removeForage: (index: number) => void;
  addFeed: (feed: FeedItem) => void;
  updateFeed: (index: number, feed: Partial<FeedItem>) => void;
  removeFeed: (index: number) => void;
  addSupplement: (supplement: SupplementItem) => void;
  updateSupplement: (
    index: number,
    supplement: Partial<SupplementItem>,
  ) => void;
  removeSupplement: (index: number) => void;
  addSaltSupplement: () => void;
  resetDietInput: () => void;

  // Schedule state
  schedule: Schedule;
  setSchedule: (schedule: Schedule) => void;
  resetSchedule: () => void;

  // Requirement Overrides state
  overrides: RequirementOverrides;
  setOverrides: (overrides: Partial<RequirementOverrides>) => void;
  resetOverrides: () => void;

  // UI state
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  error: string | null;
  setError: (error: string | null) => void;
}

// Default values
const defaultHorseProfile: HorseProfile = {
  name: "",
  age_years: 8,
  weight_kg: 500,
  activity_level: "moderate_work",
  life_stage: "mature",
  sex: "gelding",
};

const defaultDietInput: DietInput = {
  forages: [],
  feeds: [],
  supplements: [],
};

const defaultSchedule: Schedule = {
  meals: [
    { time_24h: "06:30", label: "AM" },
    { time_24h: "12:30", label: "Lunch" },
    { time_24h: "18:30", label: "PM" },
  ],
  work_blocks: [],
  timezone: "UTC",
};

const defaultOverrides: RequirementOverrides = {};

// Create the store
export const useStore = create<Store>((set) => ({
  // Horse Profile state
  horseProfile: defaultHorseProfile,
  setHorseProfile: (profile) =>
    set((state) => ({
      horseProfile: { ...state.horseProfile, ...profile },
    })),
  resetHorseProfile: () => set({ horseProfile: defaultHorseProfile }),

  // Diet Input state
  dietInput: defaultDietInput,
  setDietInput: (diet) =>
    set((state) => ({
      dietInput: { ...state.dietInput, ...diet },
    })),

  // Forage management
  addForage: (forage) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        forages: [...state.dietInput.forages, forage],
      },
    })),
  updateForage: (index, forage) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        forages: state.dietInput.forages.map((item, i) =>
          i === index ? { ...item, ...forage } : item,
        ),
      },
    })),
  removeForage: (index) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        forages: state.dietInput.forages.filter((_, i) => i !== index),
      },
    })),

  // Feed management
  addFeed: (feed) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        feeds: [...state.dietInput.feeds, feed],
      },
    })),
  updateFeed: (index, feed) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        feeds: state.dietInput.feeds.map((item, i) =>
          i === index ? { ...item, ...feed } : item,
        ),
      },
    })),
  removeFeed: (index) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        feeds: state.dietInput.feeds.filter((_, i) => i !== index),
      },
    })),

  // Supplement management
  addSupplement: (supplement) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        supplements: [...state.dietInput.supplements, supplement],
      },
    })),
  updateSupplement: (index, supplement) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        supplements: state.dietInput.supplements.map((item, i) =>
          i === index ? { ...item, ...supplement } : item,
        ),
      },
    })),
  removeSupplement: (index) =>
    set((state) => ({
      dietInput: {
        ...state.dietInput,
        supplements: state.dietInput.supplements.filter((_, i) => i !== index),
      },
    })),

  addSaltSupplement: () =>
    set((state) => {
      // Check if salt already exists
      const hasSalt = state.dietInput.supplements.some(supp => 
        supp.name?.toLowerCase().includes("salt") || 
        supp.name?.toLowerCase().includes("nacl")
      );
      
      if (hasSalt) {
        return state; // Don't add if already exists
      }

      const saltSupplement: SupplementItem = {
        supplement_id: Date.now(), // Generate unique ID
        amount_per_day: 28,
        unit: "g",
        name: "Salt (NaCl)",
        actives_json: {
          NaCl_g: 28
        }
      };

      return {
        dietInput: {
          ...state.dietInput,
          supplements: [...state.dietInput.supplements, saltSupplement],
        },
      };
    }),

  resetDietInput: () => set({ dietInput: defaultDietInput }),

  // Schedule state
  schedule: defaultSchedule,
  setSchedule: (schedule) => set({ schedule }),
  resetSchedule: () => set({ schedule: defaultSchedule }),

  // Requirement Overrides state
  overrides: defaultOverrides,
  setOverrides: (overrides) =>
    set((state) => ({
      overrides: { ...state.overrides, ...overrides },
    })),
  resetOverrides: () => set({ overrides: defaultOverrides }),

  // UI state
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  error: null,
  setError: (error) => set({ error }),
}));

// Helper functions
export const calculateBodyWeightPercent = (
  amountKg: number,
  bodyWeightKg: number,
): number => {
  return (amountKg / bodyWeightKg) * 100;
};

export const calculateKgFromBodyWeightPercent = (
  percent: number,
  bodyWeightKg: number,
): number => {
  return (percent / 100) * bodyWeightKg;
};
