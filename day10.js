//Problem Statement:
//You're building a calendar integration tool.
//  Two people share their schedules in the form 
// of sorted busy time intervals (start and end times).
//  You need to merge both their busy slots into a 
// single calendar and combine any overlapping or touching intervals.

function mergingTime(arr1, arr2) {
    let merged = [...arr1, ...arr2];
    merged.sort((a, b) => a[0] - b[0]);
    let mergedResult = [];
    let lastMerged = merged[0];
    merged.forEach(current => {
        if (current[0] <= lastMerged[1]) {
            lastMerged[1] = Math.max(lastMerged[1], current[1]);
        } else {
            mergedResult.push(lastMerged);
            lastMerged = current;
        }
    });
    mergedResult.push(lastMerged);

    return mergedResult;
}
console.log(mergingTime([[9, 11], [13, 15], [18, 20]],[[10, 12], [14, 16], [17, 18]]));