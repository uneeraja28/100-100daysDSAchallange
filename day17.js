//Problem:
//"Longest Subarray with Sum ≤ K"
//Given an integer array nums and an integer k, return the length of the longest subarray whose sum is less than or equal to k.

nums = [2, 1, 5, 1, 3, 2];
k = 8;
function subarray(nums,k){
    let maxLen = 0;
    let n=nums.length;
    for(let i=0;i<n;i++){
        let sum=0;
        for(let j=i;j<n;j++){
            sum += nums[j];
            if(sum <= k){
                let length = j-i+1;
                maxLen = Math.max(maxLen,length);
            }
        }
    }
    return maxLen;
}
console.log(subarray([2, 1, 5, 1, 3, 2],8));