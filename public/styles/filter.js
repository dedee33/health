const patientsearch = document.querySelector('.patient-search')
const appointmentsearch = document.querySelector('.appointment-search')
const patientsearchmob = document.querySelector('.patient-search-mobile')
const appointmentsearchmob = document.querySelector('.appointment-search-mobile')
const notificationsearchmob = document.querySelector('.notification-search-mobile')
const notificationsearch = document.querySelector('.notification-search')
const historysearch = document.querySelector('.history-search')
const historysearchmob = document.querySelector('.history-search-mobile')
const patientContainer = document.querySelector(".patient-cont");
const notificationContainer = document.querySelector(".notification-cont");
const content = document.getElementById("cunt")
const popover = document.getElementById("popover");
const closePop = document.getElementById("close-pop");
const form = document.querySelector(".formbody");
const form2 = document.querySelector(".formbodyz");
const socket = io();



socket.on("new-patient", (patient) => {
        const index = patientContainer.children.length;
        const rowHTML = createPatient(patient, index);
        patientContainer.insertAdjacentHTML("afterbegin", rowHTML)
})

socket.on("new-notification", (patient) => {
        const index = notificationContainer.children.length;
        const rowHTML = createAlert(patient, index);
        notificationContainer.insertAdjacentHTML("afterbegin", rowHTML)
})


const createPatient = (patient,index) => {
    return `
      <div class="container row patient-${index} patient-row" id="rill" 
             data-name="${patient.firstname}" 
             data-id="PT-25-O${index}" 
             data-dob="${patient.dob}" 
             data-phone="${patient.phone}" 
             data-gender="${patient.gender}">
             
             <p class="col-2" id="data">${patient.firstname} ${patient.surname}</p>
             <p class="col-2" id="data">PT-25-O${index}</p>
             <p class="col-2" id="data">${patient.dob}</p>
             <p class="col-2" id="data">${patient.phone}</p>
             <p class="col-2" id="data">${patient.gender}</p>
             <p class="col-2" id="data">
                <span class="bi bi-eye view"></span> 
                <span class="bi bi-trash3-fill del view"></span>
             </p>
        </div>
        `
}

const createAlert = (patient,index) => {
    return `
      <div class="container row patient-${index} patient-row" id="rill" 
             data-name="${patient.firstname}" 
             data-id="PT-25-O${index}" 
             data-dob="${patient.dob}" 
             data-phone="${patient.phone}" 
             data-gender="${patient.gender}">
             
             <p class="col-3" id="data">${patient.firstname}</p>
             <p class="col-3" id="data">${patient.date}</p>
             <p class="col-3" id="data">${patient.time}</p>
             <p class="col-3" id="data">
                <span class="bi bi-eye view"></span> 
                <span class="bi bi-trash3-fill del view"></span>
             </p>
        </div>
        `
}


form.addEventListener("submit", async (e) => {
    e.preventDefault(); // prevent page reload
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    await fetch("/new/patient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });
    form.reset();
    alert("Patient added successfully!");
});



patientsearch.addEventListener("input",()=>{
    const term = patientsearch.value.toLowerCase()
    document.querySelectorAll(".patient-row").forEach(row => {
        const name  = row.dataset.firstname.toLowerCase();
        const pid   = row.dataset.id.toLowerCase();
        const phone = row.dataset.phone.toLowerCase();
        // Show row if any field matches
        if (name.includes(term) || pid.includes(term) || phone.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})




appointmentsearch.addEventListener("input",()=>{
    const term = appointmentsearch.value.toLowerCase()
    document.querySelectorAll(".appointment-row").forEach(row => {
        const name  = row.dataset.name.toLowerCase();
        const pid   = row.dataset.id.toLowerCase();
        const phone = row.dataset.phone.toLowerCase();
        // Show row if any field matches
        if (name.includes(term) || pid.includes(term) || phone.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})




patientsearchmob.addEventListener("input",()=>{
    const term = patientsearchmob.value.toLowerCase()
    document.querySelectorAll(".patient-row-mobile").forEach(row => {
        const name  = row.dataset.firstname.toLowerCase();
        const phone = row.dataset.phone.toLowerCase();
        const surname = row.dataset.surname.toLowerCase();        
        // Show row if any field matches
        if (name.includes(term) || phone.includes(term) || surname.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})



appointmentsearchmob.addEventListener("input",()=>{
    const term = appointmentsearchmob.value.toLowerCase()
    document.querySelectorAll(".appointment-row-mobile").forEach(row => {
        const name  = row.dataset.name.toLowerCase();
        const pid   = row.dataset.id.toLowerCase();
        const phone = row.dataset.phone.toLowerCase();
        // Show row if any field matches
        if (name.includes(term) || pid.includes(term) || phone.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})


historysearchmob.addEventListener("input",()=>{
    const term = historysearchmob.value.toLowerCase()
    document.querySelectorAll(".history-row-mobile").forEach(row => {
        const name  = row.dataset.name.toLowerCase();
        const pid   = row.dataset.id.toLowerCase();
        const phone = row.dataset.phone.toLowerCase();
        // Show row if any field matches
        if (name.includes(term) || pid.includes(term) || phone.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})



historysearch.addEventListener("input",()=>{
    const term = historysearch.value.toLowerCase()
    document.querySelectorAll(".history-row").forEach(row => {
        const name  = row.dataset.name.toLowerCase();
        const pid   = row.dataset.id.toLowerCase();
        const phone = row.dataset.phone.toLowerCase();
        // Show row if any field matches
        if (name.includes(term) || pid.includes(term) || phone.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})




notificationsearchmob.addEventListener("input",()=>{
    const term = notificationsearchmob.value.toLowerCase()
    document.querySelectorAll(".notification-row-mobile").forEach(row => {
        const name  = row.dataset.name.toLowerCase();
        const pid   = row.dataset.id.toLowerCase();
        const phone = row.dataset.phone.toLowerCase();
        // Show row if any field matches
        if (name.includes(term) || pid.includes(term) || phone.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})


notificationsearch.addEventListener("input",()=>{
    const term = notificationsearch.value.toLowerCase()
    document.querySelectorAll(".notification-row").forEach(row => {
        const name  = row.dataset.firstname.toLowerCase();
        const pid   = row.dataset.time.toLowerCase();
        const phone = row.dataset.surname.toLowerCase();
        // Show row if any field matches
        if (name.includes(term) || pid.includes(term) || phone.includes(term)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
})