import { Models } from '@/prisma-pidoc/contract.js';
import { Scalars, Shape } from '@prisma/orm-postgres/components';

export type SapClienti = Scalars<Models.public_SapClienti>;
export type SapMateriali = Shape<
  Models.public_SapMateriali,
  { '+': 'sapMaterialiEans' }
>;
export type SapBom = Scalars<Models.public_SapBom>;
