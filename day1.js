//day1 
//1. Remove discontinued products problem:
let products=['Laptop','Phone','Tablet','Camera','Watch'];
products.splice(2,2);
console.log(products);


//2. Add new students in between problem
let students=['Ali','Sara','Zoya'];
students.splice(1,0,'Nina','Omar');
console.log(students);


//3.Extract top Performers
let scores=['Zainab', 'Ali', 'Farhan', 'Nida', 'Ayaan'];
const top=scores.splice(0,3);
console.log(top);


//4. Show last 2 Days Sales
let sales=[220,300,280,150,400,390,310];
const last=sales.slice(-2);
console.log(last);


//5. get all users who are active
let users=[{name:'Ahmed',active:true},
    {name:'Mira',active:false},
    {name:'John',active:true}
]
const ActiveResults= users.filter((user)=>user.active===true);
console.log(ActiveResults);


//6. Block short phone numbers
let numbers=['1234567890','12345','9876543210','678901234'];
const validNumbers=numbers.filter((number)=>number.length>=10);
console.log(validNumbers);


//7. convert price to with Tax
let prices=[100,200,300];
const tax=prices.map(price => price + (price*0.18));
console.log(tax);


//8. Append “.com” to Website Names
let sites = ['google','amazon','microsoft'];
const com = sites.map((site)=> site + '.com');
console.log(com);


//9.  Calculate Total Cart Price
let cart = [499, 1299, 299, 799];
const total = cart.reduce(function(acc,curr){
    return acc + curr;
},0);
console.log(total);


//10.count frequency of votes problem
let votes=['A','B','A','C','B','A'];
const nuumbersOf = votes.reduce(function(acc,curr){
    if(acc[curr]){
        acc[curr]===++acc[curr];
    }else{
        acc[curr]=1
    }return acc;
},{});
console.log(nuumbersOf);
