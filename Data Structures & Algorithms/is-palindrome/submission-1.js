class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
      isAlphaNumeric (c){
         return /[a-zA-Z0-9]/.test(c);
        }
    isPalindrome(s) {
      let start = 0;
      let end = s.length - 1;
      while(start < end){
        if(!this.isAlphaNumeric(s[start])){
            start++; continue;
        }
        if(!this.isAlphaNumeric(s[end])){
            end--; continue;
        }
        if(s[start].toLowerCase() !== s[end].toLowerCase()){
            return false;
        }
        start++; end--;
      }
      return true;
    }
}
