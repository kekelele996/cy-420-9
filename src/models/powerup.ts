import { PowerUpType } from '../constants/powerup';

export interface PowerUp {
  id: string;
  type: PowerUpType;
  x: number;
  y: number;
  spawn_tick: number;
}

export interface ActiveEffect {
  type: PowerUpType;
  remaining_ticks: number;
  start_tick: number;
}
