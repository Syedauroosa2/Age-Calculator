let btn =document.getElementById('btn');
let date= document.getElementById('birthDate');
let birthday= document.getElementById('birthday');
let para = document.getElementById('result')


btn.addEventListener("click", function () {

    let today = new Date();
    let birth = new Date(birthday.value);

    let age = today.getFullYear() - birth.getFullYear();

    if (
        today.getMonth() < birth.getMonth() ||
        (today.getMonth() === birth.getMonth() &&
         today.getDate() < birth.getDate())
    ) {
        age--;
    }

    result.innerText = "Your Age is " + age + " years Old";
});



