import type { DatasetMap, GradeId } from '../types/quiz';
import { XI_MTK_DATASET } from './xi/mtk';
import { XI_PAI_BINDO_DATASETS } from './xi/paiBindo';
import { XII_DATASETS } from './xii';

export const BUILTIN_DATASETS_BY_GRADE: Record<GradeId, DatasetMap> = {
  '12': XII_DATASETS,
  '11': {
    ...XI_PAI_BINDO_DATASETS,
    mtk: XI_MTK_DATASET
  }
};
