// Time Complexity: O(n^2)
const _3sum = function (nums: number[]) {
    if (nums.length === 0) return [];
    nums.sort((a, b) => a - b);
    const result: number[][] = [];

    for (let i=0; i < nums.length - 2; i++) {
        let left = i + 1;
        let right = nums.length - 1;
        if (i > 0 && nums[i] === nums[i - 1]) {
          continue;
       }      

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (sum < 0) {
                left++
            } else if (sum > 0) {
                right--;
            } else {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;

                while (left < right && nums[left] === nums[left - 1]) {
                     left++;
                }

                while (left < right && nums[right] === nums[right + 1]) {
                       right--;
                }
            };
        };
    };

    return result;
};

console.log(_3sum([-2, 0, 0, 2, 2]));