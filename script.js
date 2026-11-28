const todoCol = document.querySelector("#t1");
const progressCol = document.querySelector("#t2");
const doneCol = document.querySelector("#t3");
const newTaskbtn = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const addTaskbtn = document.querySelector("#btn");
const bg = document.querySelector(".bg");
const inputTitle = document.querySelector("#title");
const text = document.querySelector("#text");

let taskData = {};

if(localStorage.getItem("tasks")){
    // access and covert data in obj format
    let taskData = JSON.parse(localStorage.getItem("tasks")) || {};

for (const col in taskData) {
    const column = document.querySelector(`#${col}`);
    const heading = column.querySelector(".heading");

    taskData[col].forEach(task => {
        const div = document.createElement("div");

        div.classList.add("task");
        div.setAttribute("draggable", true);

        div.innerHTML = `
            <h2>${task.title}</h2>
            <p>${task.desc}</p>
            <button>Delete</button>
        `;

        heading.appendChild(div);

        div.addEventListener("drag", () => {
            dragElement = div;
        });
    });
    const tasks = column.querySelectorAll(".task");
    const count = column.querySelector(".right");
    count.innerText = tasks.length;
    column.querySelector(".right").innerText = taskData[col].length;
}
}

//Drag n drop functionality
const tasks = document.querySelectorAll(".task");
let dragElement = null;

tasks.forEach(task => {
    task.addEventListener("drag", (evt) =>{
        dragElement = task;
    })
});

const dragEvent = (column) =>{
    column.addEventListener("dragenter", (evt) =>{
        evt.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", (evt) =>{
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", (evt) =>{
        evt.preventDefault();
    })

    column.addEventListener("drop" , (evt) =>{
        evt.preventDefault();

        const head = column.querySelector(".heading");
        head.appendChild(dragElement);
        column.classList.remove("hover-over");

        [todoCol,progressCol,doneCol].forEach(col =>{
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");
            taskData[col.id ] = Array.from(tasks).map( t => {
                return {
                    title : t.querySelector("h2").innerText,
                    desc : t.querySelector("p").innerText
                }
            })
            localStorage.setItem("tasks", JSON.stringify(taskData) );
            count.innerText = tasks.length;
        })
        
    })
}
dragEvent(todoCol);
dragEvent(progressCol);
dragEvent(doneCol);

newTaskbtn.addEventListener("click", (evt)=>{
    modal.classList.toggle("active");
})
bg.addEventListener("click", (evt)=>{
    modal.classList.remove("active");
})
addTaskbtn.addEventListener("click", (evt) =>{
    evt.preventDefault();
    modal.classList.toggle("active");

    const inputTitle = document.querySelector("#title");
    const text = document.querySelector("#text");
    console.log("Title:", inputTitle.value);
    console.log("Description:", text.value); 

    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", true);

    div.innerHTML =`<h2>${inputTitle.value}</h2> <p>${text.value}</p> <button>Delete</button>`;
    const heading = document.querySelector(".heading");
    heading.appendChild(div);
    
    [todoCol,progressCol,doneCol].forEach(col =>{
            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            taskData[col.id ] = Array.from(tasks).map( t => {
                return {
                    title : t.querySelector("h2").innerText,
                    desc : t.querySelector("p").innerText
                }
            })
            localStorage.setItem("tasks", JSON.stringify(taskData) );
            count.innerText = tasks.length;
        })
        
    div.addEventListener("drag", (evt) =>{
        dragElement = div;
    })
     // Clear input fields
    inputTitle.value = "";
    text.value = "";
    modal.classList.remove("active");
})

// Delete task feature
const board = document.querySelector(".board");
board.addEventListener("click", (evt) => {

    if (evt.target.matches(".task button")) {

        const task = evt.target.closest(".task");

        task.remove();

        // Update localStorage and task counts
        [todoCol, progressCol, doneCol].forEach(col => {

            const tasks = col.querySelectorAll(".task");
            const count = col.querySelector(".right");

            taskData[col.id] = Array.from(tasks).map(t => {
                return {
                    title: t.querySelector("h2").innerText,
                    desc: t.querySelector("p").innerText
                };
            });

            count.innerText = tasks.length;
        });

        localStorage.setItem("tasks", JSON.stringify(taskData));
    }
});