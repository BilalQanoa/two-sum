function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
}

var nums1 = [2, 7, 11, 15];
var target1 = 9;
console.log(twoSum(nums1, target1));

var nums2 = [3, 2, 4];
var target2 = 6;
console.log(twoSum(nums2, target2));

var nums3 = [3, 3];
var target3 = 6;
console.log(twoSum(nums3, target3));
