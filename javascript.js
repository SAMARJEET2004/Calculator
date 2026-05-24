function add(a,b){
  let sum = (a+b);
  if (String(sum).includes(".")){
    if (((String(sum).split("."))[1]).length>2){
      return Number(sum.toFixed(2))
    }
  }
  return sum;
}
function subtract(a,b){
  let difference= (a-b);
  if (String(difference).includes(".")){
    if (((String(difference).split("."))[1]).length>2){
      return Number(difference.toFixed(2))
    }
  }
  return difference;
}
function multiply(a,b){
  let product =  (a*b);
  if (String(product).includes(".")){
    if (((String(product).split("."))[1]).length>2){
      return Number(product.toFixed(2))
    }
  }
  return product;
}
function divide(a,b){
  
  
  let quotient= (a/b);
  if (String(quotient).includes(".")){
    if (((String(quotient).split("."))[1]).length>2){
      return Number(quotient.toFixed(2))
    }
  }
  return quotient;
}
function modulus(a,b){
  let mod =(a%b);
  if (String(mod).includes(".")){
    if (((String(mod).split("."))[1]).length>2){
      return Number(mod.toFixed(2))
    }
  }
  return mod;
}

function power(a,b){
  let index = Math.pow(a,b);
  if (String(index).includes(".")){
    if (((String(index).split("."))[1]).length>2){
      return Number(index.toFixed(2))
    }
  }
  return index;
}
let num1="";
let num2="";
let operator="";
function operate(num1,num2,operator){
  if (operator==="+"){
    return add(num1,num2);
  }else if (operator==="-"){
    return subtract(num1,num2);
  }else if (operator==="*"){
    return multiply(num1,num2);
  }else if (operator==="/"){
    if (num2===0){
      return display.textContent  = "Error:Can't divide by zero";
      
    }
    return divide(num1,num2);
  }else if (operator==="^"){
    return power(num1,num2);
  }else if(operator==="%"){
    if(num2===0){
      return display.textContent = "Error:Can't divide by zero";
    }
    return modulus(num1,num2);
  }
}
const display = document.querySelector(".display");
display.textContent="0";
let operatorClicked = 0;
let lastButtonClicked ="";

const clickSound = new Audio("button-click.mp3");
const calculator  =document.querySelector(".calculator");
calculator.addEventListener("click",(e)=>{
  if (e.target.tagName ==="BUTTON"){
    clickSound.currentTime=0;
    clickSound.play();
  }
})

const numberButton = document.querySelectorAll(".number");
numberButton.forEach(button=>{
  button.addEventListener("click",(e)=>{
    if (!operatorClicked){
      num1 += e.target.textContent;
      if (num1==="."){
        num1="0.";
      }
      if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
           return;
      }
      display.textContent = num1;
      
      lastButtonClicked = button.textContent;
    }
  })
})


const decimalButton = document.querySelector(".decimal");
decimalButton.addEventListener("click",(e)=>{
  decimalButton.disabled = true;
})
const operatorButton = document.querySelectorAll(".operator");
operatorButton.forEach(button=>{
  button.addEventListener("click",(e)=>{
    if (num1===""){
      num1="0";
      display.textContent=num1;
    }
    if ((num2=="")&&(Number.isFinite(Number(num1)))){
      operatorClicked = 1;
      operator = e.target.textContent;
      if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
          return;
      }
      display.textContent  = num1+operator;
      decimalButton.disabled=false;
      lastButtonClicked = button.textContent;
    }
    
  })
})
operatorButton.forEach(button=>{
  button.addEventListener("click",(e)=>{
    if (num1===""){
      num1="0";
      display.textContent=num1;
    }
    if (Number.isFinite(Number(num1))){
      if ((operatorClicked)&&(num2!=="")){
        decimalButton.disabled=false;
        num1= operate(Number(num1),Number(num2),operator);
        if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
          return;
        }
        operator = e.target.textContent;
        display.textContent = num1+operator;
        operatorClicked = 1;
        num2 = "";
        lastButtonClicked = button.textContent;
      }
  } 
  })
})

numberButton.forEach(button=>{
  button.addEventListener("click",(e)=>{
    if (operatorClicked){
      num2 += e.target.textContent;
      if (num2==="."){
        num2="0.";
      }
      if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
           return;
        }
      display.textContent = num1+operator+num2;
      lastButtonClicked = button.textContent;
    }
  })
})
  
const result = document.querySelector(".result");
result.addEventListener("click",(e)=>{
  
  if (num2!==""){
    display.textContent = operate(Number(num1),Number(num2),operator);
    
    num1="";
    operatorClicked = 0;
    num2 = "";
    if (String(display.textContent).includes(".")){
      decimalButton.disabled=false;
    }
  }
})

const clear = document.querySelector(".clear");
clear.addEventListener("click",(e)=>{
  display.textContent = "0";
  num1="";
  num2="";
  operator="";
  operatorClicked=0;
  decimalButton.disabled=false;
  decimalIn=false;
})

const deleteButton = document.querySelector(".delete");
deleteButton.addEventListener("click",(e)=>{
  
  if (!operatorClicked){
    if ((String(display.textContent).split("")).length===1){
      display.textContent="0";
      num1="";
      decimalButton.disabled=false;
      return;
    }
    if ((String(num1).split("")).at(-1)==="."){
      decimalButton.disabled = false;
    }
    num1 = String(num1).slice(0,-1);
  }
  if (display.textContent!=="0"){
    display.textContent = (display.textContent).slice(0,-1);
  }
   if ((operatorClicked)&&(num2==="")){
    operator = "";
    operatorClicked=0;
    if ((String(num1).split("")).includes(".")){
      decimalButton.disabled = true;
    }
  }else if ((operatorClicked)&&(num2!=="")){
    
    if ((String(num2).split("")).at(-1)==="."){
      decimalButton.disabled = false;
    };
    num2 = num2.slice(0,-1);
  }
})
let decimalIn = false;
window.addEventListener("keydown",(e)=>{
  
  if (e.key==="Backspace"){
    
    if (!operatorClicked){
      if ((display.textContent.split("")).length===1){
        display.textContent="0";
        num1="";
        decimalButton.disabled=false;
        decimalIn=false;
        return;
      }
      if ((String(num1).split("")).at(-1)==="."){
        decimalButton.disabled = false;
        decimalIn  = false;
      }
      num1 = String(num1).slice(0,-1);
    }
    if (display.textContent!=="0"){
      display.textContent = (display.textContent).slice(0,-1);
    } 
    if ((operatorClicked)&&(num2==="")){
      
      operator = "";
      operatorClicked=0;
      
      if ((String(num1).split("")).includes(".")){
        decimalButton.disabled = true;
        decimalIn = true;
      }
    }else if ((operatorClicked)&&(num2!=="")){
   
      if ((num2.split("")).at(-1)==="."){
        decimalButton.disabled = false;
        decimalIn = false;
      };
      num2 = num2.slice(0,-1);
    }
  }else if ((e.key ==="Enter")||(e.key==="=")){
    e.preventDefault();
    if (num2!==""){
      display.textContent = operate(Number(num1),Number(num2),operator);
      num1="";
      operatorClicked = 0;
      num2 = "";
      if (String(display.textContent).includes(".")){
        decimalButton.disabled=false;
        decimalIn = false;
      }
    }
  }else if (e.key==="1"||e.key==="2"||e.key==="3"||e.key==="4"||e.key==="5"||e.key==="6"||e.key==="7"||e.key==="8"||e.key==="9"||e.key==="0"||e.key==="."){
    
    if ((decimalButton.disabled===true)&&(e.key===".")){
      return;
    }
    if ((decimalIn===true)&&(e.key===".")){
      return;
    }
    if (!operatorClicked){
      if (e.key ==="."){
        decimalIn=true;
        decimalButton.disabled=true;
      }
      num1 += e.key;
      if (num1==="."){
        
        num1="0.";
      }
      if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
           return;
      }
      
        display.textContent = num1;
      lastButtonClicked = e.key;
    }
    if (operatorClicked){
      if (e.key ==="."){
        decimalIn=true;
        decimalButton.disabled=true;
      }
      num2 += e.key;
      if (num2==="."){
        
        num2="0.";
      }
      if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
           return;
        }
      display.textContent = num1+operator+num2;
      lastButtonClicked = e.key;
    }
  }else if (e.key==="+"||e.key==="-"||e.key==="*"||e.key==="/"||e.key==="^"||e.key==="%"){
    if (num1===""){
      num1="0";
      display.textContent=num1;
    }
    if ((num2=="")&&(Number.isFinite(Number(num1)))){
      operatorClicked = 1;
      operator = e.key;
      if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
          return;
      }
      display.textContent  = num1+operator;
      decimalButton.disabled=false;
      decimalIn = false;
      lastButtonClicked = e.key;
    }
    if (Number.isFinite(Number(num1))){
      if ((operatorClicked)&&(num2!=="")){
        decimalButton.disabled=false;
        decimalIn = false;
        num1= operate(Number(num1),Number(num2),operator);
        if (num1==="Error:Can't divide by zero"){
          (num1="");
          (num2="");
          (operator="");
          ( operatorClicked=0);
          return;
        }
        operator = e.key;
        display.textContent = num1+operator;
        operatorClicked = 1;
        num2 = "";
        lastButtonClicked = e.key;
      }
    } 
  }else if (e.key==="Escape"){
    display.textContent = "0";
    num1="";
    num2="";
    operator="";
    operatorClicked=0;
    decimalButton.disabled=false;
    decimalIn=false
  }
})