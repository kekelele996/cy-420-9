export enum PowerUpType {
  SPEED = 'speed',
  INVINCIBLE = 'invincible',
}

export const POWERUP_CONFIG = {
  [PowerUpType.SPEED]: {
    name: '加速',
    color: '#f2994a',
    duration: 10,
    symbol: '⚡',
    multiplier: 2,
  },
  [PowerUpType.INVINCIBLE]: {
    name: '无敌',
    color: '#9b51e0',
    duration: 8,
    symbol: '🛡️',
  },
};

export const POWERUP_SPAWN = {
  minInterval: 5,
  maxInterval: 12,
  maxActive: 3,
  maxPerType: 2,
};
