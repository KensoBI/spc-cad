export type AnnotationInfo = {
  title?: string;
  color?: string;
};

export type Flag = AnnotationInfo & {
  type: 'flag';
  time: number;
};

export type Region = AnnotationInfo & {
  type: 'region';
  timeStart?: number;
  timeEnd?: number;
};

export type AnnotationEntity = Flag | Region;

export function isAnnotationEntity(value: any): value is AnnotationEntity {
  return (value?.type === 'flag' && typeof value?.time === 'number') || value?.type === 'region';
}

export function isAnnotationEntityArray(value: any): value is AnnotationEntity[] {
  if (!Array.isArray(value)) {
    return false;
  }
  for (const en of value) {
    if (!isAnnotationEntity(en)) {
      return false;
    }
  }
  return true;
}
