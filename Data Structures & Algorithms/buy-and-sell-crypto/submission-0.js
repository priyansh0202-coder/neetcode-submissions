class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let maxProfit = 0;
        let bestBuy = prices[0];
        for(let i = 1; i < prices.length; i++){
            if(prices[i] > bestBuy){
                maxProfit = Math.max(maxProfit, prices[i] - bestBuy)
            }
            bestBuy = Math.min(bestBuy, prices[i])
        }
        return maxProfit;
    }
}
