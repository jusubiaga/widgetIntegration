import { CanvasStrategy } from "./CanvasStrategy";
import { IntegrationStrategy } from "./IntegrationStrategy";
import { MoodleStrategy } from "./MoodleStrategy";
import { ReactStrategy } from "./ReactStrategy";
import { WordPressStrategy } from "./WordPressStrategy";

export type StrategyType = "canvas" | "moodle" | "react" | "wordpress";

export interface StrategyConfig {
  type: StrategyType;
  clientId: string;
  instance?: string;
}

export class StrategyFactory {
  private static strategies = new Map<string, IntegrationStrategy>();

  static createStrategy(config: StrategyConfig): IntegrationStrategy {
    const key = `${config.type}_${config.clientId}`;

    // Return existing strategy if already created
    if (this.strategies.has(key)) {
      return this.strategies.get(key)!;
    }

    let strategy: IntegrationStrategy;

    switch (config.type) {
      case "canvas":
        strategy = new CanvasStrategy(config.clientId, config.instance);
        break;
      case "moodle":
        strategy = new MoodleStrategy(config.clientId, config.instance);
        break;
      case "react":
        strategy = new ReactStrategy(config.clientId, config.instance);
        break;
      case "wordpress":
        strategy = new WordPressStrategy(config.clientId, config.instance);
        break;
      default:
        throw new Error(`Strategy type '${config.type}' not supported`);
    }

    // Store strategy for reuse
    this.strategies.set(key, strategy);

    return strategy;
  }

  static getStrategy(
    type: StrategyType,
    clientId: string
  ): IntegrationStrategy | null {
    const key = `${type}_${clientId}`;
    return this.strategies.get(key) || null;
  }

  static removeStrategy(type: StrategyType, clientId: string): boolean {
    const key = `${type}_${clientId}`;
    return this.strategies.delete(key);
  }

  static clearAllStrategies(): void {
    this.strategies.clear();
  }

  static getStrategyCount(): number {
    return this.strategies.size;
  }

  static getStrategyKeys(): string[] {
    return Array.from(this.strategies.keys());
  }
}
