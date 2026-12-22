class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
       let objS = new Map();
       let objT = new Map();
       if(s.length !== t.length) return false;
       for(let char of s){
         objS.set((char), (objS.get(char) || 0) + 1);
       }
       for(let char of t){
         objT.set((char), (objT.get(char) || 0) + 1);
       }
       
       for(let [key, value] of objS){
        if(objS.get(key) !== objT.get(key)){
            return false; 
        }
       }
       return true;
    }
}
