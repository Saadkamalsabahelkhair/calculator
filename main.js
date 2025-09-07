const switcher = document.getElementById("switcher");
const buttons  = document.querySelectorAll('button');
const display = document.getElementById('display');
const reset = document.getElementById('reset');
const equals = document.getElementById('equal'); 

buttons.forEach(button => {
    button.addEventListener('click' , () => {
        if (button.id === "reset" || button.id === "equal") return;
        if(display.innerText === '0'){
            display.innerText = '';
        }
        display.innerText += button.value;
    })
});

reset.addEventListener('click' , () => {
    display.innerText = '0';
});

equals.addEventListener('click', () => {
    try {
        let result = eval(display.innerText);
        display.innerText = result;
    } catch (error) {
        display.innerText = "Error";
    }
});

switcher.addEventListener('click' , () => {
    document.body.classList.toggle('dark-theme');
});
