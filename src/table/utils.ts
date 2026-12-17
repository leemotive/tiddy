import { isRef, unref, type ExtractPublicPropTypes, type PropType, type Ref } from "vue"
import type { AnyFunction, GetSlotsFunction, OrArray, SlotDef } from "../types";
import type { TableColumnInstance } from 'element-plus'

import type { InjectionKey } from 'vue';
import { isObject } from "yatter";

export interface TableContext {
  getParentSlots: GetSlotsFunction;
}
export const tableCtxKey: InjectionKey<TableContext> = Symbol('tableCtxKey');

type TableColumnProp = {
  slots: {
    type: PropType<OrArray<SlotDef>>;
    default: null;
  };
  columns: {
    type: PropType<TdTableColumnProps[]>;
    default: () => never[];
  };
  transform: {
    type: PropType<AnyFunction[]>;
    default: () => never[];
  };
  hide: {
    type: PropType<boolean | Ref<boolean>>;
    default: false;
  };
  dangerouslyUseHTMLString: {
    type: PropType<boolean | Ref<boolean>>;
    default: false;
  };
};

type ElTableColumnProps = TableColumnInstance['$props'];

export type TdTableColumnProps = ExtractPublicPropTypes<TableColumnProp & {
  label: {
    type: PropType<string | Ref<string>>;
    default: '';
  }
}> & Omit<ElTableColumnProps, 'label'>;
export const tableColumnPropsDef: TableColumnProp = {
  slots: {
    type: [Array, Object, String] as PropType<OrArray<SlotDef>>,
    default: null,
  },
  columns: {
    type: Array as PropType<TdTableColumnProps[]>,
    default: () => [],
  },
  transform: {
    type: Array as PropType<AnyFunction[]>,
    default: () => [],
  },
  hide: {
    type: [Boolean, Object] as PropType<boolean | Ref<boolean>>,
    default: false,
  },
  dangerouslyUseHTMLString: {
    type: [Boolean, Object] as PropType<boolean | Ref<boolean>>,
    default: false,
  },
};



export const tablePropsDef = {
  columns: {
    type: Array as PropType<TdTableColumnProps[]>,
    default: () => [],
  },
};

export type TdTableProps = ExtractPublicPropTypes<typeof tablePropsDef>;

export function unrefObjProp(p: any) {
  if (isRef(p)) {
    return unref(p);
  }
  if (isObject(p)) {
    return Object.fromEntries(Object.entries(p).map(([k, v]) => [k, unref(v)]));
  }
  return p;
}