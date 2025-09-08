//Problem:
//"Longest Subarray with Sum ≤ K"
//Given an integer array nums and an integer k, return the length of the longest subarray whose sum is less than or equal to k.

nums = [4, 2, 1, 7, 8, 1, 2, 8, 1];
k = 8;

function lengthoflongestsubarray(arr,k){
    let start = 0;
    let sum = 0;
    let maxlength = 0;
    for(let i=0; i<arr.length; i++){
        sum +=arr[i]
        while(sum>k){
            sum = sum -arr[start];
            start++;
        }
        let currentlength = i - start+1;
        if(currentlength>maxlength){
            maxlength = currentlength;
        }
    }
    return maxlength
}
console.log(lengthoflongestsubarray([4, 2, 1, 7, 8, 1, 2, 8, 1],8))

