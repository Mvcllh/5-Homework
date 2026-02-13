


let num = prompt('введите значение');

if (num === null || num.trim() === "" || isNaN(num)) {
  alert("введите только числа");
} else {

    num = Number(num)

switch (num % 2) {
    case 0:
      alert("четное");
      break;
    default:
      alert("нечетное");
      break;
  }
}

