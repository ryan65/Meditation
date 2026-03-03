import { GongAsset } from '../types';

export const GONG_LIBRARY: GongAsset[] = [
  { id: 'tibetan_bowl', label: 'Tibetan Bowl', file: require('../../assets/sounds/tibetan_bowl.mp3') },
  { id: 'zen_bell', label: 'Zen Bell', file: require('../../assets/sounds/zen_bell.mp3') },
  { id: 'temple_gong', label: 'Temple Gong', file: require('../../assets/sounds/temple_gong.mp3') },
  { id: 'crystal_bowl', label: 'Crystal Bowl', file: require('../../assets/sounds/crystal_bowl.mp3') },
  { id: 'wooden_bell', label: 'Wooden Bell', file: require('../../assets/sounds/wooden_bell.mp3') },
  { id: 'soft_chime', label: 'Soft Chime', file: require('../../assets/sounds/soft_chime.mp3') },
];

export const DEFAULT_GONG_ID = 'tibetan_bowl';
