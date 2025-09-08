//Problem Statement:
//You're analyzing user browsing behavior. You are given a list of webpages (as strings), visited in order, and a window size k. You need to determine if any window of k consecutive pages contains all unique pages (no repeats).
// Input:

function windowpages(arr, k) {
    let set = new Set(); 
    let left = 0;
    for (let i = 0; i < arr.length; i++) {
        while (set.has(arr[i])) {
            set.delete(arr[left]);
            left++;
        }
        set.add(arr[i]);
        if (i - left + 1 === k) {
            return true;
        }
    }
    return false;
}
console.log(windowpages(["home", "about", "products", "home", "cart", "checkout"], 3));
