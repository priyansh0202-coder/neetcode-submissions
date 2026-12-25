class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
         let obj = {};

    // Count frequency
    for (let i = 0; i < nums.length; i++) {
        obj[nums[i]] = (obj[nums[i]] || 0) + 1;
    }

    // Create buckets
    let n = nums.length;
    let buckets = Array.from({ length: n + 1 }, () => []);

    // Put elements into frequency buckets
    for (let key in obj) {
        let frequency = obj[key];
        buckets[frequency].push(Number(key));
    }

    // Extract top K elements
    let result = [];

    for (let i = buckets.length - 1; i >= 0; i--) {
        for (let num of buckets[i]) {
            result.push(num);

            if (result.length === k) {
                return result;
            }
        }
    }

    return result;

}
}