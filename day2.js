//1. Generate Invoice Report 
let items = [
  { name: "Pen", qty: 3, price: 10 },
  { name: "Notebook", qty: 2, price: 50 },
  { name: "Bag", qty: 1, price: 400 }
];
let Invoice = items.map(items =>({
    name:items.name,
    total: items.qty * items.price
}))
console.log(Invoice);


//2. Detect Duplicate Entries
let users = ['Ali', 'Sara', 'Zoya', 'Ali', 'Zara', 'Sara'];
const repeat=users.filter((name,index,arr)=>{
    return arr.indexOf(name)!=arr.lastIndexOf(name)&& arr.indexOf(name)===index;
})
console.log(repeat);


//3. Find Most Sold Product
let orders = [
  { product: 'Pen', qty: 10 },
  { product: 'Notebook', qty: 5 },
  { product: 'Pen', qty: 15 },
  { product: 'Bag', qty: 1 },
  { product: 'Notebook', qty: 10 }
];
let products = orders.reduce((acc,order)=>{
    if(!acc[order.product]){
        acc[order.product]=0;
    }
    acc[order.product]+=order.qty;
    return acc;
},{})
let arr=Object.entries(products);
let maxproduct=arr.reduce((acc,curr)=>{
    if(curr[1]>acc[1]){
        return curr;
    }
    return acc;
    },arr[0]);
    console.log(maxproduct[0]);
