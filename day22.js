//🇮🇳 Problem: Find the Indian Flag in the Parade



function shortestIndianFlagSegment(colors) {

    let minLength = Infinity;
    let left = 0;
    let orangeCount = 0, whiteCount = 0, greenCount = 0;

    for (let right = 0; right < colors.length; right++) {

        if (colors[right] === "orange") orangeCount++;
        if (colors[right] === "white") whiteCount++;
        if (colors[right] === "green") greenCount++;

    
        while (orangeCount >= 1 && whiteCount >= 1 && greenCount >= 1) {
            minLength = Math.min(minLength, right - left + 1);

            if (colors[left] === "orange") orangeCount--;
            if (colors[left] === "white") whiteCount--;
            if (colors[left] === "green") greenCount--;

            left++;
        }
    }

    return minLength === Infinity ? -1 : minLength;
}


 console.log(shortestIndianFlagSegment(["blue", "orange", "white", "green","blue", "orange"]));