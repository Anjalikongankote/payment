const mychekbox = document.getElementById("mychekbox");
const myvisa = document.getElementById("myvisa");
const mycredit = document.getElementById("mycredit");
const mypay = document.getElementById("mypay");
const mysubmit = document.getElementById("mysubmit");
const subresult = document.getElementById("subresult");
const paymentresult = document.getElementById("paymentresult");

mysubmit.onclick=function(){
    if(mychekbox.checked){
subresult.textContent=`yahooo you are Subscribed!🎊🎉`;

    }
    else{
        subresult.textContent = `hyee you are not Subscribed at😒`;

    }

    if(myvisa.checked){
paymentresult.textContent=`You are paying with VISA💌`;

    }
    else if(mycredit.checked){
        paymentresult.textContent=`You are paying with Credit Card💳`;
    }
    else if(mypay.checked){
        paymentresult.textContent=`You are paying with Phonepay📱`;
    }

    else{
        paymentresult.textContent=`Please Select Payment resourse🤦‍♀️`;
    }
}