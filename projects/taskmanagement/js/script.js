class Task{
    title
    description
    priority
    status
    createTaskApi = "http://localhost:3000/tasks"
    deleteTaskApi = "http://localhost:3000/tasks/"

    async createTask(task, modal){
        const result = await axios.post(this.createTaskApi, task);
        
        if(result.status === 200 || result.status === 201){
            Swal.fire({
                title: 'Successfully Created',
                icon: 'success',
                confirmButtonText: 'OK'
            })
            modal.close();
            this.getTasks();
        }else{
            alert("Failed To Create Task!");
        }
    }

    async getTasks(){
        const result = await axios.get(this.createTaskApi);
        this.#renderTasks(result.data);
    }

    #renderTasks(tasks){
        let tasksList = document.getElementById('taskList');
        tasksList.innerHTML = '';

        tasks.map(task => {
            tasksList.innerHTML += `
                <div class="task-card">
                    <h3>${task.title}</h3>

                    <p>
                        ${task.description}
                    </p>

                    <div class="task-meta">
                        <span class="badge priority-high">
                            ${task.priority}
                        </span>

                        <span class="badge status-in-progress">
                            ${task.status}
                        </span>
                    </div>

                    <div class="task-actions">
                        <button class="edit-btn">
                            Edit
                        </button>

                        <button class="delete-btn" onclick="deleteTask('${task.id}')">
                            Delete
                        </button>
                    </div>
                </div>
            `
        });
    }

    async deleteTask(id){
        const result = await axios.delete(this.deleteTaskApi + id);
        this.getTasks();
    }
}
class Modal{
    constructor(id){
        this.id = id;
    }
    open(){
        document.getElementById(this.id).style.display = 'flex';
    }
    close(){
        document.getElementById(this.id).style.display = 'none';
    }
}

let task = new Task();

// Create Modal
let createModal = new Modal('createTaskModal');
let createOpenModalBtn = document.getElementById('createModalBtn')
createOpenModalBtn.addEventListener('click', e => {
    createModal.open();
})
let createCloseModalBtn = document.getElementById('createModalClose');
createCloseModalBtn.addEventListener('click', e => {
    createModal.close();
})
let createCancelModalBtn = document.getElementById('createCancelBtn');
createCancelModalBtn.addEventListener('click', e => {
    createModal.close();
})

let createTaskForm = document.getElementById('createTaskForm');
createTaskForm.addEventListener('submit', e => {
    e.preventDefault();

    let title = document.getElementById('createTitle').value;
    let description = document.getElementById('createDescription').value;
    let priority = document.getElementById('createPriority').value;
    let status = document.getElementById('createStatus').value;

    let data = {
        title,
        description,
        priority,
        status
    }

    let task = new Task();
    task.createTask(data, createModal)
})

const deleteTask = id => {
    task.deleteTask(id);    
}
window.onload = () => {
    task.getTasks();    
}