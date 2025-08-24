let display = document.getElementById('card')
let inp_Name = document.getElementById('name')
let email = document.getElementById('email')
let password = document.getElementById('password')
let number = document.getElementById('number')
let course = document.getElementById('course')
let date = document.getElementById('date')

function add() {

    display.innerHTML += `<div class = "box">
    <div>Name: <span>${inp_Name.value}</span></div>
    <div>Email: <span>${email.value}</span></div>
    <div>Password: <span>${password.value}</span></div>
    <div>Number: <span>${number.value}</span></div>
    <div>Course Name: <span>${course.value}</span></div>
    <div>Date of Birth: <span>${date.value}</span></div>
    </div>`

    inp_Name.value =""
    email.value =""
    password.value =""
    number.value =""
    course.value =""
    date.value =""
}