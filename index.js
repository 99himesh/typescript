"use strict";
// let a:number=10;
// let city:String="kolkata"
// let aab=10;
// let b:String="Hellow"
// let c:number=2000
// let d:number=3000
Object.defineProperty(exports, "__esModule", { value: true });
// // function printName(name:String,age:number){
// //      console.log(name,age);
// // }
// // printName("himesh",12)
// type typeOfab=String |number
function todoApp() {
    const input = document.getElementById("todos-text");
    const value = input.value;
    let todo = JSON.parse(localStorage.getItem("todos") || "[]");
    todo.push(value);
    localStorage.setItem("todos", JSON.stringify(todo));
    console.log(todo, "fjbjhfvjh");
}
function showTodo() {
    let todo = JSON.parse(localStorage.getItem("todos") || "[]");
    console.log(todo);
    const output = document.getElementById("output");
    output.innerHTML = todo.join(", ", `<button></button>`);
}
//# sourceMappingURL=index.js.map