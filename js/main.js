// -Browser only
// -built in functions and logics

// let a= 12;
// let name = "ram";
// const fruit = "apple";

// null (kei pani xaina), undefined(no value) , notdefined(not declared)
// || => or, &&=> and

// object
// const user ={
//     name: "ram",
//     email: "ram123@gmail.com",
//     age:  12,
//     jobs:[
//         {name: "manager", hrs:5,location:"ktm"},
//         {name:"dev",hrs:10},
//         {name:"tester", hrs:2}
//     ],
//     getLocation: function (){
//         console.log("Your loaction is kathmandu");
//         console.log(this);               //points user
//     },
// };
// user.getLocation();


// // // console.log(user.name);
// // console.log(user.jobs[1]);
// const {name,email,age,jobs}= user   


// destructuring array
// const user1 = ["ram", "usa"];
// const [naam, location]= user1   // const name = user[0]; ko short cut


// null coalescing
// const value = null || "ram";
// isLoggedin=false;
// const value1= isLoggedin || "hari";

getName("abc@gmail.com","ram");

function getName(email,age){
    console.log(arguments);
};





// // arrow function
// const getName= () => {

// }