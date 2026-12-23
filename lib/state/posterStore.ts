"use client";

import { create } from "zustand";
import { Orientation, SIZE_PRESETS, SizePreset } from "@/lib/canvas/sizes";
import type { LogoAreaStyle } from "@/lib/ai/types";

export type EventDetails = {
  title: string;
  date: string;
  venue: string;
  time: string;
  endTime: string;
  highlights: string;
  price: string;
  tnc: string;
};

export type TargetChat = "gemini" | "chatgpt";

export type EventCount = 1 | 2;

export type QrCount = 1 | 2 | 3;

type PosterState = {
  /** Always holds two slots so the second event's details survive toggling. */
  events: [EventDetails, EventDetails];
  eventCount: EventCount;
  posterHeadline: string;
  stylePrompt: string;
  /** "auto", "custom", or a STYLE_PRESETS id. */
  styleId: string;
  sizePreset: SizePreset;
  orientation: Orientation;
  logoCount: number;
  logoAreaStyle: LogoAreaStyle;
  includeQr: boolean;
  qrCount: QrCount;
  includePhotoSpace: boolean;
  photoSpaceBorder: boolean;
  photoJoiningUs: boolean;
  targetChat: TargetChat;

  setEventDetails: (index: 0 | 1, patch: Partial<EventDetails>) => void;
  setEventCount: (n: EventCount) => void;
  setPosterHeadline: (s: string) => void;
  setStylePrompt: (s: string) => void;
  setStyleId: (id: string) => void;
  setSizePreset: (s: SizePreset) => void;
  setOrientation: (o: Orientation) => void;
  setLogoCount: (n: number) => void;
  setLogoAreaStyle: (style: LogoAreaStyle) => void;
  setIncludeQr: (b: boolean) => void;
  setQrCount: (n: QrCount) => void;
  setIncludePhotoSpace: (b: boolean) => void;
  setPhotoSpaceBorder: (b: boolean) => void;
  setPhotoJoiningUs: (b: boolean) => void;
  setTargetChat: (t: TargetChat) => void;
};

const DEFAULT_DETAILS: EventDetails = {
  title: "",
  date: "",
  venue: "",
  time: "",
  endTime: "",
  highlights: "",
  price: "",
  tnc: "",
};

export const usePosterStore = create<PosterState>((set) => ({
  events: [DEFAULT_DETAILS, DEFAULT_DETAILS],
  eventCount: 1,
  posterHeadline: "",
  stylePrompt: "",
  styleId: "auto",
  sizePreset: SIZE_PRESETS[0],
  orientation: "portrait",
  logoCount: 2,
  logoAreaStyle: "auto",
  includeQr: true,
  qrCount: 1,
  includePhotoSpace: false,
  photoSpaceBorder: false,
  photoJoiningUs: false,
  targetChat: "gemini",

  setEventDetails: (index, patch) =>
    set((s) => {
      const events: [EventDetails, EventDetails] = [...s.events];
      events[index] = { ...events[index], ...patch };
      return { events };
    }),
  setEventCount: (eventCount) => set({ eventCount }),
  setPosterHeadline: (posterHeadline) => set({ posterHeadline }),
  setStylePrompt: (stylePrompt) => set({ stylePrompt }),
  setStyleId: (styleId) => set({ styleId }),
  setSizePreset: (sizePreset) => set({ sizePreset }),
  setOrientation: (orientation) => set({ orientation }),
  setLogoCount: (n) =>
    set({ logoCount: Math.max(0, Math.min(6, Math.round(n))) }),
  setIncludeQr: (includeQr) => set({ includeQr }),
  setQrCount: (qrCount) => set({ qrCount }),
  setLogoAreaStyle: (logoAreaStyle) => set({ logoAreaStyle }),
  setIncludePhotoSpace: (includePhotoSpace) => set({ includePhotoSpace }),
  setPhotoSpaceBorder: (photoSpaceBorder) => set({ photoSpaceBorder }),
  setPhotoJoiningUs: (photoJoiningUs) => set({ photoJoiningUs }),
  setTargetChat: (targetChat) => set({ targetChat }),
}));
