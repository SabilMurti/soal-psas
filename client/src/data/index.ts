import type { DatasetMap, GradeId } from '../types/quiz';
import { XI_BJAWA_DATASET } from './xi/bjawa';
import { XI_INGGRIS_DATASET } from './xi/inggris';
import { XI_KIK_DATASET } from './xi/kik';
import { XI_MTK_DATASET } from './xi/mtk';
import { XI_PAI_BINDO_DATASETS } from './xi/paiBindo';
import { XI_PKN_DATASET } from './xi/pkn';
import { XII_DATASETS } from './xii';
import { XII_MTK_DATASET } from './xii/mtk';

export const BUILTIN_DATASETS_BY_GRADE: Record<GradeId, DatasetMap> = {
  '12': {
    ...XII_DATASETS,
    mtk: XII_MTK_DATASET
  },
  '11': {
    ...XI_PAI_BINDO_DATASETS,
    mtk: XI_MTK_DATASET,
    inggris: XI_INGGRIS_DATASET,
    pkn: XI_PKN_DATASET,
    bjawa: XI_BJAWA_DATASET,
    kik: XI_KIK_DATASET
  }
};
