// Navbar Toggle

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Hero Button

function showMessage(){
    alert("Welcome to the Final Capstone Project!");
}

// ==========================
// TO-DO APP WITH LOCAL STORAGE
// ==========================

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = function(){
    loadTasks();
    displayProducts();
};

function addTask(){

    if(taskInput.value === ""){
        alert("Please enter task");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(taskInput.value);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    loadTasks();
}

function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || "";

    taskList.innerHTML = "";

    tasks.forEach((task,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
            ${task}
            <button onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

function deleteTask(index){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks.splice(index,1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    loadTasks();
}

// ==========================
// PRODUCT LISTING
// ==========================

const products = [

    {
        name:"Laptop",
        category:"electronics",
        price:50000,
        image:"https://picsum.photos/300/200?1"
    },

    {
        name:"Headphones",
        category:"electronics",
        price:2000,
        image:"https://picsum.photos/300/200?2"
    },

    {
        name:"T-Shirt",
        category:"fashion",
        price:800,
        image:"https://picsum.photos/300/200?3"
    },

    {
        name:"Shoes",
        category:"fashion",
        price:3000,
        image:"https://picsum.photos/300/200?4"
    }
];

function displayProducts(){

    const category =
        document.getElementById("filterCategory").value;

    const sort =
        document.getElementById("sortPrice").value;

    let filteredProducts = [...products];

    // Filter

    if(category !== "all"){

        filteredProducts =
            filteredProducts.filter(product =>
                product.category === category
            );
    }

    // Sort

    if(sort === "low"){

        filteredProducts.sort((a,b)=>
            a.price - b.price
        );
    }

    if(sort === "high"){

        filteredProducts.sort((a,b)=>
            b.price - a.price
        );
    }

    const productGrid =
        document.getElementById("productGrid");

    productGrid.innerHTML = "";

    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" loading="lazy">

            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p>Price: ₹${product.price}</p>
        `;

        productGrid.appendChild(card);
    });
}

// Contact Form

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

    form.reset();
});