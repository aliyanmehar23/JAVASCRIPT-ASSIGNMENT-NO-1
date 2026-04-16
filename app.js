
      



            //  First Chapter







// Task 1: Greet website visitor
alert("Welcome to our website!");

// Task 2: Display message on web page
alert("This is a message for your web page");

// Task 3: Message with line break
alert("Hello...\n\nWelcome to JS Land...");

// Task 4: Messages in sequence
alert("Message 1: Hello User");
alert("Message 2: This is a sequence");
alert("Message 3: Thanks for visiting");

// Task 5: Generate message through browser's developer console
console.log("This message is for the developer console - Task 5");
alert("Check console for Task 5 message");

// Task 6: Alert in existing HTML & CSS project
alert("Alerts are working in this project - Task 6");

// Task 7: Placement ka demo
alert("Check where this script tag is placed in HTML");






//                     2nd Chapter



// // Task 1: Declare a variable called username
// var username;

// // Task 2: Declare a variable called myName & assign your name
// var myName = "Muhammad Ali";

// // Task 3: Message variable aur usko alert me show karna
// var message;
// message = "Hello World";
// alert(message);

// // Task 4: Student bio data store karna aur alerts me show karna
// var studentName = "John Doe";
// var studentAge = "15 years old";
// var studentCourse = "Certified Web Development";
// alert(studentName);
// alert(studentAge);
// alert(studentCourse);

// // Task 5: Pizza word ko is tarah alert me show karna
// // Pizza
// // Pizz
// // Piz
// // Pi
// // P
// var pizza = "Pizza\nPizz\nPiz\nPi\nP";
// alert(pizza);

// // Task 6: Email address declare karke show karna
// var email = "example@example.com";
// alert("My email address is " + email);

// // Task 7: Book variable
// var book = "A smarter way to learn JavaScript";
// alert("I am trying to learn from the book " + book);

// // Task 8: Browser me JS ke zariye ye likhna
// document.write("Yah! I can write HTML content through JavaScript");

// // Task 9: Ye string ko alert me show karna
// var design = "▬▬▬ஜ۩۞۩ஜ▬▬▬";
// alert(design);











                //   3rd Chapter






// // Task 1: Declare a variable called age & assign your age
// var age = 20;
// alert("I am " + age + " years old");

// // Task 2: Declare & initialize a variable to track visits
// var visitCount = 14;
// alert("You have visited this site " + visitCount + " times");

// // Task 3: Declare birthYear and show message
// var birthYear = 2004;
// document.write("My birth year is " + birthYear + "<br>");
// document.write("Data type of my declared variable is " + typeof birthYear + "<br><br>");

// // Task 4: Visitor info - store name, product, quantity and show receipt
// var visitorName = "John Doe";
// var productTitle = "T-shirt";
// var quantity = 5;
// document.write("<b>" + visitorName + "</b> ordered <b>" + quantity + " " + productTitle + "</b>(s) on XYZ Clothing store<br><br>");

// // Task 5: Math expressions
// var num1 = 10;
// var num2 = 5;

// // Addition
// var sum = num1 + num2;
// document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>");

// // Subtraction  
// var sub = num1 - num2;
// document.write("Subtraction of " + num1 + " and " + num2 + " is " + sub + "<br>");

// // Multiplication
// var mul = num1 * num2;
// document.write("Multiplication of " + num1 + " and " + num2 + " is " + mul + "<br>");

// // Division
// var div = num1 / num2;
// document.write("Division of " + num1 + " and " + num2 + " is " + div + "<br>");

// // Modulus
// var mod = num1 % num2;
// document.write("Modulus of " + num1 + " and " + num2 + " is " + mod + "<br><br>");

// // Task 6: Variable manipulations
// var myVar;
// document.write("Value after variable declaration is: " + myVar + "<br>");
// myVar = 5;
// document.write("Initial value: " + myVar + "<br>");
// myVar++;
// document.write("Value after increment is: " + myVar + "<br>");
// myVar = myVar + 7;
// document.write("Value after addition is: " + myVar + "<br>");
// myVar--;
// document.write("Value after decrement is: " + myVar + "<br>");
// var remainder = myVar % 3;
// document.write("The remainder is: " + remainder + "<br><br>");

// // Task 7: Movie ticket cost
// var ticketPrice = 600;
// var ticketQty = 5;
// var totalCost = ticketPrice * ticketQty;
// document.write("Total cost to buy " + ticketQty + " tickets to a movie is " + totalCost + "PKR<br><br>");

// // Task 8: Table of any number
// var tableNum = 4;
// document.write("Table of " + tableNum + "<br>");
// for(var i = 1; i <= 10; i++) {
//     document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
// }












//                4 Chapter



// document.addEventListener("DOMContentLoaded", function() {
//     // Task 1: Declare 3 variables in one statement
//     var studentName = "Ali Ahmed", age = 21, course = "JavaScript";

//     // Task 2: 5 legal variable names
//     var $user = "Ahmed";
//     var _count = 10;
//     var firstName = "Sara";
//     var my_var1 = "Hello";
//     var total2 = 500;

//     // Task 2: 5 illegal variable names - commented warna error aayega
//     // var 1user = "Ali";      // number se start nahi ho sakta
//     // var my-name = "Ali";    // hyphen allowed nahi hai
//     // var var = "Ali";        // keyword use nahi kar sakte
//     // var my name = "Ali";    // space allowed nahi hai
//     // var @email = "Ali";     // @ symbol allowed nahi hai

//     // Task 3: Display rules in browser
//     document.getElementById("rules").innerHTML = `
//         <h2>a) Rules for naming JS variables</h2>
        
//         <p><b>b)</b> Variable names can only contain <b>letters, numbers, $ and _</b>. <br>
//         For example: <code>$my_1stVariable</code></p>
        
//         <p><b>c)</b> Variables must begin with a <b>letter, $ or _</b>. <br>
//         For example: <code>$name, _name</code> or <code>name</code></p>
        
//         <p><b>d)</b> Variable names are case <b>sensitive</b></p>
        
//         <p><b>e)</b> Variable names should not be JS <b>keywords</b></p>
//     `;

//     // Console me verify karne ke liye
//     console.log("Task 1 - 3 variables:", studentName, age, course);
//     console.log("Task 2 - Legal variables:", $user, _count, firstName, my_var1, total2);
// });















// //           5 Chapter




// document.addEventListener("DOMContentLoaded", function() {
//     var output = document.getElementById("output");

//     // 1. Variable Manipulation
//     output.innerHTML += "<h2>1. Variable Manipulation</h2>";
//     var a = 5;
//     output.innerHTML += "Initial value: " + a + "<br>";
//     ++a;
//     output.innerHTML += "Value after ++a is: " + a + "<br>";
//     a++;
//     output.innerHTML += "Value after a++ is: " + a + "<br>";
//     a = a + 7;
//     output.innerHTML += "Value after addition of 7 is: " + a + "<br>";
//     --a;
//     output.innerHTML += "Value after --a is: " + a + "<br>";
//     a--;
//     output.innerHTML += "Value after a-- is: " + a + "<br>";
//     var remainder = a % 3;
//     output.innerHTML += "The remainder after dividing by 3 is: " + remainder;

//     // 2. Movie Ticket Cost
//     output.innerHTML += "<h2>2. Movie Ticket Cost</h2>";
//     var ticketPrice = 600;
//     var buyingTickets = 5;
//     var totalTicketCost = ticketPrice * buyingTickets;
//     output.innerHTML += "Total cost to buy " + buyingTickets + " tickets to a movie is " + totalTicketCost + "PKR";

//     // 3. Multiplication Table of 4
//     output.innerHTML += "<h2>3. Multiplication Table of 4</h2>";
//     var tableNum = 4;
//     for(var i = 1; i <= 10; i++) {
//         output.innerHTML += tableNum + " x " + i + " = " + (tableNum * i) + "<br>";
//     }

//     // 4. Shopping Cart
//     output.innerHTML += "<h2>4. Shopping Cart</h2>";
//     var priceItem1 = 650;
//     var priceItem2 = 100;
//     var qtyItem1 = 3;
//     var qtyItem2 = 7;
//     var shippingCharges = 100;
//     var totalCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shippingCharges;
    
//     output.innerHTML += "Price of item 1 is " + priceItem1 + "<br>";
//     output.innerHTML += "Quantity of item 1 is " + qtyItem1 + "<br>";
//     output.innerHTML += "Price of item 2 is " + priceItem2 + "<br>";
//     output.innerHTML += "Quantity of item 2 is " + qtyItem2 + "<br>";
//     output.innerHTML += "Shipping Charges " + shippingCharges + "<br><br>";
//     output.innerHTML += "<b>Total cost of your order is " + totalCost + " PKR</b>";

//     // 5. Marksheet
//     output.innerHTML += "<h2>5. Marksheet</h2>";
//     var totalMarks = 980;
//     var marksObtained = 804;
//     var percentage = (marksObtained / totalMarks) * 100;
//     output.innerHTML += "Total marks: " + totalMarks + "<br>";
//     output.innerHTML += "Marks obtained: " + marksObtained + "<br>";
//     output.innerHTML += "Percentage: " + percentage.toFixed(2) + "%";

//     // 6. Age Calculator
//     output.innerHTML += "<h2>6. Age Calculator</h2>";
//     var currentYear = new Date().getFullYear(); // 2026
//     var birthYear = 1992;
//     var age1 = currentYear - birthYear;
//     var age2 = age1 - 1;
//     output.innerHTML += "Current Year: " + currentYear + "<br>";
//     output.innerHTML += "Birth Year: " + birthYear + "<br>";
//     output.innerHTML += "Your Age is either: " + age2 + " or " + age1;

//     // 7. The Lifetime Supply Calculator
//     output.innerHTML += "<h2>7. The Lifetime Supply Calculator</h2>";
//     var favSnack = "chocolate chip";
//     var currentAge = 15;
//     var maxAge = 65;
//     var amountPerDay = 3;
//     var yearsRemaining = maxAge - currentAge;
//     var totalNeeded = yearsRemaining * 365 * amountPerDay;
    
//     output.innerHTML += "Favourite Snack: " + favSnack + "<br>";
//     output.innerHTML += "Current age: " + currentAge + "<br>";
//     output.innerHTML += "Estimated Maximum Age: " + maxAge + "<br>";
//     output.innerHTML += "Amount of snacks per day: " + amountPerDay + "<br>";
//     output.innerHTML += "You will need " + totalNeeded + " " + favSnack + " to last you until the ripe old age of " + maxAge;

//     // 8. The Geometizer
//     output.innerHTML += "<h2>8. The Geometizer</h2>";
//     var radius = 20;
//     var circumference = 2 * 3.142 * radius;
//     var area = 3.142 * radius * radius;
//     output.innerHTML += "Radius of a circle: " + radius + "<br>";
//     output.innerHTML += "The circumference is: " + circumference + "<br>";
//     output.innerHTML += "The area is: " + area;
// });