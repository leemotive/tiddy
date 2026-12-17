<template>
  <ElCheckbox v-model="show" label="显示" />
  <TdTable :columns="columns" :data="tableData"></TdTable>
</template>
<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';
import { TdTable, type TdTableColumnProps } from '../../src';
import { ElCheckbox } from 'element-plus';
import { h } from 'vue';

const show = ref(true);
const tableData = ref([
  { school: '南京一中', name: '张西', mobilephone: '12345678901' },
  { school: '南京二中', name: '王武', mobilephone: '12345678902' },
]);

const sec = ref(new Date().getSeconds());
const intervalId = setInterval(() => {
  sec.value = new Date().getSeconds();
}, 1000);

const columns: TdTableColumnProps[] = [
  {
    type: 'selection',
  },
  {
    type: 'index',
    hide: show,
  },
  {
    label: computed(() => `学校 (${sec.value})`),
    prop: 'school',
    columnKey: 'school',
  },
  {
    label: '类型',
    prop: 'category',
    columns: [
      {
        label: '姓名',
        prop: 'name',
        transform: [(v, r) => [v, h('br'), r.mobilephone]],
      },
      {
        label: computed(() => `联系电话 (${sec.value})`),
        prop: 'mobilephone',
        columnKey: 'mobilephone',
        dangerouslyUseHTMLString: true,
        transform: [(v) => `联系电话: <br /> ${v}`],
      },
    ],
  },
];

onUnmounted(() => {
  clearInterval(intervalId);
});
</script>
