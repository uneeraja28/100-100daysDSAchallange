//You are working on a website analytics dashboard. 
// You receive hourly visitor counts for a website
//  as an array visitors[], where each element represents 
// the number of users visiting the site in that hour.

function minvisitors(arr,k){
   let  minsum=Infinity;
    for(let i=0;i<=arr.length-k;i++){
       let currentsum=0;
        for(let j=i;j<i+k;j++){
            currentsum+=arr[j]
        }
        minsum=Math.min(minsum,currentsum)
    }
    return minsum;
}
console.log(minvisitors([120, 80, 100, 90, 150, 110, 70],3))