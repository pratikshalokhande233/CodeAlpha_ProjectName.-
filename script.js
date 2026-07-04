const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

button.addEventListener("click", () => {

const value = button.innerText;

switch(value){

case "AC":
display.value="";
break;

case "DEL":
display.value=display.value.slice(0,-1);
break;

case "=":

try{

display.value=eval(display.value);

}

catch{

display.value="Error";

setTimeout(()=>{

display.value="";

},1000);

}

break;

default:

display.value+=value;

}

});

});

// Keyboard Support

document.addEventListener("keydown",(e)=>{

const key=e.key;

if((key>='0'&&key<='9')||['+','-','*','/','.','%'].includes(key)){

display.value+=key;

}

else if(key==="Enter"){

try{

display.value=eval(display.value);

}

catch{

display.value="Error";

setTimeout(()=>display.value="",1000);

}

}

else if(key==="Backspace"){

display.value=display.value.slice(0,-1);

}

else if(key==="Escape"){

display.value="";

}

});