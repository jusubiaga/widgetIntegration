import { CanvasStrategy } from "./CanvasStrategy";
import { MoodleStrategy } from "./MoodleStrategy";
import { ReactStrategy } from "./ReactStrategy";
import { WordPressStrategy } from "./WordPressStrategy";
import { StrategyFactory } from "./StrategyFactory";

export { StrategyFactory };

// Export individual strategies for direct use if needed
export { CanvasStrategy, MoodleStrategy, ReactStrategy, WordPressStrategy };
export type { IntegrationStrategy } from "./IntegrationStrategy";

// Utility functions for common use cases
export const createCanvasStrategy = (clientId: string, instance?: string) =>
  StrategyFactory.createStrategy({ type: "canvas", clientId, instance });

export const createMoodleStrategy = (clientId: string, instance?: string) =>
  StrategyFactory.createStrategy({ type: "moodle", clientId, instance });

export const createReactStrategy = (clientId: string, instance?: string) =>
  StrategyFactory.createStrategy({ type: "react", clientId, instance });

export const createWordPressStrategy = (clientId: string, instance?: string) =>
  StrategyFactory.createStrategy({ type: "wordpress", clientId, instance });

// Quick access to existing strategies
export const getCanvasStrategy = (clientId: string) =>
  StrategyFactory.getStrategy("canvas", clientId);

export const getMoodleStrategy = (clientId: string) =>
  StrategyFactory.getStrategy("moodle", clientId);

export const getReactStrategy = (clientId: string) =>
  StrategyFactory.getStrategy("react", clientId);

export const getWordPressStrategy = (clientId: string) =>
  StrategyFactory.getStrategy("wordpress", clientId);
