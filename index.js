// 1. Rotate String Comparison
// Problem:
// Write a function that checks whether one string is a rotation of another.
// Rotation means you can shift characters from the start to the end.
// Input:
// str1 = "waterbottle"
// str2 = "erbottlewat"
// Output:
// True


function isRotate(str1, str2) {
    if(str1.length != str2.length){ 
        isRotate = false;
    }
    let checkRotate = str1 + str1;
    return checkRotate.includes(str2);
}

console.log(isRotate("waterbottle", "erbottlewat"));








// 2. Longest Consecutive Subsequence (Unsorted Array)
// Problem:
// Given an unsorted array of integers, find the length of the longest sequence of consecutive
// numbers.
// Note: The consecutive numbers can be in any order in the array.
// Your solution must run in O(n) time.
// Example 1:
// Input: [100, 4, 200, 1, 3, 2]
// Output: 4
// Explanation: The longest consecutive sequence is [1, 2, 3, 4].

function longConsecutive(nums) {
    const numSet = new Set(nums);
    let longStr = 0;

    for (const num of numSet) {
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentStr = 1;

            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentStr++;
            }

            longestStreak = Math.max(longStr, currentStr);
        }
    }

    return longestStreak;
}
console.log(longConsecutive([100, 4, 200, 1, 3, 2]));
console.log(longConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 1]));