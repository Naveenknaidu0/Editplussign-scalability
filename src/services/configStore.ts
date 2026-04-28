/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SystemConfig {
  plans: Record<string, any>;
  features: Record<string, any>;
  organizations: Record<string, any>;
  users: Record<string, any>;
  usage: Record<string, any>;
  billing: Record<string, any>;
}

class ConfigStore {
  private config: SystemConfig = {
    plans: {},
    features: {},
    organizations: {},
    users: {},
    usage: {},
    billing: {}
  };

  getConfig(): SystemConfig {
    return this.config;
  }

  updateConfig(newConfig: Partial<SystemConfig>) {
    this.config = { ...this.config, ...newConfig };
  }
}

export const configStore = new ConfigStore();
