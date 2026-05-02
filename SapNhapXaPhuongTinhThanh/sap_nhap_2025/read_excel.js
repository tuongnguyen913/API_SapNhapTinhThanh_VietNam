const XLSX = require('xlsx');
const fs = require('fs');

console.log('='.repeat(80));
console.log('Reading: danh-muc-phuong-xa_moi.xlsx');
console.log('='.repeat(80));

// Read the first Excel file
const workbook1 = XLSX.readFile('danh-muc-phuong-xa_moi.xlsx');
const sheetName1 = workbook1.SheetNames[0];
const sheet1 = workbook1.Sheets[sheetName1];
const data1 = XLSX.utils.sheet_to_json(sheet1, { header: 1 });

console.log(`\nSheet name: ${sheetName1}`);
console.log(`Total rows: ${data1.length}`);
console.log(`\nFirst 15 rows:`);
data1.slice(0, 15).forEach((row, idx) => {
    console.log(`Row ${idx}: ${JSON.stringify(row)}`);
});

console.log(`\nLast 5 rows:`);
data1.slice(-5).forEach((row, idx) => {
    console.log(`Row ${data1.length - 5 + idx}: ${JSON.stringify(row)}`);
});

// Convert to JSON format
const jsonData1 = XLSX.utils.sheet_to_json(sheet1);
console.log(`\nTotal data records: ${jsonData1.length}`);
console.log(`\nFirst record (as object):`);
console.log(JSON.stringify(jsonData1[0], null, 2));

// Save full content
fs.writeFileSync('file1_full_content.json', JSON.stringify(jsonData1, null, 2), 'utf-8');
fs.writeFileSync('file1_raw_data.txt', data1.map((row, idx) => `Row ${idx}: ${JSON.stringify(row)}`).join('\n'), 'utf-8');

console.log('\n' + '='.repeat(80));
console.log('Reading: danh-sach-3321-xa-phuong.xls');
console.log('='.repeat(80));

// Read the second Excel file
const workbook2 = XLSX.readFile('danh-sach-3321-xa-phuong.xls');
const sheetName2 = workbook2.SheetNames[0];
const sheet2 = workbook2.Sheets[sheetName2];
const data2 = XLSX.utils.sheet_to_json(sheet2, { header: 1 });

console.log(`\nSheet name: ${sheetName2}`);
console.log(`Total rows: ${data2.length}`);
console.log(`\nFirst 15 rows:`);
data2.slice(0, 15).forEach((row, idx) => {
    console.log(`Row ${idx}: ${JSON.stringify(row)}`);
});

console.log(`\nLast 5 rows:`);
data2.slice(-5).forEach((row, idx) => {
    console.log(`Row ${data2.length - 5 + idx}: ${JSON.stringify(row)}`);
});

// Convert to JSON format
const jsonData2 = XLSX.utils.sheet_to_json(sheet2);
console.log(`\nTotal data records: ${jsonData2.length}`);
console.log(`\nFirst record (as object):`);
console.log(JSON.stringify(jsonData2[0], null, 2));

// Save full content
fs.writeFileSync('file2_full_content.json', JSON.stringify(jsonData2, null, 2), 'utf-8');
fs.writeFileSync('file2_raw_data.txt', data2.map((row, idx) => `Row ${idx}: ${JSON.stringify(row)}`).join('\n'), 'utf-8');

console.log('\n' + '='.repeat(80));
console.log('Summary');
console.log('='.repeat(80));
console.log(`File 1 (danh-muc-phuong-xa_moi.xlsx): ${data1.length} rows, ${jsonData1.length} data records`);
console.log(`File 2 (danh-sach-3321-xa-phuong.xls): ${data2.length} rows, ${jsonData2.length} data records`);
console.log('\nFull content saved to:');
console.log('  - file1_full_content.json, file1_raw_data.txt');
console.log('  - file2_full_content.json, file2_raw_data.txt');
