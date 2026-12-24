export type TravelPreference =
  | "any"
  | "public-transit"
  | "walking"
  | "ride-hailing";

export type RouteGuideStepMode =
  | "walking"
  | "public-transit"
  | "angkot"
  | "ojol"
  | "info";

export interface RouteGuideStep {
  mode: RouteGuideStepMode;
  title: string;
  detail: string;
}

export interface AiRouteGuide {
  title: string;
  overview: string;
  steps: RouteGuideStep[];
  alternatives: string[];
  warnings: string[];
}

const validPreferences = new Set<string>([
  "any",
  "public-transit",
  "walking",
  "ride-hailing",
]);
const validModes = new Set<string>([
  "walking",
  "public-transit",
  "angkot",
  "ojol",
  "info",
]);

export function isTravelPreference(value: unknown): value is TravelPreference {
  return typeof value === "string" && validPreferences.has(value);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isText(value: unknown, maximumLength: number) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= maximumLength
  );
}

function isTextList(value: unknown, maximumItems: number) {
  return (
    Array.isArray(value) &&
    value.length <= maximumItems &&
    value.every((item) => isText(item, 320))
  );
}

function isRouteGuideStep(value: unknown): value is RouteGuideStep {
  return (
    isRecord(value) &&
    typeof value.mode === "string" &&
    validModes.has(value.mode) &&
    isText(value.title, 100) &&
    isText(value.detail, 320)
  );
}

export function isAiRouteGuide(value: unknown): value is AiRouteGuide {
  if (!isRecord(value) || !Array.isArray(value.steps)) {
    return false;
  }

  return (
    isText(value.title, 100) &&
    isText(value.overview, 600) &&
    value.steps.length > 0 &&
    value.steps.length <= 6 &&
    value.steps.every(isRouteGuideStep) &&
    isTextList(value.alternatives, 4) &&
    isTextList(value.warnings, 4)
  );
}
