// Sliding Window Begins
//Problem Statement:
//You are analyzing website traffic logs. The array visits contains the number of users 
// who visited the site on each day. You are asked to find the maximum number of visitors
//  in any k consecutive days.

function trafficlogs(arr,k){
    let maxsum=0;
        for(let i=0;i<=arr.length-k;i++){
          let currentsum=0;
      for(let j=i; j<i+k; j++){
            currentsum+=arr[j];
    }
        maxsum=Math.max(maxsum,currentsum);
  }
      return maxsum;
}
console.log(trafficlogs([10, 20, 30, 40, 50, 60, 70],3));