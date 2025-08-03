// Problem:
//You're given a sorted array of integers and a target sum.
//Find how many unique pairs exist such that the sum of the pair equals the target.

function countPairsWithSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  let count = 0;
  while (left < right) {
    let sum=arr[left] +arr[right];
    if (sum===target) {
      count++;
      left++;
      right--;
    } else if (sum<target) {
      left++;
    } else {
      right--;
    }
  }
  return count;
}
let arr = [1, 2, 3, 4, 5, 6, 7];
let target = 8;
console.log(countPairsWithSum(arr, target));


//Q2. Move Zeroes to End
// Problem:
//You're given an array. Move all 0s to the end while maintaining the order of non-zero elements.
//Do it in-place, using two pointers.
function array(arr){
let left=0;
for(let i=0;i<arr.length;i++){
    if(arr[i]!==0){
      [arr[left],arr[i]]=[arr[i],arr[left]];
      left++;
    }
}
return arr;
}
console.log(array([0,1,0,3,12]));