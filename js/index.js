
function bmi(){
    let w=document.getElementById("w").value;
    let h=document.getElementById("h").value;

  if(w=="" || h==""){
    document.getElementById("output").innerHTML="Enter both value";
    return;
  }

  let b=w/(h*h);
  let msg=" BMI: "+b.toFixed(2);

  document.getElementById("output").innerHTML=msg;
}