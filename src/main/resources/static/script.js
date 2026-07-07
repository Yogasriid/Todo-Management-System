const API = "http://localhost:8087/api/todos";

loadTodos();

function loadTodos(){

    fetch(API)
    .then(res => res.json())
    .then(data=>{

        let list=document.getElementById("todoList");
        list.innerHTML="";

        data.forEach(todo=>{

            list.innerHTML += `
            <li>
                ${todo.title}
                <button onclick="deleteTodo(${todo.id})">
                Delete
                </button>
            </li>
            `;

        });

    });

}

function addTodo(){

    let title=document.getElementById("title").value;

    fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            title:title,
            completed:false
        })
    })
    .then(()=>{
        document.getElementById("title").value="";
        loadTodos();
    });

}

function deleteTodo(id){

    fetch(API+"/"+id,{
        method:"DELETE"
    })
    .then(()=>{
        loadTodos();
    });

}