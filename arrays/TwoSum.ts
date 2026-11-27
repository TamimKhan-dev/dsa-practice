// Brute force solution. 
// Time Complexity: O(n^2)
const twoSum = function(nums: number[], target: number): number[] {
    let result: number[] = [];
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) return result=[i, j];
        };
    };

    return result;
};

// Hashmap solution
// Time Complexity: O(n)
const twoSum2 = function(nums: number[], target: number): number[] {
    const hashmap: Record<number, number> = {};

    for (let i = 0; i < nums.length; i++) {
        const currVal = target - nums[i];
        if (currVal in hashmap) {
            return [i, hashmap[currVal]]
        }
        hashmap[nums[i]] = i
    };
    return [];
};