//Choose just 2 functions from these 4 and test the class in task2.js


//problem 1
/**
 * Capitalize every word's first character.
 * @return {string} the string after capitalizing every word's first character.
 * @param {string} text the string to capitalize every word's first character in.
 * @example capitalizeTextFirstChar("i'm ahmed ali") ===> "I'm Ahmed Ali"
 * @example capitalizeTextFirstChar(12) ===> throw an error
 */

const capitalizeTextFirstChar = (text) => text.split(' ').map(word => word[0].toUpperCase() + word.slice(1)).join(' ');


// test cases:
/* 
    1-test that the function takes a string it will return type to be a string
    2-test that the function takes a string and return it after capitalize it
    3-test that function handles mixed case words ('hElLo wOrLd' ==> 'HElLo WOrLd')
*/
// //////////////////////////////////////////////////////////////////////////////////////////////


//problem 2:

/**
* Reversing string characters' order
* @returns {String} The string after reversing.
* @param {string} input The string to reverse.
* @example stringReverse("Ali") => "ilA"
**/
function stringReverse (input){
    return input.toString().split("").reverse().join("");
}