class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
       let obj = {};
       for(let i = 0; i < nums.length; i++){
        let difference = target - nums[i];
        if(obj[difference] !== undefined){
          return [obj[difference], i]
        }
       obj[nums[i]] = i;
       }
    }
}
