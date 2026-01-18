let ism = prompt("Ismingzni kiriting")
let hozir_yil = +prompt("Hozirgi yilni kiriting")
let tug_yil = +prompt("Tug`ulgan yilingizni kiriting")
let  malumot=function() {
    return hozir_yil - tug_yil
}
alert(`${ism} yoshingiz ${malumot()}`)