const BASE_URL="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns=document.querySelectorAll(".drop-down select");

const btn=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for(let select of dropdowns){
   for (currCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText=currCode;
    newOption.value=currCode;
    if(select.name==="from"&& currCode==="USD"){
        newOption.selected="selected";
    }
    if(select.name==="to"&& currCode==="INR"){
        newOption.selected="selected";
    }
    select.append(newOption);
   
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}
 const updateFlag=(element)=>{
   let currCode=element.value;
   let countryCode=countryList[currCode];
   let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
   let img=element.parentElement.querySelector("img");
   img.src=newSrc;
 };
btn.addEventListener("click",async (evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amtVal=parseFloat(amount.value);
    console.log(amtVal);
    if(amtVal===""||amtVal<1){
        amtVal=1;
        amount.value="1";
    }
   console.log(fromCurr.value,toCurr.value);
  //const URL=`${BASE_URL}?amount=${amtVal}&from=${fromCurr.value}&to=${toCurr.value}`;
  //const URL = `${BASE_URL}/v1/currencies/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
  let response= await fetch(URL);
  let data= await response.json();
  //let rate=data.rates[toCurr.value];
  let rate=data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
  let finalAmount=amtVal*rate;
   //console.log(rate);
   console.log(finalAmount);
   msg.innerText=`${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
});
