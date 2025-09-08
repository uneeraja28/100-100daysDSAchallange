function productivity(arr, k) {
    let maxLength = 0;
    for (let i = 0; i < arr.length; i++) {
        let zeroCount = 0;
        for (let j = i; j < arr.length; j++) {
            if (arr[j] === 0) {
                zeroCount++;
            }
            if (zeroCount <= k) {
                maxLength = Math.max(maxLength, j - i + 1);
            } else {
                break; 
            }
        }
    }
    return maxLength;
}
console.log(productivity([1, 0, 1, 1, 0, 0, 1, 1, 1, 0], 2));