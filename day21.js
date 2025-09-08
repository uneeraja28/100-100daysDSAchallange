//Problem Statement:
//You’re building a productivity tracker. The user has a record of their daily productivity over the past few weeks. Each day is marked as:

 days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
 k = 2;

function productivity(arr, k) {
    let left = 0;
    let zeros = 0;
    let maxlen = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 0) {
            zeros++;
        }

        while (zeros > k) {
            if (arr[left] === 0) {
                zeros--;
            }
            left++;
        }

        maxlen = Math.max(maxlen, i - left + 1);
    }
    return maxlen;
}

console.log(productivity(days, k));