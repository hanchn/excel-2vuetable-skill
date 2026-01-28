
<template>
  <a-table :columns="columns" :data-source="dataSource" />
</template>

<script setup>
import { ref } from 'vue';

const columns = ref([
  {
    "title": "Name",
    "dataIndex": "Name",
    "key": "Name"
  },
  {
    "title": "Age",
    "dataIndex": "Age",
    "key": "Age"
  },
  {
    "title": "Address",
    "dataIndex": "Address",
    "key": "Address"
  },
  {
    "title": "Tags",
    "dataIndex": "Tags",
    "key": "Tags"
  }
]);

const dataSource = ref([
  {
    "Name": "John Doe",
    "Age": 28,
    "Address": "New York No. 1 Lake Park",
    "Tags": "Nice, Developer"
  },
  {
    "Name": "Jim Green",
    "Age": 42,
    "Address": "London No. 1 Lake Park",
    "Tags": "Loser"
  },
  {
    "Name": "Joe Black",
    "Age": 32,
    "Address": "Sidney No. 1 Lake Park",
    "Tags": "Cool, Teacher"
  }
]);
</script>
