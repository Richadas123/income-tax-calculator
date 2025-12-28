
const btn=document.querySelector("#btn");
const salary=document.querySelector("#salary");
const result=document.querySelector("#result");
const reset=document.querySelector("#reset");

reset.addEventListener("click", ()=>{
    salary.value="";
    result.textContent="";
})



btn.addEventListener("click", ()=>{

    const amount= parseInt(salary.value);

    result.style.fontWeight="bold";

    if(amount<=0 || isNaN(amount)){
        result.textContent="Please Enter a Valid Salary";
        return;
    }

    let totalTax=0;

    if(amount <= 1200000){
        totalTax=0;
    }
    else if(amount <=1600000){
        totalTax= (amount-1200000)*0.15;
    }
    else if(amount <=2000000){
        totalTax= (amount-1600000)*0.2 + 60000;
    }
    else if(amount <=2400000){
        totalTax= (amount-2000000)*0.25 + 80000 + 60000;
    }
    else{
        totalTax = (amount-2400000)*0.3 + 100000+ 80000 + 60000;
    }
    
    
    const formatedTax= Math.floor(totalTax).toLocaleString("en-IN");
    result.textContent= `Tax to pay is: Rs. ${formatedTax}`;
    
})








