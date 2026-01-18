let son = +prompt("Nechta misol hohlaysiz?")
let son1 = 0
let son2 = 0
let amalar = 0
let amal = ''
let javob = 0
for (let i = 0; i < son; i++) {
    son1 = Math.round(Math.random()*(30-20)+20)
    son2 = Math.round(Math.random()*(30-20)+20)
    amalar = Math.round(Math.random() * 5)
    if (amalar == 1) {
        amal = '+'
        javob =Math.round(son1 + son2)
    }
    if (amalar == 2) {
        amal = '-'
        javob =Math.round(son1 - son2)
    }
    if (amalar == 3) {
        amal = '/'
        javob =Math.round(son1 / son2)
    }
    if (amalar == 4) {
        amal = '*'
        javob =Math.round(son1 * son2)
    }
    if (amalar == 5) {
        amal = '%'
        javob =Math.round(son1 % son2)
    }
    let misol = prompt(` ${son1}${amal}${son2}= ?`)
    if (misol == javob) {
        console.log(`Siznig javob to'g'ri - ${misol}`)
    }
    else {
        console.log(`Siznig javob noto'g'ri - ${misol}! -> tog'ri javob ${javob}!`)
    }
}