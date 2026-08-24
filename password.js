/*
==================================================
PASSWORD SECURITY FUNCTIONS
==================================================
*/


/*
Part 1 — Check Password Length
*/

let checkLength = function (password) {

    const passLength = password.length;

    if (passLength < 8) {
        return "too short";

    } else if (passLength >= 8 && passLength <= 15) {
        return "good";

    } else {
        return "long";
    }
};


/*
Part 2 — Count Numbers
*/

let countNumbers = function (password) {

    let count = 0;

    for (let character of password) {

        if (character >= "0" && character <= "9") {
            count++;
        }

    }

    return count;
};


/*
Part 3 — Count Uppercase Letters
*/

let countUppercase = function (password) {

    let count = 0;

    for (let character of password) {

        if (
            character.toUpperCase() === character &&
            character.toLowerCase() !== character
        ) {
            count++;
        }

    }

    return count;
};


/*
Part 4 — Count Special Characters
*/

let countSpecialCharacters = function (password) {

    let count = 0;

    for (let character of password) {

        if (/[^a-zA-Z0-9]/.test(character)) {
            count++;
        }

    }

    return count;
};


/*
Part 5 — Does Password Meet Length Requirement?
*/

let hasGoodLength = function (password) {

    let passwordLength = checkLength(password);

    return passwordLength === "good" ||
           passwordLength === "long";
};


/*
Part 6 — Does Password Contain a Number?
*/

let hasNumber = function (password) {

    return countNumbers(password) > 0;
};


/*
Part 7 — Does Password Contain Uppercase?
*/

let hasUppercase = function (password) {

    return countUppercase(password) > 0;
};


/*
Part 8 — Does Password Contain Special Character?
*/

let hasSpecialCharacter = function (password) {

    return countSpecialCharacters(password) > 0;
};


/*
Part 9 — Calculate Security Score
*/

let calculateScore = function (password) {

    let score = 0;

    if (hasGoodLength(password)) {
        score += 1;
    }

    if (hasNumber(password)) {
        score += 1;
    }

    if (hasUppercase(password)) {
        score += 1;
    }

    if (hasSpecialCharacter(password)) {
        score += 1;
    }

    if (checkLength(password) === "long") {
        score += 1;
    }

    if (hasRepeatedCharacters(password) && score > 0) {
        score--;
    }

    return score;
};


/*
Part 10 — Determine Password Strength
*/

let getPasswordStrength = function (password) {

    let score = calculateScore(password);

    switch (true) {

        case score === 0 || score === 1:
            return "Weak";

        case score === 2 || score === 3:
            return "Medium";

        case score === 4:
            return "Strong";

        case score === 5:
            return "Very Strong";
    }
};


/*
Part 12 — Hide Password
*/

let hidePassword = function (password) {

    let hiddenPassword = "";

    for (let char of password) {
        hiddenPassword += "*";
    }

    return hiddenPassword;
};


/*
Part 13 — Detect Repeated Characters
*/

let hasRepeatedCharacters = function (password) {

    let count = 1;

    for (let i = 1; i < password.length; i++) {

        if (password[i] === password[i - 1]) {

            count++;

            if (count === 3) {
                return true;
            }

        } else {
            count = 1;
        }
    }

    return false;
};

let analyzePassword = function (password) {
    console.log("PASSWORD SECURITY REPORT\n");
    console.log("------------------------");
  
    console.log(`
  Password: ${hidePassword(password)} \n
  Password length: ${password.length} \n
  Length rating: ${checkLength(password)} \n
  Numbers: ${countNumbers(password)} \n
  Uppercase letters: ${countUppercase(password)} \n
  Special characters: ${countSpecialCharacters(password)} \n
  Security score: ${calculateScore(password)} / 5 \n
  Strength: ${getPasswordStrength(password)}`);
  };
  

/*
==================================================
EXPORT FUNCTIONS
==================================================
*/

export {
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
};