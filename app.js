// ! Exercise 1:
// a. Use the `map()` method to iterate over the provided `nums` array
//
// b. Use the callback function of the `map()` method you wrote to
//    create a new array where each value is multiplied by 2.
//    Name the new array `numsTimesTwo`.
//
// c. Console log the new array.
//
// Starting code (don't modify this):

const nums = [13, 87, 2, 89, 12, 4, 90, 63];

// Your code here:
const numsTimesTwo = nums.map(num => num * 2);
console.log(numsTimesTwo); // expected output: [26, 174, 4, 178, 24, 8, 180, 126]



// ! Exercise 2:
// a. Given the provided `pizzaToppings` array, use destructuring to extract 
//    the first and second values and place them into variables. Name the 
//    variable that corresponds to the first value `firstIngredient`. Name the 
//    variable that corresponds to the second value `secondIngredient`.
//
// b. Console log the `firstIngredient` and `secondIngredient` variables.
//
// Starting code (don't modify this):

const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];

// Your code here:
const [firstIngredient, secondIngredient] = pizzaToppings;
console.log(firstIngredient); // expected output: 'Pineapple'
console.log(secondIngredient); // expected output: 'Olives'



// ! Exercise 3:
// a. Given the provided `car` object, use destructuring to create two
//    variables: `make` and `model` that will hold the respective values.
//
// b. Console log the `make` and `model` variables.
//
// Starting code (don't modify this):

const car = {
  make: 'Audi',
  model: 'Q5',
};

// Your code here:
const { make, model } = car;
console.log(make); // expected output: 'Audi'
console.log(model); // expected output: 'Q5'



// ! Exercise 4: 
// a. Duplicate the provided `morePizzaToppings` array using the spread 
//    operator and assign it to a variable named `uncontroversialPizzaToppings`.
// 
// b. Console log the `uncontroversialPizzaToppings` variable.
//
// Starting code (don't modify this):

const morePizzaToppings = ['Cheese', 'Sauce'];

// Your code here:
const uncontroversialPizzaToppings = [...morePizzaToppings];
console.log(uncontroversialPizzaToppings); // expected output: ['Cheese', 'Sauce']



// ! Exercise 5:
// a. Duplicate the provided `anotherCar` object and spread its values into a 
//    new variable named `myCar`.
//
// b. Change the `make` and `model` properties of the `myCar` object to new 
//    values.
//
// c. Console log both objects and observe the results.
//
// Starting code (don't modify this):

const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};

// Your code here:
const myCar = { ...anotherCar };
myCar.make = 'Ford',
myCar.model = 'Focus';

console.log(anotherCar); // expected output: { make: 'Toyota', model: 'RAV4' }
console.log(myCar); // expected output: { make: 'Ford', model: 'Focus' }



// ! Exercise 6:
// a. Define a variable named `propertyName` and assign a string (like 
//    'username', 'age', or 'email') to it.
// 
// b. Create an object named `userProfile`. 
// 
// c. Use `propertyName` as a dynamic key in `userProfile`. Assign it a 
//    relevant value.
//
// d. Console log the `userProfile` object to see the result.
//
// Your code here:

const propertyName = 'username';
const userProfile = {
    [propertyName]: 'john_doe'
};
console.log(userProfile); // expected output: { username: 'john_doe' }


// ! Excercise 7:
// Done through practice in the files: 'exportingFile.js' and 'importingFile.js'.



// ! Exercise 8:
// a. Create a function with two parameters, `noun` and `adjective`.
// 
// b. Give `noun` a default value of "cat" and `adjective` a default value of 
//    "orange".
//
// c. The function should log a sentence 'The cat is orange.' by default, but 
//    should substitute the appropriate parameters when it is supplied with 
//    arguments.
//
// Your code here:

function describeNoun(noun = 'cat', adjective = 'orange') {
    console.log(`The ${noun} is ${adjective}.`);
}

describeNoun();  // expected output: 'The cat is orange.'
describeNoun('dog', 'brown'); // for testing purposes (using non-default values).
// expected output of line above: 'The dog is brown.'



// ! Exercise 9:
// a. Convert the following `if...else` statement into a ternary:
//
//    if (pizza === 'tasty') {
//      console.log('yum');
//    } else {
//      console.log('yuck');
//    }
//
// Starting code (don't modify this):

const pizza = 'tasty';

// Your code here:
let flavor = pizza === 'tasty' ? 'yum' : 'yuck';
console.log(flavor); // expected output: 'yum'



// ! Exercise 10:
// ! 10.1: Set language
// a. Construct a single line of code that assigns a default value using the 
//    logical OR operator. This line should match the logic of the following 
//    statement:
//
//    "lang is equal to localLangConfig or the default value of English."
//
// b. Create a variable called `lang`.
//
// c. Assign `lang` the value of localLangConfig or 'en' as a default if 
//    `localLangConfig is falsy.
//
// d. Log the value of `lang` to the console.

// Simulated language configuration (change this variable to test)
const localLangConfig = null; // Change to 'es', 'fr', etc., or leave it `null`.

// Your code here (localLangConfig is provided to get you started):
const lang = localLangConfig || 'en';
console.log(lang); // expected output: 'en' 
// unless we change localLangConfig to a truth value ('fr', 'es' for example, then it will be THAT value not 'en')



// ! 10.2: Set website theme
// Intro: In this exercise, you'll construct a single line of code that assigns 
//        a default value to a variable named `theme` using the logical OR 
//        operator. This line should match the logic of the following statement:
//
//        "theme is equal to savedUserTheme or the default value of light."
//
// a. Create a variable called `theme`.
//
// b. Assign `theme` the value of `savedUserTheme` or 'light' as a default.
//
// c. Log the value of `theme` to the console.
//

// Simulated user theme preference (change this variable to test)
const savedUserTheme = null; // Change to 'dark', etc., or leave it `null`.

// Your code here (`savedUserTheme` is provided to get you started):
const theme = savedUserTheme || 'light';
console.log(theme); // expected output: 'light' 
// unless we change savedUserTheme to a truth value ('dark' for example, then it will be THAT value not 'light').



// ! Exercise 11:
// a. Use optional chaining in a console.log so that a console log of
//    `adventurer.cat.age` returns `undefined` instead of an error.
//
// Starting code (don't modify this):

const adventurer = {
  name: 'Alice',
};

// Your code here:

let cat = adventurer.cat?.age;
console.log(cat); // expected output: undefined

