const express = require('express')
const path = require('path')
const fs = require('fs')
const ejs = require('ejs')
const app = express()
const http = require("http")
const {Server} = require("socket.io");
const { type } = require('os')
const server = http.createServer(app)
const io = new Server(server);
let patients 
let Appointments
let Notifications = []
let History = []

if(fs.existsSync("patients.json")){
    let data = fs.readFileSync("patients.json","utf-8")
    patients = JSON.parse(data)
}else{
    patients = []
}


if(fs.existsSync("appointments.json")){
    let data = fs.readFileSync("appointments.json","utf-8")
    Appointments = JSON.parse(data)
}else{
    Appointments = []
}
       

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use((req, res, next) => {
    req.io = io;
    next();
       });
app.set('view engine',"ejs")
app.set('views',path.join(__dirname,"views"))
app.use(express.static(path.join(__dirname,"public")))
app.get("/",(req,res)=>{
    res.redirect("/staff/login")
      })

app.post("/new/appointment",(req,res)=>{
    let patient = {
            id: Date.now().toString(),
            firstname: req.body.firstname,
            surname: req.body.surname,
            dob: req.body.dob,
            phone: req.body.phone,
            gender: req.body.gender,
            city: req.body.county,
            type: req.body["app-type"],
            dep: req.body.department,
            date :  req.body["app-date"],
            time: req.body["app-time"]
             }

             console.log(JSON.stringify(patient,null,2))
             Appointments.unshift(patient);
             Notifications.unshift(patient);
             res.redirect("/staff/login")
             fs.writeFileSync("appointments.json",JSON.stringify(patients,null,2))


})

app.post("/new/patient",(req,res)=>{
    let patient = {
            id: Date.now().toString(),
            firstname: req.body.firstname,
            surname: req.body.surname,
            dob: req.body.dob,
            phone: req.body.phone,
            gender: req.body.gender,
            city: req.body.county,
            town : req.body.town,
            emname: req.body.emcontact,
            emphone: req.body.emphone,
            date : new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString()
             }

    let notification = {
            id: Date.now().toString(),
            firstname: req.body.firstname,
            surname: req.body.surname,
            dob: req.body.dob,
            phone: req.body.phone,
            gender: req.body.gender,
            city: req.body.county,
            town : req.body.town,
            emname: req.body.emcontact,
            emphone: req.body.emphone,
            date : new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString()
         }         

        console.log(JSON.stringify(patient,null,2))
        Notifications.unshift(notification);
        patients.push(patient);
        fs.writeFileSync("patients.json",JSON.stringify(patients,null,2))
        req.io.emit("new-patient", patient);
        req.io.emit("new-notification", notification);
        res.redirect("/staff/login")
})


app.post("/patients/delete", (req, res) => {
       const { firstname, surname, phone } = req.body;
        let history = patients.filter(p => (p.firstname === firstname &&  p.phone === phone));
        patients = patients.filter(p => !(p.firstname === firstname &&  p.phone === phone));
        fs.writeFileSync("patients.json", JSON.stringify(patients, null, 2));
        res.json({ success: true });
        const deletionTime = new Date();
        history = history.map(p => ({
                    ...p,
                    date: deletionTime.toLocaleDateString(),
                    time: deletionTime.toLocaleTimeString()
    }));
        History.unshift(...history);
}) 

app.get("/staff/login",(req,res)=>{
    setTimeout(()=>{
    res.render(`index`)
    },2000)
}) 

app.post("/admin/login",(req,res)=>{
    const {username, pass} = req.body
    console.log(username,pass)
    res.redirect("/admin/panel")
})

app.get("/admin/panel",(req,res)=>{
    res.render('main',{patients,Appointments,Notifications,History})
})


server.listen(5000,()=>{
    console.log(`Server is running at : http://localhost:5000`)
})