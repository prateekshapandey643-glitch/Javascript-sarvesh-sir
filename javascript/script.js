// //console.log("External JS")
// //!Token:smallest unit of any programming language

// //1) keywords:predefined word which has some some specific meaning
// ex-let for while const while switch const....

// //2) identifier:name given to a class,variable,functions etc

// //3)literals/values: data stored in a variable

// //4)operators: used to perform operation between two operands

// //5)type of printing statements


/*
document.write("helloworld")
document.write("helloworld")
document.write("helloword")
document.write("===============")
document.writeln("helloworld")
document.writeln("helloworld")
document.writeln("helloworld")

 //provide space between text
// //console.log("hello js");
// // ! variables: ?
// 3 way of variable
// //! var:
 var a// declaration
a=10// initialization
 console.log(a);//10
 var a
 a=20// re-declartioand re initalization 
 console.log(a);
// // var b
// // var b =10 //declaration type
// // console.log(b);

// //!let:
// let c//declaration

 c=100//initalizaion

console.log(c);//100
///let c are not redeclar but reinitalization is allowed

 c=200//re-initalization
 console.log(c);//200

 let d=300//declare and initalize
 console.log(d);//300
 ///let d=400//!not possible

// //!const :
// // //only declareand & initalize at the same time
// // const e=1000 
// // console.log(e);

// //!data types

// PREMITIVE -7TYPE
//  NUMBER 10,10.468
//   let e1=10
//   console.log(e1);
//   console.log(typeof e1);

///STRING 
//   let a2="javascript"
//   console.log(a2);
//   console.log(typeof a2);
// `` using backticks we can write multi-line strings and we can use string interpolation using ${}
var n3="ps";
var n2="kdf"
 var n4=`hey!!!! 
     Lets learn js ${n3}`+n2
     console.log(n4);
     console.log(typeof n4);

//BOOLEAN
// let a3=true
// console.log(a3);
// console.log(typeof a3);
// console.log(typeof typeof a3);
// console.log(typeof typeof typeof typeof a3);

//UNDEFINED    - defaul wise give by js engine
// let a4=undefined
// console.log(a4 );
// console.log(typeof a4);//undefined`  
// console.log(x);//!error: not defined, because variablr doesn't exists.


///NULL  - developerwise given by user in future we define
// let a5= null
// console.log(a5);
// console.log(typeof a5);//object

//bIgInt range -2^53-1 to 2^53-1
// let bi=99999999999999999n
// console.log(bi);
// console.log(typeof bi);//number

//symbol ===is checked datatype or value also  == is checked data only
// symbol is new datatype  which is used to check unique data
let s1=Symbol("js")
 let s2=Symbol("js")
 console.log(s1);
 console.log(s2);
 console.log(s1==s2);
 console.log(s1===s2);
 console.log(typeof s1)

//NON-PREMITVE-3 TYPE
//ARRAYS
//OBJECTS
//FUNCTIONS

// //! PREMITIVE (IMMUTEABLE) AND NON-PREMITIVE(MUTABLE)
// let str="java"
//      0123
// str[0]="X"
// console.log(str);//j
//  let ar=[10,20,30]
//0 1 2
//  ar[0]=90
//  console.log(ar);
//!-----------------------------------------------
// ! HOISTINGS: moving declaration part at the top of the orginal code internally .
// var p=900
// let b-> value unavailable
//cnst g-> value unavailable
// console.log(a);//udefin..<-due to hositing
// //console.log(b); //!error
debugger;
console.log(x1);
var x1="hello js"
console.log(x1);
// var p=900
// let h ;//! hoisted , but js engine didn't stored undefined value to variable.
// console.log(h);
// const g=500
// console.log(p);//900
// debugger;
// console.log("start");
// console.log(a);
// console.log(b);
// var a;
// a=90;
// console.log(a);
// var b=80;
// console.log(a,b);
// a=700
//console.log("END");
// //! temporal dead zone(TDZ): time period between accesinga a variable before declaration .it occur with  let and constvariable
// debugger;
// console.log("start");
// //console.log(a); //!cannot access becauz of TDZ
// let a=10
// console.log(a);
//! three ways of creating variable:
// 1 var
// 2 let
// 3 const

// ! two types of variables:
// 1 global variables: access anywhere within code // it consists var ,let , const
// 2 local variables: have liited access/can be accessed with an block // it consists only let const
// ! in fuction all variables are local .
//! IN LOOPING/CONDITIONAL VARIABLE IS GLOBAL AND LET CONST IS LOCAL
//!types of scopes
// 1 global scope
// 2 sript scope is used when variable is not inside function or looping statement
// 3 bock scope
// 4local scope local scope are var let const in functions so its called local scope
//!global variable
//debugger;
//var z=10//global scope-global scope due to hosisting
//let y=20//script scope& global variable due to tdz
//const x=30// script scope& global variable due to tdz
if(100>5){
  console.log(x1,y,z);
}
//! local variable
//!inside conditional or  looping statement
// debugger
//if (true){
// var b1=100//global variable and global scope
// let b2=200//local variable and block scope

//const b3=300// local variable and block scope
//}

//! inside functions
// debugger;
// function demo(){
//   var c1=1000//local variable and local scope
//   let c2=2000// ,,  ,,  ,,   ,,
//   const c3=3000// ,,  ,,  ,, ,,
// }
//demo()
//! FUNCTIONS
// function declaration
// function CSKTeam() {
//   console.log("CSK");
//   console.log("DHONI");
//   console.log("JADDU");
//   console.log("RITRAJ");
// }
// function call// function invokation
//CSKTeam()

// function RCBTeam() {
//   console.log("virat");
//   console.log("SALT");5
//   console.log("RAJAT");
// }
//RCBTeam()
//! 1 Named Function: function which has name
//we can call named function before declaration duetofunction hoisting.
// todo note: function hoisting only occur in named function
// function greet() {
//   console.log("welcome"); //inside operation of hoistig
// }
//greet()// due to function hoisting
// function greet(){
// console.log("welcome");
// }
//! 2 Anonymous Function: function without name
//anonymous function works only using function expression
//function( ){
//  console.log(" i m anonymous")
//}
//! 3 Function Expression
// console.log(a1);// this is variable hoisting not function hoisting // undefined
// var a1 = function () {
//   console.log("i m anonymous using function expression");

// }
// console.log(a1); // var a1 ko print krg
// a1();

//! 4 Parametrized function               
//undefined +undefine=notanuber
// here ,n1 and n2 are parameters.
// parameters are containers used to store arguements
// function Sum(n1 = 0, n2 = 0) {

//   let res = n1 + n2;
//   console.log(res);
// }
// Sum(20, 30)//arguments
// Sum(50)
// //!5 first-class function
// var d = function demo() {
//   console.log("i m demo");

// }
// d()
//! 6 Return_type function 
// function getEmail(firstName, lastName) {
//   let email = firstName + "." + lastName + "@gmail.com";
//   return email
// }
// function printDetails(firstName, lastName) {
//   let data = getEmail(firstName, lastName);
//   console.log(data);

// }
// ///let returnVal = printDetails("princi", "pal");
// console.log(returnVal);

//! GEC with functions // gec: global excustion content
//! example 1
// debugger;
// console.log("start");
// console.log(a);
// var a;
// greet();
// console.log(b);
// function greet() {
//   console.log("welcome");
// }
// console.log(greet);
// a = 80;
// var b = 90;
// console.log("End");

//!------------------------Example 2:
// debugger;
//  console.log(a);
//  var a=10;
//  console.log(demo);
//  var b=70;
// console.log(a,b);
//  function demo(){
//   var x=100;
//   let y=800;
// console.log(x,y);

//  }
// console.log(demo());
//  console.log(b,a);
// !------------------------Example 3:
// debugger;
// console.log("Start");
//  console.log(student);
//  var a=10;
//  console.log(a);
//  var student=function(){
//   console.log("I am Student func");
//  }
//  console.log(student);
//  const b=900
//  console.log(a,b);
//  student()
// !--------------------------example4:
//debugger;
// console.log("start");
// console.log(fun());
//   var a
//   console.log.log(test);
//   function fun(){
//     let x=10;
//     let y=20;
//     let sum=x+y;
//     return sum;
//   }
//   var test=function(){
//     console.log("i m test");
//   }
//   console.log(fun());
//   console.log(test());
//   console.log("end");

//!-------------------------------example5:
//debugger;
//function subject(sub1, sub2, sub3) {
  //console.log(sub1, sub2, sub3);
//}
//subject("HTML", "CSS", "JS")


//!--7)-Nested function:-------------------------------------------------------------------------
//  debugger;
//  function parent() {
//  let money = 50000
//   console.log(money);
//   function child() {
//     let savings = 2000;
//    console.log(savings);
//  }  
//   child()
//  }
//   parent()

//!closue function .example 8:
//  debugger;
//  function parent() {                                            //closure consists need item only
//    let money = 50000
//    let str = "hello";
//    console.log(money);
//    console.log(money, str);
//    function child() {
//     let savings = 2000;
//      console.log(savings + money);
//    }
//    child();
//  }
//  parent()
//!closure:it's temporary memory which is created whenever we access parent's function propeties inside child  func and gets destroyed whwn child's execution is completed.
//!lexical scoping : ability of js engine to search a variable outside of its current scope.
// debugger;
// function parent() {
//     let money = 50000;
//   console.log(money);
//   function child() {
//     let savings = 2000;
//     console.log(savings + money);
//   }
//    return child;
//  }
//  let returnVal = parent();
//  console.log(returnVal);
//  returnVal();

//!---------------------------example-10
// function parent(){
//   let a1=20;
//   console.log(a1);
//   function child1(){
//   let a2=30;
//   console.log(a2);
//   function child2(){
//   let a3=40;
//   console.log(a1+a2+a3);
//     }
//  child2();
//   }
// child1();
//  }
//  parent();
//! 8 ) HIGHER ORDER FUNCTON && CALLBACK FUNCTION
//HOD: function which accepts another function as a argument
//callback:function which passes as a arguement to another  function
//map(), forEach()

// function demo(x){

// }
// demo(function(){})

// function sum(x,y){
//   return x+y;
// }
// function calculate(n1,n2,callback){
//   let val=callback(n1,n2);
//   console.log(val);
//   }
// calculate(10,20,sum);
//!9) IMMEDIATLY INNVOKED FUNCTION EXPRESSION(IIFE)
// (function() {
//    console.log("IIf1");
   
// })();
// (function(){
//   console.log("IIF2");
// })();
// function parent(){
//   console.log("hii");
//   function child(){
//     console.log("byee");
//   }
//   return child;
// }
// parent()();// js curying
// //!ARROW FUNCTION 
// //syntax :- let a1=()=>{}
//   // 1 way
//   let a1=()=>{
//     console.log("arrow function1");
    
    
//   }
//   a1()
//   //2 way
//   let a2=_=>{
//     console.log("arrow func 2");
//   }
//   a2()
//   //3 way
//   let a3=()=>console.log("arrow func 3");
//   //4 way
//   let a4=n1=> console.log(n1)
//   a4("arrow function 4")
//   // 5 way
//   let a5=(n1,n2)=>console.log(n1,n12)
//   a5(10,20)
//   //Explicit return
//   // {}and "return"keyword is manadatory
//   let a6=()=>{
//     return "arrow funct 6"
//   }
//   console.log(a6());
  

//   // Implicit return
//   let a7=()=>"arrow funct 7"
//   console.log(a7());
//! Arrays:
// 1) array literals<-short hand syntax // is defined element
// let arr1=[10,20,30,40]
// 2) array constructor  is defined size/length of array but you add many element then is defined elements
// let arr2=new Array(10,20,30,40)
// console.log(arr1);//[10,20,30,40]
// console.log(arr2);//[10,20,30,40]
// let arr1=[10,20,30,40,50]
// 0 1, 2, 3 ,4
// console.log(arr1[4]);//50
//! Array Methods(Inbuilt):
let arr1=[10,20,30,40]
//! pop()=removes last element and returns it
let returnVal1=arr1.pop()
console.log(returnVal1);//40<--is the pop element
console.log(arr1);//[10,20,30]

//! push()=adds new element at the end and returns new length
 let returnVal2=arr1.push(100,200,300)
console.log(returnVal2);//6<--new length
console.log(arr1);//[10,20,30,100,200,300]

//! shift()=removes element from 0th index and return it
let returnVal3=arr1.shift()
console.log(returnVal3);//10--0ith index element removed>
console.log(arr1);//[20,30,100,200,300]

//! unshift()=adds new element at the front of an array and returns new length
let returnval4=arr1.unshift("HII","BYEE")
console.log(returnval4);//7<--new length
console.log(arr1);//["HII","BYEE",20.30,100,200,300]
//!splice(startindex, deleteCount , newElement)
let arr2=[100,200,300,400,500]
console.log(arr2);
let returnVal5=arr2.splice(1,3)
console.log(returnVal5);//[200,300,400] <--removed elements
console.log(arr2);//[100,500]

let arr3=[10,20,30,40]//[10,20,"hii",30,40]
arr3.splice(2,0,"hii")
console.log(arr3);//[10,20,"hii",30,40]

let arr4=[100,200,300,10,20,30]
arr4.splice(1,4,["Javascript"])
console.log(arr4);//[100,["javascript"],30]
let arr5=[10,20,30,40,50]
arr5.splice(1,5,"hey")
console.log(arr5);

let arr6=[10,20,30,40,50,60]
 let slicedArr=arr6.slice(2,4)//(2)
 console.log(slicedArr);//[30,40,50]
 console.log(arr6);//[10,20,30,40,50]
 greet()
 function greet(){
  console.log("hi");
 }
 greet();
 //!HOISTING : moving declaration part at the top of the original code internally
//var a=undefined <--- hoisting happens internally
console.log(a);
var a = 10
console.log(a);
//! TDZ(TEMPORAL DEAD ZONE) : the time period between accessing let and const variable before declararion
console.log(b); //! error -> CAnnot access 'b' before initialization
 
let b = 20
console.log(b); //20

//let c <--- hoisted but value will be unavailable
//console.log(c); //! erroe -> cannot access 'b' before initialization
let c;
console.log(c); //ud
//! var -can declare OR initalize
//let -declare but can't initalize
//const- DECLARE OR INITALIZEU*/
//! TWO PHASES= declartion phase or execution phase
//!GEC (GLOBAL EXECUTION CONTEXT)
/*
debugger;
console.log("Start");
console.log(a);
var a =10
console.log(a);
let b;
console.log(b);
b=20
const c=100
console.log(c);
console.log("End");*/
//!types of variable -
//! 1) global varibales
/*
var a =10;//GLOBAL SCOPE <- DUE TO HOISTING
let b =20; //SCRIPT SCOPR <- DUE TO TDZ
const c=30; //SCRIPT SCOPE<- DUE TO TDZ

if(100 > 2) {
    console.log(a,b,c);

}
for (let i=0; i < 5; i++){
    console.log(a,b,c);
}
function demo1() {
    console.log(a,b,c)
}
demo1();

//! 2) local variables-----variables which can be accessed within a block.
debugger;
if(100>2){
  var x=10  //GLOBAL VARIABLE-GLOBAL SCOPE
  let y=20   //LOCAL VARIABLE-BLOCK SCOPE
  const z=30  //LOCAL VARIABLE-BLOCK SCOPE
}
console.log(x);   //10
console.log(y);   //! REFERENCE ERROR: Y IS NOT DEFINED

//! Note: var variables are also knowns as function scope varibale because it acts like local variable with a function and function does not execute withour call

for(let i=0; i<5;i++){}
function demo2(){
  var m=100; //LOCAL VARIABLE-LOCAL SCOPE
  let n =200;//LOCAL VARIABLE-LOCAL SCOPE
  const o=300;//LOCAL VARIABLE-LOCAL SCOPE
}
demo2();
console.log(m);    //!ReferenceError: m is not defined
*/
//!Functions

//!NAMED FUNCTION : A function which has name known as named function.
//!NOTE : only named function can be called before declaratio due to function hoisting.
/*
debugger;
greet()                 //!FUNCTION HOISTING

function greet() {
  console.log("Welcome");
}
greet()
//LEC-local execution constant*/
//Example
/*
console.log("start");
var a;
console.log(a);
fun();
a=10;
console.log(fun);
function fun(){
  var str="Hello";
  console.log(str);
}
console.log(fun);
fun();
console.log("End");

console.log("Start");   //start
console.log(student);     //function student() {
                            // console.log("I'm Student");
                                 //}
var s1=100;
function student() {
  console.log("I'm Student");
}
console.log(trainer);  // function trainer(){
               //console.log("I'm Trainer");
              //}
let s2=200;
console.log(s2);     //200
function trainer(){
  console.log("I'm Trainer");
}
student();   //I'm Student
trainer();  //I'm Trainer
console.log("End");    //End

//! 2) ANONYMS FUNCTION: function without name
 //function(){
//console.log("I am Annonyms function");
//}
//!3) FUNCTION EXPRESSION : IT IS USED TO CALL/ INVOKE ANONYMS FUNCTION
console.log(f1);  //ud
//f1()
var f1= function(){
  console.log("I'm Anonyms function called by using Function expression")
};
console.log(f1); // it will print function with body
f1()   //it will call the function
*
//!  4) PARAMETERIZED FUNCTION
function Sum(n1=0,n2=0,n3=0){
  //let n1=10;
  //let n2=20;
  //let n3=40
  console.log(n1+n2+n3);
}
Sum(10,20)
Sum(50,30,60)
Sum(20,"hello", 60)
Sum();
function printFullName(n1,n2,n3,n4,n5){
  console.log(n1,n2,n3,n4,n5);
  console.log(arguments);

}
printFullName(10,20,30,40,50);
printFullName(10,20);
printFullName(10,20,30,40,50,60,70,80,90);


function printSomeName(firstname, lastname, age){
  console.log(`My name is ${firstname} ${lastname} ${age}`);
  console.log("My age is ", age);
  
}
let firstnameInput = prompt("Enter FirstName");
let lastnameInput = prompt("ENter lastname");
let ageInput=parseInt(prompt("Enter Age"));
printSomeName(firstnameInput, lastnameInput, ageInput);*/
/*
//!5) Return Type function
function getEmail(fname, lname){
  let fullName=`${fname} ${lname}`;
  let email = `${fname}.${lname}@gmail.com`;
  return [fullName,email];
}
let value=getEmail("john","doe");
console.log(value[0]);
console.log(value[1]);
//!6) NESTED FUNCTION
function parent(){
  console.log("I'm Parent");

  function child(){
    console.log("I'm Child");
  }
  child();
}
parent();
*/
//!Closure is a temporary memory which is created whenever we try to access parent's function property inside child function and it contains only those properties that child function required.
/*
function parent(){
  let a1=100;
  console.log("I'm Parent", a1);
  function child(){
    let b1=200;
    console.log("I'm Child", b1,a1);
  }
 child();
}
 parent();
*/
/*
function parent(){
  let a1=100;
  console.log("I'm Parent", a1);
  function child(){
    let b1=200;
    console.log("I'm Child", b1,a1);
  }
  return child;
}
let val=parent();
console.log(val);
val();*/
//! a function withour name is anonyms function.
/*
//! 7) HIGHER ORDER FUNCTION AND CALLLBACK FUNCTION 
//A Function which passes as an arguement to another function is known as CAll back Function.
//- A Function which passes any of these requirements
//1) . If a function accepts another function as an arguementis known as HDF.Ex-
function demo(){

}
demo(function (){
  console.log("Hii");
});
//2) . If a function returns another function.
function Parent(){
  return function Child(){
    console.log("Hello");
  };
}
let val=Parent()
val();

function Demo1(){
  console.log("Demo 1");
  return function Demo2(){
    console.log("Demo 2");
    return function Demo3(){
      console.log("Demo 3");
    };
  };
} 
Demo1()()() //  <-----JS CURRYING      */
//! 8) ARROW FUNCTION

/*
let a1= () =>{
  console.log("I'm Arrow Function ");
};
a1()
//if no parameter, we can replace () with _
let a2= _ =>{
  console.log("I'm Arrow function 2");

}
a2()
//if having only one parameter,  paranthesis is not mandatory.
let a3=n1 =>{
  console.log("I'm Arrow function 3");
}
a3(100)
//if having only one line of code {} is not mandatory
let a4=() =>console.log("I'm Arrow function 4");
a4();
//explicit return , {} and"return" keyword is mandatory.
let a5=(n1,n2)=>{
  return n1-n2
}; 
console.log(a5(10,20))
//implicit return ,{} and "return "keyword is not required.
let a6 =(n1,n2) => n1+n2;
console.log(a6(5,10));

//!Object :it is used to store multiple data in the form of key and value pairs.
//there are 3 ways to create object:
//!1) Object Literals
const obj1={
  id:1,
  fname:"John",
};
console.log(obj1);

//! 2) Object constructor
const obj2=new Object({id:2, fname:"horse"});
console.log(obj2);

//!3) Constructor Function
function Student(id,firstname){
  this.id=id;
  this.firstname=firstname;

}
let s1=  new Student {1,"James"};
console.log(s1);
let s2=new Student{2,"lion"};
console.log(s2);
//!CRUD WITH OBJECTS
//! 1) CREATE 
const obj={
  id:1,
  fname:"john",
  lname:"doe",
  age:25,
  company:"NA",
}
console.log(obj)
// !2)READ
//THERE ARE 2 WAYS TO READ
//1) using dot operator
console.log(obj.fname )//john
console.log(obj.degree)  //ud
//2) using square brackets
let x="lname"
console.log(obj["fname"])
console.log(obj[x]);

//for in
for (let i in obj)
{
  console.log(obj[i]);
} /*
for(let i in obj){
  console.log(i)
}
//! 3)UPDATE
obj.company="TCS"
console.log(obj)
//ADD NEW KEY 
obj.salary=399999
console.log(obj);
//! 4) DELETE
delete obj.salary
*/
//! OBJECT METHODS
let obj={
  id:1,
  ename:
  "John doe",
};

//! 1) Object.keys()
let keys=Object.keys(obj)
console.log(keys);  //["id", "ename"]

//! 2) Object.values()
let values=Object.values(obj)
console.log(values);  //["1", "john doe"]
//! 3) Object.entries()
let keyAndVAlue=Object.entries(obj)
console.log( keyAndVAlue); ///[["id",1] "ename","john doe"]]
//! 4) Object.fromEntries()
let newObj=Object.fromEntries(keyAndVAlue)
console.log(newObj); //{id:1, ename:'John Doe}

let obj2={
  id:2,
  name:{
    firstName:"Jame",
    lastName:"ioe",
  },
  hobbies:["coding","singing","dancing"],
  address:{
    city:"Noida",
    state:"UP"
  },
};
console.log(obj2.name.firstName);
console.log(obj2.hobbies[0]);
console.log(obj2.address.state);

