//1. Detect and Merge Duplicate Product Entries (Advanced Cleanup)

//Problem:
//You are building a cleanup function for an
//  inventory system. Due to a bug in the backend, 
// some products are listed multiple times with 
// different IDs but the same name (case-insensitive). 
// You need to merge duplicates and retain only the
//  first occurrence of each product (case-insensitive
//  match), while preserving the original order.

let inventory = [
  { id: 101, name: 'Laptop' },
  { id: 102, name: 'Mobile' },
  { id: 103, name: 'laptop' },
  { id: 104, name: 'Tablet' },
  { id: 105, name: 'MOBILE' },
  { id: 106, name: 'Camera' }
];

const valid = inventory.filter((item, index, arr) => {
  let lowercaseName = item.name.toLowerCase();
  return arr.findIndex(obj => obj.name.toLowerCase() === lowercaseName) === index;
});

console.log(valid);

//2. Group Transactions by Category and Sum Amounts

//Problem:
//You are analyzing monthly expenses and need to group
//  all transactions by category and sum up the total
//  amount spent in each category.

let transactions = [
  { category: 'Food', amount: 120 },
  { category: 'Transport', amount: 50 },
  { category: 'Food', amount: 80 },
  { category: 'Shopping', amount: 300 },
  { category: 'Transport', amount: 70 },
];
const monthly=transactions.reduce((acc,curr)=>{
  if(acc[curr.category]){
    acc[curr.category]+= curr.amount;
  }else{
    acc[curr.category]=curr.amount;
  }return acc;
},{});
console.log(monthly);
