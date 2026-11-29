let input = document.getElementById("todo-input")
let btn = document.getElementById("add-btn")
let todolist = document.getElementById("todo-list")

btn.addEventListener("click" , () =>{

let taskText = input.value.trim();
if(taskText !== "") {
    const li = document.createElement("li") ;
    li.textContent = taskText ;
    todolist.appendChild(li)
    input.value = "" ;
}else {
    alert("Fill in the Blank !")
}

})