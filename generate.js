const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

// 获取命令行参数中的文件名，默认为 sample.xlsx
const fileName = process.argv[2] || 'sample.xlsx';
const filePath = path.resolve(process.cwd(), fileName);

if (!fs.existsSync(filePath)) {
  console.error(`File not found: ${filePath}`);
  process.exit(1);
}

// 读取 Excel 文件
const workbook = XLSX.readFile(filePath);
const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];

// 转换为 JSON
const jsonData = XLSX.utils.sheet_to_json(worksheet);

if (jsonData.length === 0) {
  console.error('Excel file is empty or has no data in the first sheet.');
  process.exit(1);
}

// 生成 columns
// 假设第一行数据的 key 就是表头
const firstRow = jsonData[0];
const columns = Object.keys(firstRow).map(key => ({
  title: key,
  dataIndex: key,
  key: key,
}));

// 生成 Vue 代码模板
const vueTemplate = `
<template>
  <a-table :columns="columns" :data-source="dataSource" />
</template>

<script setup>
import { ref } from 'vue';

const columns = ref(${JSON.stringify(columns, null, 2)});

const dataSource = ref(${JSON.stringify(jsonData, null, 2)});
</script>
`;

// 输出结果
const outputFileName = fileName.replace(/\.[^/.]+$/, "") + '.vue';
fs.writeFileSync(outputFileName, vueTemplate);

console.log(`Successfully generated ${outputFileName}`);
console.log('-----------------------------------');
console.log(vueTemplate);
