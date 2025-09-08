//Challenge: Count Occurrences of Anagrams
//Given a string txt and a pattern string pat, your task is to count how many times an anagram of pat appears in txt as a substring.

Input: txt = "forxxorfxdofr";
pat = "for"

function countagrams(txt,pat){
   let count = 0;
  let patlength=pat.length;
  let sortedpat=pat.split("").sort().join("");
  for(let i=0;i<=txt.length-patlength;i++){
    let substring=txt.substring(i,i+patlength).split("").sort().join("");
    if(substring===sortedpat){
        count++;
    }
  }
  return count;
}
console.log(countagrams("forxxorfxdofr","for"));