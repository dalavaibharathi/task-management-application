let users = JSON.parse(localStorage.getItem("users")) || [];

if(localStorage.getItem("currentUser")){
    showDashboard();
}

function register(){

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let username = document.getElementById("regUsername").value;
    let password = document.getElementById("regPassword").value;

    if(!name || !email || !username || !password){
        alert("Fill all fields");
        return;
    }

    let exists = users.find(user => user.username === username);

    if(exists){
        alert("Username already exists");
        return;
    }

    users.push({
        name,
        email,
        username,
        password,
        tasks:[]
    });

    localStorage.setItem("users",JSON.stringify(users));

    alert("Registration Successful");
}

function login(){

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let user = users.find(
        user => user.username === username &&
        user.password === password
    );

    if(!user){
        alert("Incorrect Username or Password");
        return;
    }

    localStorage.setItem("currentUser",username);

    showDashboard();
}

function forgotPassword(){

    let username = prompt("Enter Username");

    let user = users.find(user => user.username === username);

    if(!user){
        alert("User not found");
        return;
    }

    alert("Password: " + user.password);
}

function showDashboard(){

    document.getElementById("authBox").style.display = "none";

    document.getElementById("dashboard").style.display = "block";

    let username = localStorage.getItem("currentUser");

    let user = users.find(user => user.username === username);

    document.getElementById("userInfo").innerHTML =
    `Welcome ${user.name} (${user.email})`;

    loadTasks();
}

function addTask(){

    let title = document.getElementById("taskTitle").value;

    let desc = document.getElementById("taskDesc").value;

    let priority = document.getElementById("priority").value;

    let dueDate = document.getElementById("dueDate").value;

    let progress = document.getElementById("progress").value;

    if(!title || !desc || !dueDate || progress === ""){
        alert("Fill all fields");
        return;
    }

    let username = localStorage.getItem("currentUser");

    users = users.map(user => {

        if(user.username === username){

            user.tasks.push({
                id:Date.now(),
                title,
                desc,
                priority,
                dueDate,
                progress
            });
        }

        return user;
    });

    localStorage.setItem("users",JSON.stringify(users));

    loadTasks();

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("progress").value = "";
}

function loadTasks(){

    let username = localStorage.getItem("currentUser");

    let user = users.find(user => user.username === username);

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    user.tasks.forEach(task => {

        taskList.innerHTML += `

        <div class="task-card ${task.priority}">

            <h2>${task.title}</h2>

            <p><strong>Description:</strong> ${task.desc}</p>

            <p><strong>Priority:</strong> ${task.priority}</p>

            <p><strong>Due Date:</strong> ${task.dueDate}</p>

            <div class="progress-container">

                <div class="circle"
                style="--progress:${task.progress}">
                </div>

                <div class="progress-value">
                    ${task.progress}%
                </div>

            </div>

            <div class="task-actions">

                <button class="edit-btn"
                onclick="updateProgress(${task.id})">
                Update
                </button>

                <button class="delete-btn"
                onclick="deleteTask(${task.id})">
                Delete
                </button>

            </div>

        </div>
        `;
    });
}

function updateProgress(id){

    let newProgress = prompt("Enter New Progress %");

    if(newProgress < 0 || newProgress > 100){
        alert("Enter between 0 and 100");
        return;
    }

    let username = localStorage.getItem("currentUser");

    users = users.map(user => {

        if(user.username === username){

            user.tasks = user.tasks.map(task => {

                if(task.id === id){
                    task.progress = newProgress;
                }

                return task;
            });
        }

        return user;
    });

    localStorage.setItem("users",JSON.stringify(users));

    loadTasks();
}

function deleteTask(id){

    let username = localStorage.getItem("currentUser");

    users = users.map(user => {

        if(user.username === username){

            user.tasks = user.tasks.filter(
                task => task.id !== id
            );
        }

        return user;
    });

    localStorage.setItem("users",JSON.stringify(users));

    loadTasks();
}

function logout(){

    localStorage.removeItem("currentUser");

    location.reload();
}