


let num = prompt("Введите значение");

(num === null || num.trim() === "" || isNaN(num)) 
    ? alert("Введите только числа") 
    : (n => { switch(n % 2) { case 0: alert("четное"); break; default: alert("нечетное"); } })(Number(num));


