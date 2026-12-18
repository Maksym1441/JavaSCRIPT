/* Життєвий цикл (програми) - послідовність етапів, котрі
проходить програма протягом роботи: від початку до кінця
Формування сторінки у браузері проходить декілька етапів:
Виконання HTML
побудова представлення(розрахунок координат елементіів) Особливість ще й у тому щоскррипти виколнуються у тому порядку, в якому вони зазнвчені у коді
Зокрума якщо скрипт знаходиться ДО того, як інший елемент, цей скрипт "не бачить" цього елемента
а) крипти розміщуються у самому кінці, перед закриттям </body>
б) звернення елементів починається тоді, коли подається подія життєвого циклу про готонсть всього елемента */

document.addEventListener ('DOMContentLoaded',function () {
    /* В обробнику данної події доступні всі елементи сторнки ,   незалежно ввід порядку їх оголошень. */

moveGates();
});

let gatesLeft = 450;
let gatesVelocity = 2;

function moveGates() {
    gatesLeft += gatesVelocity;
    if(gatesLeft >= 890 || gatesLeft <=10 ) {
        gatesVelocity = -gatesVelocity;
    }
    const gates = document.getElementById('gates');
    if(!gates) {
        alert("id='gates' not found");
        return;
    }
    gates.style['margin-left'] = gatesLeft + 'px';
    setTimeout(moveGates,20);
}

document.addEventListener('keydown', function (e) {
    if(ballTop == 400) {
    if(e.keyCode == 32) { // натиснено пробіл 
moveBall()
           }
   }
   else if(e.keyCode == 13) { //натиснено Enter
        ballVelocity = 100;
   }
    //console.log(e);
});


let ballTop = 400;
let ballVelocity = 2;

function moveBall() {
    ballTop -= ballVelocity;
    if( ballTop < 0 ) {
        if(gatesLeft > 500 && gatesLeft > 400) {  //висота контакту воріт;
            alert("LOOOSEE");
        }
        else {
            alert("GOOOOL");
        }
    ballTop = 400;
    ball.style['margin-top'] = ballTop + 'px'
    }
    else {
         const ball = document.getElementById('ball');
    if(!ball) {
        alert("id='ball' not found");
        return;
    }
    ball.style['margin-top'] = ballTop + 'px';
    setTimeout(moveBall, 20);
    }
}