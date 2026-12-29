import { LINES_IDENTIFIERS } from '@/modules/lines/lines.constants.js';
import { ANPROD_BGM_CONFIG } from './anprod.bgm.configs.js';
import { ANPROD_DIS_CONFIG } from './anprod.dis.configs.js';
import { ANPROD_NAS_CONFIG } from './anprod.nas.configs.js';
import { ANPROD_LIA_CONFIG } from './anprod.lia.configs.js';
import { ANPROD_LIS_CONFIG } from './anprod.lis.configs.js';
import { ANPROD_IMD_CONFIG } from './anprod.imd.configs.js';

export const ANPROD_POSSIBLE_LINES = [
  LINES_IDENTIFIERS.BEGIN_MESSAGE,
  LINES_IDENTIFIERS.OTHER_RECEIVERS,
  LINES_IDENTIFIERS.PROVIDER_INFORMATION,
  LINES_IDENTIFIERS.ARTICLE_INFORMATION,
  LINES_IDENTIFIERS.SUBDETAILS_ARTICLE_INFORMATION,
  LINES_IDENTIFIERS.ADDITIONAL_INFORMATION,
];

export const ANPROD_CONFIGS = [
  ANPROD_BGM_CONFIG,
  ANPROD_DIS_CONFIG,
  ANPROD_NAS_CONFIG,
  ANPROD_LIA_CONFIG,
  ANPROD_LIS_CONFIG,
  ANPROD_IMD_CONFIG,
];
