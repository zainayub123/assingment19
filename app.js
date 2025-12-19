// alert("Welcome to JavaScript!");

// var a = prompt("What is your name?");
// alert("Your name is: " + a);


// var b = prompt("What is your favorite color?");
// alert("Your favorite color is: " + b);


//                 //ch  2
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// alert("Full Name: " + firstName + " " + lastName);


// var city = prompt("Enter your city name:");
// alert("You live in " + city);


// var hobby = prompt("Enter your hobby:");
// alert("Your hobby is: " + hobby);
  
                //    ch 3

// 1. Sum of Two Numbers
var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var sum = num1 + num2;
alert("The sum is: " + sum);

// 2. Pass / Fail
var marks = Number(prompt("Enter your marks:"));
if (marks >= 50) {
    alert("Pass");
} else {
    alert("Fail");
}

// 3. Age Check
var age = Number(prompt("Enter your age:"));
if (age > 18) {
    alert("You are above 18");
} else {
    alert("You are not above 18");
}

            // ch 4


// Legal variable names
var firstName = "Zain";
var user_age = 20;
var $country = "Pakistan";

alert("Legal Variables Created!\n" +
      firstName + "\n" +
      user_age + "\n" +
      $country);



      var variables = ["firstName", "user_age", "$country"];

alert("All Variable Names:\n" +
      variables[0] + "\n" +
      variables[1] + "\n" +
      variables[2]);




    //   ch 15











    var fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes"];
                  alert("Fruits: " + fruits);













                  var numbers = [10, 20, 30, 40, 50];
                  alert("First number: " + numbers[0]);
                  alert("Last number: " + numbers[numbers.length - 1]);
        

                  var colors = ["Red", "Blue", "Green", "Yellow", "Black"];
                           alert("Colors: " + colors);
                  



                        //    ch 17

                        // 1. Insert at index 1
var arr1 = ["A", "B", "C"];
arr1.splice(1, 0, "X");
alert("After inserting: " + arr1);

// 2. Remove at index 2
var arr2 = ["Red", "Blue", "Green", "Yellow"];
arr2.splice(2, 1);
alert("After removing: " + arr2);

// 3. Slice
var arr3 = ["Apple", "Mango", "Banana", "Orange"];
var part = arr3.slice(1, 3);
alert("Slice result: " + part);
  
        

                    // ch 18


                    // 1. Loop 1 to 5
for (var i = 1; i <= 5; i++) {
    alert(i);
}

// 2. Loop through array
var fruits = ["Apple", "Mango", "Banana"];
for (var i = 0; i < fruits.length; i++) {
    alert(fruits[i]);
}

// 3. Odd numbers 1 to 10
for (var i = 1; i <= 10; i++) {
    if (i % 2 !== 0) {
        alert(i);
    }
}
      
                            