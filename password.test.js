import {
    checkLength,
    countNumbers,
    countUppercase,
    countSpecialCharacters,
    hasGoodLength,
    hasNumber,
    hasUppercase,
    hasSpecialCharacter,
    calculateScore,
    getPasswordStrength,
    hidePassword,
    hasRepeatedCharacters,
    analyzePassword
} from "./password.js";

/*
==================================================
PASSWORD TESTS
==================================================
*/


/*
Part 1 — checkLength()
*/

console.log("\n--- PART 1 ---");

console.log(checkLength("hello"));
// Expected: too short

console.log(checkLength("javascript"));
// Expected: good

console.log(checkLength("thisIsAVeryLongPassword"));
// Expected: long


/*
Part 2 — countNumbers()
*/

console.log("\n--- PART 2 ---");

console.log(countNumbers("hello123"));
// Expected: 3

console.log(countNumbers("hello"));
// Expected: 0

console.log(countNumbers("abc12345"));
// Expected: 5


/*
Part 3 — countUppercase()
*/

console.log("\n--- PART 3 ---");

console.log(countUppercase("HelloWorld"));
// Expected: 2

console.log(countUppercase("HELLO"));
// Expected: 5

console.log(countUppercase("hello"));
// Expected: 0


/*
Part 4 — countSpecialCharacters()
*/

console.log("\n--- PART 4 ---");

console.log(countSpecialCharacters("Hello!!"));
// Expected: 2

console.log(countSpecialCharacters("test123"));
// Expected: 0

console.log(countSpecialCharacters("Hi!@#$"));
// Expected: 4


/*
Part 5 — hasGoodLength()
*/

console.log("\n--- PART 5 ---");

console.log(hasGoodLength("hello"));
// Expected: false

console.log(hasGoodLength("javascript"));
// Expected: true

console.log(hasGoodLength("thisIsAVeryLongPassword"));
// Expected: true


/*
Part 6 — hasNumber()
*/

console.log("\n--- PART 6 ---");

console.log(hasNumber("hello123"));
// Expected: true

console.log(hasNumber("hello"));
// Expected: false


/*
Part 7 — hasUppercase()
*/

console.log("\n--- PART 7 ---");

console.log(hasUppercase("Hello"));
// Expected: true

console.log(hasUppercase("hello"));
// Expected: false


/*
Part 8 — hasSpecialCharacter()
*/

console.log("\n--- PART 8 ---");

console.log(hasSpecialCharacter("hello!"));
// Expected: true

console.log(hasSpecialCharacter("hello123"));
// Expected: false


/*
Part 9 — calculateScore()
*/

console.log("\n--- PART 9 ---");

console.log(calculateScore("hello"));
// Expected: 0

console.log(calculateScore("hello123"));
// Expected: 2

console.log(calculateScore("Hello123"));
// Expected: 3

console.log(calculateScore("Hello123!"));
// Expected: 4


/*
Part 10 — getPasswordStrength()
*/

console.log("\n--- PART 10 ---");

console.log(getPasswordStrength("hello"));
// Expected: Weak

console.log(getPasswordStrength("hello123"));
// Expected: Medium

console.log(getPasswordStrength("Hello123!"));
// Expected: Strong


/*
Part 11 — analyzePassword()
*/

console.log("\n--- PART 11 ---");

analyzePassword("JavaScript123!");
// Expected: length 14 (good), numbers 3, uppercase 2, special 1
// Score: 4 / 5  Strength: Strong

analyzePassword("hello");
// Expected: length 5 (too short), numbers 0, uppercase 0, special 0
// Score: 0 / 5  Strength: Weak

analyzePassword("password");
// Expected: length 8 (good), numbers 0, uppercase 0, special 0
// Score: 1 / 5  Strength: Weak

analyzePassword("hello123");
// Expected: length 8 (good), numbers 3, uppercase 0, special 0
// Score: 2 / 5  Strength: Medium

analyzePassword("Hello123");
// Expected: length 8 (good), numbers 3, uppercase 1, special 0
// Score: 3 / 5  Strength: Medium

analyzePassword("Hello123!");
// Expected: length 9 (good), numbers 3, uppercase 1, special 1
// Score: 4 / 5  Strength: Strong

analyzePassword("ThisIsAVeryLongPassword123!");
// Expected: length 27 (long), numbers 3, uppercase 6, special 1
// Score: 5 / 5  Strength: Very Strong

analyzePassword("Helloooo123!");
// Expected: length 12 (good), numbers 3, uppercase 1, special 1
// Repeated characters (oooo) subtract 1 point
// Score: 3 / 5  Strength: Medium

analyzePassword("aaa");
// Expected: length 3 (too short), numbers 0, uppercase 0, special 0
// Repeated characters, but score is already 0 so it stays 0
// Score: 0 / 5  Strength: Weak

analyzePassword("Hi1!");
// Expected: length 4 (too short), numbers 1, uppercase 1, special 1
// Score: 3 / 5  Strength: Medium

/*
Part 12 — hidePassword()
*/

console.log("\n--- PART 12 ---");

console.log(hidePassword("hello"));
// Expected: *****

console.log(hidePassword("Hello123!"));
// Expected: *********


/*
Part 13 — hasRepeatedCharacters()
*/

console.log("\n--- PART 13 ---");

console.log(hasRepeatedCharacters("hello"));
// Expected: false

console.log(hasRepeatedCharacters("hellooo"));
// Expected: true

console.log(hasRepeatedCharacters("aaa"));
// Expected: true

console.log(hasRepeatedCharacters("abcdef"));
// Expected: false