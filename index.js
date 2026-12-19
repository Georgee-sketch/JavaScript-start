
// const user = {
//   name: "shota",
//   gvari: "xaxutaishvili",
//   email: "something@gmail.com",
//   password: "paroliparoli"
// }
 

// const emailInput = document.getElementById("emailInput")
// const passwordInput = document.getElementById("passwordInput")

// function check(){
//   const emailValue = emailInput.value;
//   const passwordValue = passwordInput.value

//   if(emailValue === user.email && passwordValue === user.password){
//     document.getElementById("hello").innerHTML = "Login successful"
//   }else{
//     document.getElementById("hello").innerHTML = "wrong password"
// }
// }


// increaseBtn.onclick = function(){
//   count++;
//   countLabel.textContent = count;
// }

// decreaseBtn.onclick = function(){
//   count--;
//   countLabel.textContent = count;
// }

// resetBtn.onclick = function(){
//   count = 0;
//   countLabel.textContent = count;
// }

// simple way to do it with one function instead of three


// const decreaseBtn = document.getElementById(`decreaseBtn`);
// const reset = document.getElementById(`resetBtn`);
// const increaseBtn = document.getElementById(`increaseBtn`);
// const countLabel = document.getElementById(`countLabel`);


// let count = 0;

// function doSomething(button){
//   if(button.target.id === "increaseBtn"){
//     count++;
//     countLabel.textContent = count;
//   }else if(button.target.id === "decreaseBtn"){
//     count--;
//     countLabel.textContent = count;
//   }else if(button.target.id === "resetBtn"){
//     count = 0;
//     countLabel.textContent = count;
//   }
// }

// btnContainer.onclick = doSomething;


// function taxiFare(km, hour){
//   let price = 0;

//   let kmFixedPrice = 5;

//   let checkedKm = km - 5
//   price = price + 2;
//   price = price + checkedKm * 0.7;
//   price = price + kmFixedPrice;

//   if(hour > 6 && hour < 23){
//     return price;
//   } else {
//     return price * 1.2;
//   }
// }

// console.log(taxiFare(8, 23));

// const cart = [
//   { name: "ყურსასმენი", price: 45, qty: 1 },
//   { name: "USB კაბელი", price: 8.5, qty: 2 },
//   { name: "მაუსი", price: 30, qty: 1 }
// ];


// const temperature = [12, 15, 9, 18, 21, 17, 14]
// const days = ["ორშაბათი", "სამშაბათი", "ოთხშაბათი", "ხუთშაბათი", "პარასკევი", "შაბათი", "კვირა"]
// const sum = temperature.reduce((acc, temperature) => acc + temperature, 0);


// const average = sum / temperature.length;
// const maxTemperature = Math.max(...temperature);
// const warmerDay = days.filter((_, index) => temperature[index] > average);


// console.log(`საშუალო ტემპერატურა კვირის განმავლობაში არის: ${average.toFixed(2)}°C`);
// console.log(`კვირის ყველაზე მაღალი ტემპერატურა არის: ${maxTemperature}°C`);
// console.log(`კვირის დღეები, როდესაც ტემპერატურა საშუალოზე მაღალი იყო: ${warmerDay.join(", ")}`);

// const min = 50;
// const max = 100;

// let randomNum = Math.floor(Math.random() * (max - min)) + min;

// console.log(randomNum)


// random number generator
// const myButton = document.getElementById(`myButton`);
// const myLabel1 = document.getElementById(`myLabel1`);
// const myLabel2 = document.getElementById(`myLabel2`);
// const myLabel3 = document.getElementById(`myLabel3`);

// const min = 10;
// const max = 100;
// let randomNum1;
// let randomNum2;
// let randomNum3;

// myButton.onclick = function(){
//     randomNum1 = Math.floor(Math.random() * max) + min;
//     randomNum2 = Math.floor(Math.random() * max) + min;
//     randomNum3 = Math.floor(Math.random() * max) + min;
//     myLabel1.textContent = randomNum1;
//     myLabel2.textContent = randomNum2;
//     myLabel3.textContent = randomNum3;
// }



// let age = 13;

// if(age >= 18){
//     console.log(`you are old enough to enter jemalis house`)
// }else{
//     console.log(`you are small boy, must be 18+`)
// }

// let time = 14;

// if(time < 12){
//     console.log(`good morning`)
// }else{
//     console.log(`good afternoon bro`)
// }


// let isStudent = true;

// if(isStudent){
//     console.log(`You are a student`)
// }else{
//     console.log(`you are not a student`)
// }

let age = 100;

if(age >= 18 && age <= 100){
    console.log(`you are old enough to enter this site`)
}else if(age < 0){
    console.log(`your age cant be below 0`)
}else if(age >= 100){
    console.log(`wadi bebia daidzine`)
}else{
    console.log(`you must be 18+ to enter this site`)
}

// let hasLicense = true;
 
// if(age >= 16){
//     console.log(`you are old enough to drive`)

//     if(hasLicense){
//         console.log(`you have your license`)
//     }else{
//         console.log(`you do not have a license yet`)
//     }
// }else{
//     console.log(`you must be 16+ to have a license`)
// }








// function Add(a, b) {
//   return a + b;
// }

// const value = Add(5, 12);
// console.log("value", value);

// function minus(a, b) {
//   return a - b;
// }

// const min = minus(4, 10);
// console.log("min", min);

// function Multiply(a, b) {
//   return a * b;
// }

// const mult = Multiply(5, 5);

// console.log("mult", mult);

// function divide(a, b) {
//   return a / b;
// }

// const div = divide(30, 3);

// console.log("div", div);



// // key word.    //function name.    //params
// //    function       Add()             ()




// let str = "jemalityelmishvili"











// console.log("suxo");

// window.alert(`this is an alert!`); this makes an alert on top of the website
// window.alert(`jemali movida`); this one too

// document.getElementById(`p1`).textContent = 'hello';
// document.getElementById('p2').textContent = `suxo`;
// document.getElementById(`p3`).textContent = `jemali`;

// this one connects to the specified id and can change its contents based on what you type in it
// variables oh no

// let x = 123;
// console.log(x)

// let age = 28;
// let price = 10.99;
// let gpa = 2.1;

// let firstName = "jemali";
// let favoriteFoood = "pizza";
// let email = "suxo@gmail.com";

// console.log(typeof firstName)
// console.log(`your name is ${firstName}`)
// console.log(`you like ${favoriteFoood}`)
// console.log(`your email is ${email}`)

// let online = false;
// let forSale = true;
// let isStudent = true;

// console.log(`bro is online: ${online}`)
// console.log(`is this car for sale: ${forSale}`)
// console.log(`Enrolled: ${isStudent}`)

// console.log(typeof age)
// console.log(`you are ${age} years old`) this one lets you insert the value of age into the output
// console.log(`the price is $${price}`)
// console.log(`your gpa is: ${gpa}`)

// let fullName = "Suxo manjalishvili"
// let age = 23;
// let isStudent = true;

// document.getElementById("p1").textContent = `your name is ${fullName}`;
// document.getElementById("p2").textContent = `you are ${age} years old`;
// document.getElementById("p3").textContent = `Enrolled: ${isStudent}`;

// operators

// let students = 30;

// students = students + 1
// students = students - 1
// students = students * 2;
// students = students / 2;
// students = students % 2;
// let extraStudents = students % 3;

// students += 3;
// students -= 1;
// students *= 2;

// students++;
// students--;

// console.log(students);

/*
    operator presendence
    1. parenthesis ()
    2. exponents **
    3. multiplication and division and modules % / *
    4. addition and subtraction + -
*/

// let result = 6 / 128;

// console.log(result)
