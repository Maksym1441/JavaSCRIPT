// Цикли лічильника -- ввідтворюються задану кількість разів
//       |циклова змінна - та, що змінюється з ожним повторянням         
//       |   початкове значення циклової змінної      
//       |   |    циклова умова, доки вона істинна, цикл повторюється 
//       |   |    |      повторення: і++  - збільшення на 1
//       |   |    |      |           і--  - зменшення на 1
//       |   |    |      |           і +=2 - збільшення на 2
//       |   |    |      |           і /=2 - удвічіменше з кожним повтором
//       |   |    |      |
//       |   |    |      |
for(let i = 0; i < 10; i++) {       // тіло циклу - блок, що повторюється 
    div1.innerHTML +=               // одне повторення - інтерація
    "<span>" +                      // += - оператор доповнення, з кожним 
     i +                            // повтором величина div1.innerHTML                                 // збільшується на відповідний вираз
      "</span>";                    //<span>0</span><span></span>
}                        

var n = Math.floor( Math.random() * 10);
console.log(n);

for(let i = 0; i < 10; i++) {  
    div2.innerHTML += //"<button>" + i +"</button>";
    `<button onclick="if(${i}==${n})alert('+');else alert('-')">${i}</button>`;            
}  


function create() {
    var cnt = Number (input1.value);
    div3.innerHTML = "";
    for(let i = 0; i < cnt; i++) 
    div3.innerHTML += "🍏";// \uf8ff";
}

function create2(){

let input = prompt("Введіть число:");
let number = Number(input);

if (isNaN(number) || number === 0 || input.trim() ===""|| number < 1 || number> 10) {
    alert("Будь ласка, введіть коректне число від 1 до 10.");
} else {
    div4.innerHTML = `<p>Таблиця множення ${number}:</p>`;
    for (let i = 1; i <= 10; i++) {
        div4.innerHTML += `<p>${number} x ${i} = ${number * i}</p>`;
    }
}
}
