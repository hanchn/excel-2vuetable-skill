# Excel to Ant Design Vue Table Generator

这是一个简单的 Node.js 工具（Skill），用于将 Excel 文件转换为 Ant Design Vue 的 `<a-table>` 组件代码。

## 功能

- 读取 Excel 文件 (`.xlsx`, `.xls`)
- 解析第一张工作表
- 自动生成 `columns` 定义
- 自动生成 `dataSource` 数据
- 输出完整的 Vue 3 (`<script setup>`) 组件代码

## 安装

1. 确保已安装 Node.js。
2. 安装依赖：

```bash
npm install
```

## 使用方法

1. 将你的 Excel 文件准备好（例如 `data.xlsx`）。
2. 运行生成脚本：

```bash
node generate.js data.xlsx
```

3. 脚本会在当前目录下生成同名的 Vue 文件（例如 `data.vue`），并在控制台打印代码。

## 示例

假设 `sample.xlsx` 内容如下：

| Name      | Age | Address                  |
|-----------|-----|--------------------------|
| John Doe  | 28  | New York No. 1 Lake Park |

运行：
```bash
node generate.js sample.xlsx
```

生成的 `sample.vue`：
```vue
<template>
  <a-table :columns="columns" :data-source="dataSource" />
</template>

<script setup>
import { ref } from 'vue';

const columns = ref([
  { title: "Name", dataIndex: "Name", key: "Name" },
  { title: "Age", dataIndex: "Age", key: "Age" },
  { title: "Address", dataIndex: "Address", key: "Address" }
]);

const dataSource = ref([
  { Name: "John Doe", Age: 28, Address: "New York No. 1 Lake Park" }
]);
</script>
```

## 依赖

- `xlsx`: 用于解析 Excel 文件。
