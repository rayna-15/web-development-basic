 
// let x=BigInt("123");
// let y=Symbol("Hello!")

// const student = {
//     fullName: "Rahul Kumar",
//     age: 20,
//     cgpa: 8.2,
//     ispass: true,
// };
// console.log(student["age"]);
// const profile= {
//     userName: "Shradha khapra",
//     isFollow: true,
//     post: 195,
//     followers: 569,
//     following: 4,
// };

// console.log(typeof profile);

// Arthimetic Operators
// let a=5;
// let b=2;

// console.log("a=", a, "& b =", b,)
// console.log("a + b =", a + b);
// console.log("a - b =", a - b);
// console.log("a * b =", a * b);
// console.log("a / b =", a / b);
// console.log("a ** b =", a ** b);

//Unary Operator
// let a = 5;
// let b = 2;

// console.log("a = ", a, "& b =", b);
// a--; 
// console.log ("a-- =", a--);
// console.log ("a = ", a);

// Assigment Operators
// let a = 5;
// let b = 2;

// a += 4; //a = a + 4
// console.log ("a = ", a); //9

//Comparison Operator
// let a = 5;
// let b = 5;

// console.log ("a >= b", a >= b);

//Logical Operator
// let a = 6;
// let b = 5;

// console.log ("!(6<5 ) = ", !(a === 6));

//Conditional Statements

// let age = 17;

// if(age >= 18) {
//     console.log ("you can vote");
// }

// if (age < 18) {
//     console.log ("you cannot vote");
// }

// let mode = "dark";
// let color;

// if (mode === "dark") {
//     color = "black";
// } else {
//     color = "white";
// }

//  console.log (color);

// 

// odd or even
// 

// let mode = "dark";
// let color;

// if (mode === "dark") {
//     color = "black";
// } else if (mode === "blue") {
//     color = "blue";
// } else if (mode === "pink") {
//     color = "pink" ;
// } else {
//     color = "white" ;
// }
// console.log (color);

// if (mode === "dark") {
//     console.log(mode);
// }

// Ternary Operators
// let age = 22;
// age >= 18 ? console.log("adult") : console.log ("not adult"); //simpler, compact if-else

//    let num= prompt ("enter a number:"); //practice question:1

//    if (num % 5 === 0) {
//     console.log (num,"is a multiple of 5")
//    } else {
//     console.log (num,"is Not a multiple of 5");
//    } 

//Practice question 2

// let score = prompt ("enter your score (0-100):");
// let grade;

// if (score >= 90 && score <= 100) {
//     grade = "A";
// } else if (score >= 70 && score <= 80) {
//     grade = "B";
// } else if (score >= 60 && score <= 69) {
//     grade = "C";
// } else if (score >= 50 && score <= 59) {
//     grade = "D";
// } else if (score >=0 && score <=49) {
//     grade = "F";
// }

// console.log ("according to your scores, your grade was : " , grade );

// console.log ("Apna College");

//Loops 1 to 5

//  for (let i = 1; i <= 5; i ++) {
//      console.log ("i = ", i);
//  }
//     console.log(i);

//Calculate sum of 1 to 5 
// let sum = 0;
// let n = 6;
// for (let i = 1; i <= n; i++) {
//     sum = sum + i;
// }

// console.log("sum = ", sum);
// console.log("loop has ended");

// let i = 1;
// while(i <= 5) {
//     console.log("i=", i);
//     i++;
// } 

// let i = 1;
// do {
//    console.log("i=", i);
//     i++;
// } while (i <= 5);

// For-of loop we use for Strings and Arrays:
// let str = "JavaScript";

// let size =0;
// for(let val of str) {
//     console.log ("val=", val);
//     size++;
// }

// console.log ("string size =", size);

// For-in Loop

// let student = {
//     name: "Rahul Kumar",
//     age: 20,
//    cgpa: 7.5,
//     isPass: true,
// };

// for (let key in student) {
//     console.log("key=", key, "value=", student[key]);
// }  

// Practice q. 1 for loops
// for (let num = 0; num <= 100; num++) {
//     if(num %2 !== 0) { //odd number
//     console.log("num =",num);
//     }
// } 

//Practice q. 2 for loops
// let gameNum = 25;

// let userNum = prompt ("Guess the game number : ");

// while(userNum != gameNum) {
//     userNum = prompt ("You entered wrong number, Guess again : ")
// }

// console.log("congratulatios, you entered the right number");


//Strings 
// let str = "ApnaCollege";
// let str2 = "Rayna";
// console.log(str[5]);

//Template Literals 
//  let specialString = `This is a template literal ${1 + 2 + 3}`;
//  console.log(specialString); 

// let obj = {
//     item: "pen" ,
//     price: 10 ,
// };

// let output = `the cost of ${obj.item} is ${obj.price} rupees`;
// console.log(output);

// console.log("the cost of", obj.item, "is", obj.price, "rupees")

//escape characters:- /n = nextline , /t = nexttab
// let str = "       ApnaCollege    JS   ";
// str = str.toLowerCase();
// console.log(str.trim()); 

//str.slice
// let str = "Hello";
// console.log(str.slice(0, 5)); 

// str1.concat(str2) //joins str2 with str1 (concatication)
// let str1 = "Apna";
// let str2 = "College";

// let res = "I am learning coding from"+ str1 + str2;
// console.log(res);  


//str.replace(searchVal, newVal) : use for searchValue
// let str = "hello";

// console.log(str.replace ("lo", "p")) 

//str.charAt(idx) : for position of index
// let str = "IloveJs";

// console.log(str.charAt(4)); 


 //Practice Question1
// let fullName = prompt("enter fullname without spaces");

// let username = "@" + fullName + fullName.length;
// console.log(username);

//Array is a collections of items.
// let marks = [96, 85, 56, 43, 88, 35];
// console.log(marks);
// console.log(marks.length);


// let heroes = ["ironman", "hulk", "thor","batman","spiderman"];
// //for loop
// // for(let idx=0; idx<heroes.length; idx++) {
// //     console.log(heroes[idx]);
// // }

// //for-of loop
// for(let hero of heroes) {
//     console.log(hero);
// } 

// let cities = ["delhi", "pune", "mumbai","hydrabad", "bhopal",];

// for(let city of cities) {
//     console.log(city.toUpperCase());
// }  

// Practice Ques:-1 lect=4
// let marks = [85, 97, 44, 37, 76, 60];

// let sum = 0;

// for (let val of marks) {
//     sum += val;
// }

// let avg = sum / marks.length;
// console.log(`avg marks of the class= ${avg}`); 


// Practice Ques:-2 lect=4
// let items = [250, 645, 300, 900, 50];

// let i = 0;
// for (let val of items) {
//     let offer = val / 10;
//     items[i] = items[i] - offer;
//     console.log(`value after offer = ${items [i]}`);
//     i++;
// }

// let items = [250, 645, 300, 900, 50];
  
// for (let i = 0; i < items.length; i++) {
//  let offer =  items [i] / 10;
//  items[i] -= offer;
// }

//  console.log(items); 


//Arrays Method
//Push(): add to end //Pop: delete items from the end
// let foodItems = ["potato", "tomato", "apple", "mango"];
// console.log(foodItems);
// console.log(foodItems.toString());

// let deletedItem = foodItems.pop();
// console.log(foodItems);
// console.log("deleted", deletedItem);


//concat:- used for join 2or more arrays,  unshift:- add items from start,
// and shift:- delete from starting
// let marvelHeroes = ["thor", "spiderman", "ironman"];
// let dcHeroes = ["superman", "batman"];

// let heroes = marvelHeroes.concat(dcHeroes);
// console.log(heroes);


//Slice:- returns a piece of array(Doesn't change in original array)
// let heroes = ["thor", "spiderman", "ironman", "antman", "batman"];

// console.log(heroes);
// console.log(heroes.slice(1, 2)); 


//Splice method:- change in original array (add, remove, replace)
// let arr = [1, 2, 3, 4, 5, 6, 7];

// arr.splice(2, 3, 101, 102, 103);

//Practice question of Array
// let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

// companies.shift();
// companies.splice(2, 1, "Ola");
// companies.push("Amazon");
// console.log(companies);  

//Functions:- Block of code that performs a specific task.
// function myFunction() {
//     console.log("Welcome to Apna College");
//     console.log("We learning JS :)");
// }

// myFunction(); 

// function myFunction(msg) { // function definition inputs are called parameters-> input
//     console.log(msg);
// }

// myFunction("I Love JS"); //In function Call which inputs are defined is called arguments

// 2, numbers Sum 

// function sum(x, y) {
//     //x, y are local variables of function  -> block scope
//     s = x + y;
//     console.log("before return");
//     return s;
//     console.log ("after return"); //after return code doesn't execute
// }

// let val = sum(3, 4);
// console.log(val);


//Arrow function is a part of Modern JS
//sum function
// function sum( a, b) {
//     return a + b;
// }

// const arrowSum = (a, b) => {
//     console.log(a + b);
// };

// function mul (a , b) {
//     return a * b;
// }

// const arrowMul = (a , b) => {
//     console.log(a * b);
// };


// function countVowels(str) {
//     let count = 0;
//     for (const char of str){
//         if (char === "a"|| char === "e"|| char === "i"|| char === "o" || char === "u") {
//             count++;
//         }
//     }
//     console.log(count);
// }

// const countVow = (str) => {
//     let count = 0;
//     for (const char of str){
//         if (char === "a"|| char === "e"|| char === "i"|| char === "o" || char === "u") {
//             count++;
//         }
//     }
//     console.log(count);
// }

//For Each Method

// let arr = ["Bhopal", "Ujjain", "Mumbai", "Indore"];

// arr.forEach((val, idx, arr) => {
//     console.log(val.toUpperCase(), idx, arr);
// });


//Map function
// let num = [2, 3, 5, 6, 7];

// let newArr = num.map ((val) => {
//     return val * 2;
// });

// console.log(newArr);

// let calcSquare = (num) => {
//         console.log(num * num);
// }

// num.forEach(calcSquare);


//Filter Method
// let arr = [1, 2, 3, 4, 5, 6, 7, 8,];

// let evenArr = arr.filter((val) => {
//     return val % 2 === 0;
// })

// console.log(evenArr); 

//reduce Method
// let arr = [1, 2, 3, 4, 5, 6];

// const output = arr.reduce((prev, curr) => {
//     return prev > curr ? prev : curr;
// })

// console.log(output);

//Practice Ques1
// let marks = [84, 78, 98, 99, 65, 55, 32];

// let topperArr = marks.filter((val) => {
//     return val > 90;
// })

// console.log(topperArr);


//Practice Ques:2
// let n = prompt("enter a number : ");

// let arr = [];

// for (let i = 1; i <= n; i++) {
//     arr[i - 1] = i;
// }

// console.log(arr);

// let sum = arr.reduce((res, curr) => {
//     return res + curr;
// })

// console.log ("sum = ", sum);

// let factorial = arr.reduce((res, curr) => {
//     return res * curr;
// })

// console.log ("factorial = ", factorial); 

// let heading = document.getElementById("Heading");
// console.dir(heading);

// let headings = document.getElementsByClassName("heading-class");
// console.dir(headings);
// console.log(headings);

// let para = document.getElementsByTagName("p");
// console.dir(para);

// let firstEl = document.querySelector("p");
// console.dir(firstEl);

// let allEl = document.querySelectorAll("p");
// console.dir(allEl);

// let div = document.querySelector("div");
// console.dir(div);

// let heading = document.querySelector("h1");

//practice ques:-1
// let h2 = document.querySelector("h2");
// console.dir(h2.innerText);

// h2.innerText = h2.innerText + "from apna College student";

// let divs = document.querySelectorAll(".box");
// divs[0].innerText = "new unique value 1";
// divs[1].innerText = "new unique value 2";
// divs[2].innerText = "new unique value 3";

//Lecture = 2 (Dom)
// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// let name = div.getAttribute("name");
// console.log(name);

// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "neWclass",));

// let div = document.querySelector("div");
// console.log(div);

// div.style.backgroundColor = "green";
// div.style.fontSize = "27px";

// div.innerText = "Hello";

// let newBtn = document.createElement("button");
// newBtn.innerText = "Click Me!";
// console.log(newBtn);

// let p = document.querySelector("p");
// p.after(newBtn);

// let newHeading = document.createElement("h1");
// newHeading.innerHTML = "<i>Hi, I am new!</i>";

// document.querySelector("body").prepend(newHeading);

// let para = document.querySelector("p");
// para.remove();

// newHeading.remove();


//lect 2 practice ques1
// let Btn = document.createElement("button");
// Btn.innerText = "click me!";

// Btn.style.backgroundColor = "red";
// Btn.style.color = "white";

// document.querySelector("body").prepend(Btn);


//lect 2 practice ques2
// let para = document.querySelector("p");

//lecture: 7
let btn = document.querySelector("#btn1");

// btn1.onclick = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY);
// };

// btn1.addEventListener("click",() => {
//     console.log("button1 was clicked - handler1");
// } )

// btn1.addEventListener("click",() => {
//     console.log("button1 was clicked - handler2");
// } )

// const handler3 = () => {
//     console.log("button1 was clicked - handler3");
// };

// btn1.addEventListener("click", handler3);

// btn1.addEventListener("click",() => {
//     console.log("button1 was clicked - handler4");
// });

// btn1.removeEventListener("click", handler3);

// let div = document.querySelector("div");
// div.onmouseover = (evt) => {
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX, evt.clientY);
//     console.log("you are inside div");

//practice ques:1
// let modeBtn = document.querySelector("#mode");
// let body = document.querySelector("body");
// let currMode = "light";

// modeBtn.addEventListener("click", () => {
//     if (currMode === "light") {
//         currMode = "dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
//     } else {
//         currMode = "light";
//         body.classList.add("light");
//         body.classList.remove("dark");

//     }   
//      console.log(currMode);
// })

//lecture 11: Classes and objects
// const employee = {
//     calcTax() {
//         console.log("tax rate is 10%");
//     },
// };

// const karanArjun = {
//     salary: 50000,
// };

// karanArjun.__proto__ = employee;


// class ToyatoCar {
//     constructor(brand, mileage) {
//         console.log("creating new object");
//          this.brand = brand;
//          this.mileage = mileage;
//     }
//     start ( ) {
//     console.log("start");
//     }
//     stop () {
//         console.log("stop");
//     }

//     setBrand(brand) {
//         this.brand = brand;
//     }
// }

// let fortuner = new ToyatoCar("fortuner", 12);
// console.log(fortuner);
// let BMW = new ToyatoCar("BMW", 10);
// console.log(BMW);
// let XUV700 = new ToyatoCar("XUV700");
// console.log(XUV700);


//Inheritance
// class Parent {
//     hello() {
//         console.log("hello");
//     }
// }

// class Child extends Parent{}

// let obj = new Child();

// class Person {
//     constructor(name) {
//         this.species = "homo sapiens";
//         this.name = name;
//     }
//     eat (){
//         console.log("eat");
//     }
// }

// class Engineer extends Person {
//     constructor(name){
//         super(name); //to invoke parent class constructor
//     }
//     work() {
//         super.eat();
//         console.log("solve problems, build something");
//     }
// }
// let engObj = new Engineer("Rayna");

// lecture:-12 Asynchronous 

// console.log("one");
// console.log("two");
// console.log("three");

// setTimeout( () => {
//     console.log("hello");
// }, 4000);

// console.log("four");
// console.log("five");

//Call Backs
// function sum (a, b) {
//     console.log(a + b);
// }

// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }

// calculator(1, 2, (a, b) => {
//     console.log(a + b);
// });


//Call Back Hell
// function getData (dataId, getNextData) {
//     setTimeout (() => {
//     console.log("data", dataId);
//     if (getNextData) {
//     getNextData();
//     }
//     }, 2000);
// }

// getData(1, () => {
    // console.log("getting data2....")
//     getData(2, () =>{
    // console.log("getting data3....")
//         getData(3, ()=>{
        // console.log("getting data4....")
//             getData(4);
//         });
//     });
// });

//Promises
// let promise = new Promise ((resolve, reject) => {
//     console.log("I am a promise");
//     reject ("some error occured");
// })

// const getPromise = () => {
//     return new Promise ((resolve, reject) => {
//         console.log("I am a promise");
//         // resolve("success");
//         reject("network error");
//     });
// };

// let promise = getPromise();
// promise.then((res) => {
//     console.log("promise fulfilled", res);
// })

// promise.catch( (err) => {
//     console.log("rejected", err);
// }); 


//PromiseChain
// function asyncFunc1() {
//     return new Promise((resolve, reject) => {
//         setTimeout( () => {
//             console.log ("some data1");
//             resolve("success");
//         }, 5000);
//     });
// }

// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout( () => {
//             console.log ("some data2");
//             resolve("success");
//         }, 5000);
//     });
// }

// console.log("fecthing data1.....");
// asyncFunc1().then((res) => {
//     console.log("fecthing 2.....");
//     asyncFunc2().then((res) => {});
// });

// function getData (dataId, getNextData) {
//     return new Promise((resolve, reject) => {
// setTimeout (() => {
//     console.log("data", dataId);
//     resolve("success");
//     }, 2000);
//     });
// }
 
// getData(1).then((res) => {
//     console.log(res);
//     getData(2).then((res) => {
//         console.log(res);
//     });
// });


//Async Await
// function api () {
//     return new Promise ((resolve, reject) => {
//         setTimeout( () => {
//          console.log("weather data");
//         resolve(200); //200 passing for success
//         }, 2000);
//     });
// }

// async function getWeatherData() {
//     await api();
// } 

//fetch API
const URL = "https://official-joke-api.appspot.com/random_joke";
const jokePara = document.querySelector("#joke");

const getJoke = async () => {
    console.log("getting data......");
    let response = await fetch(URL);
    console.log(response); //JSON format
    let data = await response.json();
    jokePara.innerText = data.text;
};