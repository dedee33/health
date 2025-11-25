const pro1 = document.getElementById("pro1");
  const pro2 = document.getElementById("pro2")

document.querySelectorAll(".del").forEach(icon => {
        icon.addEventListener("click",async(e) => {
            let row = e.target.closest(".patient-row");
          const firstname = row.dataset.firstname;
          const surname = row.dataset.surname;
          const phone = row.dataset.phone;
      // Optional: confirm deletion
      if(!confirm(`Delete patient ${firstname} ${surname}?`)) return; 
      try {
        const res = await fetch('/patients/delete', {
          method: 'POST', // could also be DELETE
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ firstname, surname, phone })
        });

        const data = await res.json();
        if(data.success) {
          window.location.reload()
          row.remove();
        } else {
          alert('Failed to delete patient');
        }
      } catch(err) {
        console.error(err);
        alert('Error deleting patient');
      }
        });})
        

document.querySelectorAll(".note-view").forEach(icon => {
        icon.addEventListener("click", (e) => {
            let row = e.target.closest(".notification-row");
               let info = `
                   <p class="kill"><b>Name:</b> <span>${row.dataset.firstname} ${row.dataset.surname}</span></p><br>
                   <p class="kill"><b>Phone:</b> <span>${row.dataset.phone}</span></p><br>
                   <p class="kill"><b>DOB:</b> <span>${row.dataset.dob}</span></p><br>
                   <p class="kill"><b>Gender: </b> <span>${row.dataset.gender}</span></p><br>
                   <p class="kill"><b>Patient ID:</b>  <span>${row.dataset.id}</span></p><br>
               `
                let info2 =  `
                    <p class="kill"><b>City:</b>  <span>${row.dataset.city ?? null}</span></p><br>
                    <p class="kill"><b>Emergency Name:</b>  <span>${row.dataset.emname}</span></p><br>
                    <p class="kill"><b>Emergency Phone:</b>  <span>${row.dataset.emphone}</span></p><br>
                    <p class="kill"><b>Date Registered:</b>  <span>${row.dataset.date}</span></p><br>
                    <p class="kill"><b>Time Registered:</b>  <span>${row.dataset.time}</span></p>`
            ;

            pro1.innerHTML = info;
            pro2.innerHTML = info2;
            popover.style.transform = "scale(1)";
            content.style.filter = "blur(5px)"
        });})


document.querySelectorAll(".view-app").forEach(icon => {
        icon.addEventListener("click", (e) => {
            let row = e.target.closest(".appointment-row");
               let info = `
                   <p class="kill"><b>Name:</b> <span>${row.dataset.firstname} ${row.dataset.surname}</span></p><br>
                   <p class="kill"><b>Phone:</b> <span>${row.dataset.phone}</span></p><br>
                   <p class="kill"><b>DOB:</b> <span>${row.dataset.dob}</span></p><br>
                   <p class="kill"><b>Gender: </b> <span>${row.dataset.gender}</span></p><br>
                   <p class="kill"><b>Patient ID:</b>  <span>${row.dataset.id}</span></p><br>
               `
                let info2 =  `
                    <p class="kill"><b>City:</b>  <span>${row.dataset.city ?? null}</span></p><br>
                    <p class="kill"><b>Appointment Type:</b>  <span>${row.dataset.type}</span></p><br>
                    <p class="kill"><b>Department:</b>  <span>${row.dataset.dep}</span></p><br>
                   <p class="kill"><b>Appointment Date :</b>  <span>${row.dataset.date}</span></p><br>
                    <p class="kill"><b>Appointment Time:</b>  <span>${row.dataset.time}</span></p>`
            ;

            pro1.innerHTML = info;
            pro2.innerHTML = info2;
            popover.style.transform = "scale(1)";
            content.style.filter = "blur(5px)"
        });})




document.querySelectorAll(".bi-eye").forEach(icon => {
        icon.addEventListener("click", (e) => {
            let row = e.target.closest(".patient-row");
               let info = `
                   <p class="kill"><b>Name:</b> <span>${row.dataset.firstname} ${row.dataset.surname}</span></p><br>
                   <p class="kill"><b>Phone:</b> <span>${row.dataset.phone}</span></p><br>
                   <p class="kill"><b>DOB:</b> <span>${row.dataset.dob}</span></p><br>
                   <p class="kill"><b>Gender: </b> <span>${row.dataset.gender}</span></p><br>
                   <p class="kill"><b>Patient ID:</b>  <span>${row.dataset.id}</span></p><br>
               `
               let info2 =  `
                <p class="kill"><b>City:</b>  <span>${row.dataset.town ?? null}</span></p><br>
                <p class="kill"><b>Emergency Name:</b>  <span>${row.dataset.emname}</span></p><br>
                <p class="kill"><b>Emergency Phone:</b>  <span>${row.dataset.emphone}</span></p><br>
                <p class="kill"><b>Date Registered:</b>  <span>${row.dataset.date}</span></p><br>
                <p class="kill"><b>Time Registered:</b>  <span>${row.dataset.time}</span></p>`
            ;

            pro1.innerHTML = info;
            pro2.innerHTML = info2;
            popover.style.transform = "scale(1)";
            content.style.filter = "blur(5px)"
        });})


        closePop.onclick = ()=>{
            popover.style.transform = "scale(0)";
            content.style.filter = "blur(0)"

        }