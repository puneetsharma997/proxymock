import { theme } from "antd";

// --- LIGHT MODE COLORS (Indigo + Slate) ---
const INDIGO_MAIN = "#4f46e5";          // indigo-600 (Primary Buttons, Links)
const INDIGO_HOVER = "#4338ca";         // indigo-700
const INDIGO_ACTIVE = "#3730a3";        // indigo-800
const INDIGO_LIGHT_BG = "#eef2ff";      // indigo-50 (Hover/Selected states, Sidebar active)
const INDIGO_GHOST_HOVER = "rgba(79, 70, 229, 0.08)";
const INDIGO_GHOST_ACTIVE = "rgba(79, 70, 229, 0.15)";
const INDIGO_OUTLINE = "rgba(79, 70, 229, 0.25)"; // Focus ring (focus:ring-indigo-500/50)

const SLATE_HOVER_LIGHT = "#f1f5f9";    // slate-100 (Hover states for buttons/rows)
const SLATE_HOVER_ACTIVE_LIGHT = "#e2e8f0"; // slate-200
const SLATE_BG_LAYOUT = "#f8fafc";      // slate-50 (Main background)
const SLATE_BG_CONTAINER = "#ffffff";   // white (Cards, Modals, Navbar)
const SLATE_TEXT_PRIMARY = "#0f172a";   // slate-900 (Headings, active icons)
const SLATE_TEXT_SECONDARY = "#334155"; // slate-700 (Buttons, Cancel text, Form labels)
const SLATE_TEXT_MUTED = "#475569";     // slate-600 (Subheadings, body descriptions)
const SLATE_BORDER = "#e2e8f0";         // slate-200 (Borders, Dividers)
const SLATE_BORDER_INPUT = "#cbd5e1";   // slate-300 (Input / Checkbox borders)


// --- DARK MODE COLORS (Deep Slate + Bright Indigo) ---
const INDIGO_DARK_MAIN = "#6366f1";     // indigo-500 (Primary buttons on dark)
const INDIGO_DARK_HOVER = "#818cf8";    // indigo-400 (Hover state)
const INDIGO_DARK_ACTIVE = "#4f46e5";   // indigo-600
const INDIGO_DARK_TEXT = "#818cf8";     // indigo-400 (Links, active nav items)
const INDIGO_DARK_TEXT_HOVER = "#a5b4fc"; // indigo-300
const INDIGO_DARK_LIGHT_BG = "rgba(49, 46, 129, 0.2)"; // indigo-900/20 (Sidebar active bg)
const INDIGO_DARK_GHOST_HOVER = "rgba(99, 102, 241, 0.12)";
const INDIGO_DARK_GHOST_ACTIVE = "rgba(99, 102, 241, 0.2)";
const INDIGO_DARK_OUTLINE = "rgba(99, 102, 241, 0.35)"; // Focus ring

const SLATE_HOVER_DARK = "#1e293b";     // slate-800 (Hover states, Table header)
const SLATE_HOVER_ACTIVE_DARK = "#334155"; // slate-700
const SLATE_DARK_BG_LAYOUT = "#020617"; // slate-950 (Deep background, App layout)
const SLATE_DARK_BG_CONTAINER = "#0f172a"; // slate-900 (Cards, Modals, Dropdowns)
const SLATE_DARK_BG_ELEVATED = "#1e293b"; // slate-800 (Popovers, Tooltips)
const SLATE_DARK_TEXT_PRIMARY = "#ffffff"; // white (Headings, primary text)
const SLATE_DARK_TEXT_SECONDARY = "#cbd5e1"; // slate-300 (Cancel text, interactive text)
const SLATE_DARK_TEXT_MUTED = "#94a3b8"; // slate-400 (Subheadings, muted icons)
const SLATE_DARK_BORDER = "#1e293b";    // slate-800 (Borders, Dividers)
const SLATE_DARK_BORDER_INPUT = "#334155"; // slate-700 (Input borders)


// --- EXPORTED THEMES ---
export const lightTheme = {
  algorithm: theme.defaultAlgorithm,
  token: {
    // Global Typography & Shape
    borderRadius: 8,
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',

    // Global Colors
    colorPrimary: INDIGO_MAIN,
    colorInfo: INDIGO_MAIN,
    colorLink: INDIGO_MAIN,
    colorLinkHover: INDIGO_HOVER,
    colorLinkActive: INDIGO_ACTIVE,

    // Global Backgrounds
    colorBgBase: SLATE_BG_LAYOUT,
    colorBgLayout: SLATE_BG_LAYOUT,
    colorBgContainer: SLATE_BG_CONTAINER,
    colorBgElevated: SLATE_BG_CONTAINER,

    // Global Text & Borders
    colorText: SLATE_TEXT_PRIMARY,
    colorTextSecondary: SLATE_TEXT_SECONDARY,
    colorTextTertiary: SLATE_TEXT_MUTED,
    colorBorder: SLATE_BORDER,
    colorBorderSecondary: SLATE_BORDER,

    // Global Interactive Tokens
    controlItemBgHover: INDIGO_LIGHT_BG,
    controlItemBgActive: INDIGO_LIGHT_BG,
    colorBgTextHover: INDIGO_GHOST_HOVER,
    colorBgTextActive: INDIGO_GHOST_ACTIVE,
    colorIconHover: INDIGO_MAIN,
  },

  // Component level overrides
  components: {
    Button: {
      colorPrimary: INDIGO_MAIN,
      colorPrimaryHover: INDIGO_HOVER,
      colorPrimaryActive: INDIGO_ACTIVE,

      // Text Button Colors (Matches slate-700 to slate-900 on hover)
      colorText: SLATE_TEXT_SECONDARY,
      colorTextHover: SLATE_TEXT_PRIMARY,

      // Default Bordered Button Colors
      defaultColor: SLATE_TEXT_SECONDARY,
      defaultHoverColor: SLATE_TEXT_PRIMARY,
      defaultBorderColor: SLATE_BORDER_INPUT,

      // Hover backgrounds (Matches hover:bg-slate-100)
      textHoverBg: SLATE_HOVER_LIGHT,
      textActiveBg: SLATE_HOVER_ACTIVE_LIGHT,
      defaultHoverBg: SLATE_HOVER_LIGHT,
      defaultActiveBg: SLATE_HOVER_ACTIVE_LIGHT,

      borderRadius: 8,
    },
    Input: {
      activeBorderColor: INDIGO_MAIN,
      hoverBorderColor: INDIGO_MAIN,
      activeShadow: `0 0 0 2px ${INDIGO_OUTLINE}`,
      colorBgContainer: SLATE_BG_CONTAINER,
      colorBorder: SLATE_BORDER_INPUT,
      borderRadius: 8,
    },
    Select: {
      activeBorderColor: INDIGO_MAIN,
      hoverBorderColor: INDIGO_MAIN,
      activeShadow: `0 0 0 2px ${INDIGO_OUTLINE}`,
      optionActiveBg: INDIGO_LIGHT_BG,
      optionSelectedBg: INDIGO_LIGHT_BG,
      optionSelectedColor: INDIGO_MAIN,
      colorBgContainer: SLATE_BG_CONTAINER,
      colorBorder: SLATE_BORDER_INPUT,
      borderRadius: 8,
    },
    Menu: {
      itemHoverBg: INDIGO_LIGHT_BG,
      itemHoverColor: INDIGO_MAIN,
      itemSelectedBg: INDIGO_LIGHT_BG,
      itemSelectedColor: INDIGO_MAIN,
      itemActiveBg: INDIGO_LIGHT_BG,
      colorBgContainer: SLATE_BG_CONTAINER,
      borderRadius: 8,
    },
    Dropdown: {
      controlItemBgHover: SLATE_HOVER_LIGHT,
      colorBgElevated: SLATE_BG_CONTAINER,
      borderRadiusLG: 8,
    },
    Modal: {
      colorBgMask: "rgba(0, 0, 0, 0.6)", // Backdrop blur-sm matching black/60
      borderRadiusLG: 16, // Matches rounded-2xl
      colorBgContainer: SLATE_BG_CONTAINER,
    },
    Table: {
      borderRadius: 12,
      colorBgContainer: SLATE_BG_CONTAINER,
      headerBg: SLATE_BG_LAYOUT,
      headerColor: SLATE_TEXT_SECONDARY,
      borderColor: SLATE_BORDER,
    },
  },
};

export const darkTheme = {
  algorithm: theme.darkAlgorithm,
  token: {
    // Global Typography & Shape
    borderRadius: 8,
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',

    // Global Colors
    colorPrimary: INDIGO_DARK_MAIN,
    colorInfo: INDIGO_DARK_MAIN,
    colorLink: INDIGO_DARK_TEXT,
    colorLinkHover: INDIGO_DARK_TEXT_HOVER,
    colorLinkActive: INDIGO_DARK_ACTIVE,

    // Dark Mode Global Backgrounds
    colorBgBase: SLATE_DARK_BG_LAYOUT,
    colorBgLayout: SLATE_DARK_BG_LAYOUT,
    colorBgContainer: SLATE_DARK_BG_CONTAINER,
    colorBgElevated: SLATE_DARK_BG_ELEVATED,

    // Dark Mode Text & Borders
    colorText: SLATE_DARK_TEXT_PRIMARY,
    colorTextSecondary: SLATE_DARK_TEXT_SECONDARY,
    colorTextTertiary: SLATE_DARK_TEXT_MUTED,
    colorBorder: SLATE_DARK_BORDER,
    colorBorderSecondary: SLATE_DARK_BORDER,

    // Global Interactive Tokens
    controlItemBgHover: INDIGO_DARK_GHOST_HOVER,
    controlItemBgActive: INDIGO_DARK_GHOST_ACTIVE,
    colorBgTextHover: INDIGO_DARK_GHOST_HOVER,
    colorBgTextActive: INDIGO_DARK_GHOST_ACTIVE,
    colorIconHover: INDIGO_DARK_HOVER,
  },

  // Component level overrides
  components: {
    Button: {
      colorPrimary: INDIGO_MAIN, // Keeps vibrant indigo-600 for solid buttons
      colorPrimaryHover: INDIGO_HOVER,
      colorPrimaryActive: INDIGO_ACTIVE,

      // Text Button Colors (Matches dark:text-slate-300 to dark:text-white on hover)
      colorText: SLATE_DARK_TEXT_SECONDARY,
      colorTextHover: SLATE_DARK_TEXT_PRIMARY,

      // Default Bordered Button Colors
      defaultColor: SLATE_DARK_TEXT_SECONDARY,
      defaultHoverColor: SLATE_DARK_TEXT_PRIMARY,
      defaultBorderColor: SLATE_DARK_BORDER_INPUT,
      defaultBg: SLATE_DARK_BG_CONTAINER,

      // Hover backgrounds (Matches dark:hover:bg-slate-800)
      textHoverBg: SLATE_HOVER_DARK,
      textActiveBg: SLATE_HOVER_ACTIVE_DARK,
      defaultHoverBg: SLATE_HOVER_DARK,
      defaultActiveBg: SLATE_HOVER_ACTIVE_DARK,

      borderRadius: 8,
    },
    Input: {
      activeBorderColor: INDIGO_DARK_MAIN,
      hoverBorderColor: INDIGO_DARK_HOVER,
      activeShadow: `0 0 0 2px ${INDIGO_DARK_OUTLINE}`,
      colorBgContainer: SLATE_DARK_BG_LAYOUT,
      colorBorder: SLATE_DARK_BORDER_INPUT,
      borderRadius: 8,
    },
    Select: {
      activeBorderColor: INDIGO_DARK_MAIN,
      hoverBorderColor: INDIGO_DARK_HOVER,
      activeShadow: `0 0 0 2px ${INDIGO_DARK_OUTLINE}`,
      optionActiveBg: INDIGO_DARK_LIGHT_BG,
      optionSelectedBg: INDIGO_DARK_LIGHT_BG,
      optionSelectedColor: INDIGO_DARK_TEXT,
      colorBgContainer: SLATE_DARK_BG_LAYOUT,
      colorBorder: SLATE_DARK_BORDER_INPUT,
      borderRadius: 8,
    },
    Menu: {
      itemHoverBg: SLATE_HOVER_DARK,
      itemHoverColor: INDIGO_DARK_TEXT,
      itemSelectedBg: INDIGO_DARK_LIGHT_BG,
      itemSelectedColor: INDIGO_DARK_TEXT,
      itemActiveBg: INDIGO_DARK_LIGHT_BG,
      colorBgContainer: SLATE_DARK_BG_CONTAINER,
      borderRadius: 8,
    },
    Dropdown: {
      controlItemBgHover: SLATE_HOVER_DARK,
      colorBgElevated: SLATE_DARK_BG_CONTAINER,
      borderRadiusLG: 8,
    },
    Modal: {
      colorBgMask: "rgba(0, 0, 0, 0.75)",
      borderRadiusLG: 16,
      colorBgContainer: SLATE_DARK_BG_CONTAINER,
      colorIconHover: INDIGO_DARK_HOVER,
    },
    Table: {
      borderRadius: 12,
      colorBgContainer: SLATE_DARK_BG_CONTAINER,
      headerBg: SLATE_HOVER_DARK,
      headerColor: SLATE_DARK_TEXT_SECONDARY,
      borderColor: SLATE_DARK_BORDER,
    },
  },
};