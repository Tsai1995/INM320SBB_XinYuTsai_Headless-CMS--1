//Headless CMS
//async
async function getData() {
const response = await fetch('/assets/data/content.json');
const data = await response.json();

//info card *2
//unresolved tickets
const unresolvedBox = document.getElementById('unresolvedList');

data.unresolvedList.forEach(item => {
  const row = document.createElement('div');
  row.classList.add('panel-item');

  row.innerHTML = `
    <p>${item.label}</p>
    <div class="value">${item.value}</div>
  `;

  unresolvedBox.appendChild(row);
});

//task section 
const taskSection = document.getElementById('taskList');

data.tasks.forEach(task => {
  const taskItem = document.createElement('div');
  taskItem.classList.add(
    'panel-item',
    'task-item',
    'd-flex',
    'justify-content-between',
    'align-items-center'
  );

  taskItem.innerHTML = `
    <div class="task-left d-flex align-items-center gap-2">
      <input type="checkbox">
      <p class="m-2">${task.text}</p>
    </div>

    <span class="badge ${task.tag}">
      ${task.tag.toUpperCase()}
    </span>

  `;

  taskSection.appendChild(taskItem);
});

//populate other sections of the site from json 

//top card
const topCardbox = document.getElementById('topCards');
data.topCards.forEach(Card =>{
  const col = document.createElement('div');
  col.classList.add('col-6', 'col-md-3');

  col.innerHTML =`
  <div class=card p-3 text-center'>
    <p>${Card.title}</p>
    <h2>${Card.value}</h2>
  </div>
  `;
  topCardbox.appendChild(col);
});

//use another forEach
//Chart Right

const statsBox = document.getElementById('statsList');

data.stats.forEach(stat => {
  const col = document.createElement('div');
  col.classList.add('col-6', 'row-item', 'text-center');

  col.innerHTML = `
    <p>${stat.label}</p>
    <h4>${stat.value}</h4>
  `;

  statsBox.appendChild(col);
});


console.log(data);



}
getData();


// Chart

const ctx = document.getElementById('myChart');

const labels = Array.from({ length: 22 }, (_, i) => String(i + 1).toString());

const todayData = [10, 14, 20, 26, 34, 42, 50, 46, 40, 36, 30, 28, 26, 30, 38, 46, 52, 48, 40, 30, 20, 12];
const yesterdayData = [8, 10, 12, 14, 18, 22, 26, 24, 22, 20, 18, 17, 18, 20, 22, 25, 28, 26, 24, 20, 16, 12];

new Chart(ctx, {
  type: 'line',
  data: {
    labels,
    datasets: [
      {
        label: "Today",
        data: todayData,
        borderColor: "#3B82F6",          
        borderWidth: 3,                  
        tension: 0.75,                    
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "#3B82F6",
        pointHoverBorderColor: "#fff",
        pointHoverBorderWidth: 2
                  
      },
      {
        label: "Yesterday",
        data: yesterdayData,
        borderColor: "rgba(0,0,0,0.25)", 
        borderWidth: 2,
        tension: 0.75,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointHoverBackgroundColor: "rgba(0,0,0,0.35)",
        pointHoverBorderColor: "#fff",
        pointHoverBorderWidth: 2

      }
    ]
  },

  options: {
    responsive: true,
    maintainAspectRatio: false,
    
    interaction: {
      mode: 'nearest',
      intersect: false
    },
   

    plugins: {
      legend: { 
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: false,       
          boxWidth: 15,            
          boxHeight: 0.5,            
          borderRadius: 0,                
          padding: 40,
        }
      },
      tooltip: { 
        enabled: true,
        backgroundColor: "#fff",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        bodyColor: "#374151",
        bodyFont: { size: 14, weight: "bold" },
        displayColors: false
 
      }
    },

    scales: {
      x: {
        ticks: { 
          color: "#9ca3af", 
          autoSkip: true,
          maxRotation: 0,
        },    
        grid: {
          display: false,              
        },
        border: { display: false },
      },
      y: {
        position: 'right',
        min: 0,
        max: 60,
        ticks: {
          stepSize: 10,                
          color: "#9ca3af",
        },
        grid: {
          display: true,
          color: "rgba(0,0,0,0.06)",   
          drawBorder: false
        },
        border: { display: false }
      }
    },

  }
});

//Tasks box 
// //add new task and have the tage

document.querySelectorAll(".dropdown-item").forEach(item => {
  item.addEventListener("click", function () {

    const selectedTag = this.dataset.tag;
    const value = document.getElementById("newTask").value.trim() || "New Task";

    const container = document.querySelector(".tasks-box");

    const tagLabel = {
      urgent: '<span class="badge urgent">URGENT</span>',
      new: '<span class="badge new">NEW</span>',
      default: '<span class="badge default">DEFAULT</span>'
    };

    const div = document.createElement("div");
    div.classList.add("panel-item", "task-item",
      "d-flex", "justify-content-between", "align-items-center");

    div.innerHTML = `
      <div class="task-left d-flex align-items-center gap-2">
          <input type="checkbox">
          <p class="m-0 fw-normal">${value}</p>
      </div>
      ${tagLabel[selectedTag]}
    `;

    container.appendChild(div);
    document.getElementById("newTask").value = "";
  });
});

//task editable
//  click to edit 
document.addEventListener("dblclick", function (e) {
  if (e.target.matches(".task-left p")) {
      const h5 = e.target;
      const currentText = h5.textContent;

      // Create input field
      const input = document.createElement("input");
      input.type = "text";
      input.value = currentText;
      input.classList.add("edit-input");

      // Replace p with input
      h5.replaceWith(input);
      input.focus();

      // Save on blur
      input.addEventListener("blur", function () {
        const newP = document.createElement("p");
        newP.classList.add("m-0", "fw-normal");
        newP.textContent = input.value.trim() || currentText;
        input.replaceWith(newP);
      });

      // Enter key to save
      input.addEventListener("keydown", function (event) {
          if (event.key === "Enter") input.blur();
      });
  }
});

// Checkbox complete and using strike-through animation
document.addEventListener("change", function (e) {
  if (e.target.matches('.task-item input[type="checkbox"]')) {
      const taskLeft = e.target.closest(".task-item").querySelector(".task-left");

      if (e.target.checked) {
        taskLeft.classList.add("completed");
      } else {
        taskLeft.classList.remove("completed");
      }
  }
});


// Checkbox default

document.querySelectorAll('.task-item input[type="checkbox"]').forEach(cb => {
    if (cb.checked) {
        const taskLeft = cb.closest(".task-item").querySelector(".task-left");
        taskLeft.classList.add("completed");
    }
});



