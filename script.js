const buttons=document.querySelectorAll(".button");
const display=document.getElementById("display");
buttons.forEach(btn=>{
    btn.addEventListener("click",()=>{
        try{let result=display.textContent;
    if(btn.innerHTML==="C"){
        display.textContent="";
    }
    else if(btn.innerHTML==="AC"){
        display.textContent="0";
    }
    else if(btn.textContent==="DL"){
    let newText = result.slice(0, -1);
        display.textContent=newText;
    }
    else if(btn.textContent==="="){
        display.textContent=eval(result);
    }
    else{
        display.textContent+=btn.textContent;
    }
}
catch(error){
    display.textContent="Error";
}
})});