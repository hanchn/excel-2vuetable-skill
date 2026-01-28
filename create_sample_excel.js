const XLSX = require('xlsx');

const data = [
  { Name: 'John Doe', Age: 28, Address: 'New York No. 1 Lake Park', Tags: 'Nice, Developer' },
  { Name: 'Jim Green', Age: 42, Address: 'London No. 1 Lake Park', Tags: 'Loser' },
  { Name: 'Joe Black', Age: 32, Address: 'Sidney No. 1 Lake Park', Tags: 'Cool, Teacher' }
];

const ws = XLSX.utils.json_to_sheet(data);
const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

XLSX.writeFile(wb, "sample.xlsx");
console.log("sample.xlsx created");
