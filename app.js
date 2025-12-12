var inputData=document.getElementById("display")
var histroyDiv=document.getElementById("histroyDiv")
var array=[]
function setNum(num){
inputData.value+=num
}
function solution(){
var equationall=inputData.value
  inputData.value=eval(inputData.value)
var answer=inputData.value
array.push({
  equation:equationall,
  ans:answer
})
var pq=document.createElement("b")
var pa=document.createElement("b")
histroyDiv.appendChild(pq)
histroyDiv.appendChild(pa)
pa.style.marginRight="32px"
for(var i=0;i<array.length;i++){
  pq.innerText=array[i].equation+"="
pa.innerText=array[i].ans
}
}

var arrayOfAdvMaths=[]
function advancedMaths(sign){
if(sign=="square"){
  equationw=inputData.value
  arrayOfAdvMaths.push({
    equations:equationw,
    answer:"",
})
 inputData.value= Number(inputData.value)**2
arrayOfAdvMaths[0].answer = inputData.value
var pq=document.createElement("b")
var pa=document.createElement("b")
histroyDiv.appendChild(pq)
histroyDiv.appendChild(pa)
pa.style.marginRight="32px"
  console.log("Aman")
for(var i=0;i<arrayOfAdvMaths.length;i++){
  pq.innerText=arrayOfAdvMaths[i].equations+"^2 ="
pa.innerText=inputData.value
}
}else if(sign=="cube"){
equationw=inputData.value
  arrayOfAdvMaths.push({
    equations:equationw,
    answer:"",
})
 inputData.value= Number(inputData.value)**3
arrayOfAdvMaths[0].answer = inputData.value
var pq=document.createElement("b")
var pa=document.createElement("b")
histroyDiv.appendChild(pq)
histroyDiv.appendChild(pa)
pa.style.marginRight="32px"
for(var i=0;i<arrayOfAdvMaths.length;i++){
  pq.innerText=arrayOfAdvMaths[i].equations+"^3 ="
pa.innerText=inputData.value
}
}else if(sign=="root"){
  equationw=inputData.value
  arrayOfAdvMaths.push({
    equations:equationw,
    answer:"",
})
var ansOfSqrt=Math.sqrt( Number(inputData.value))
arrayOfAdvMaths[0].answer =ansOfSqrt
var pq=document.createElement("b")
var pa=document.createElement("b")
histroyDiv.appendChild(pq)
histroyDiv.appendChild(pa)
pa.style.marginRight="32px"
for(var i=0;i<arrayOfAdvMaths.length;i++){
  pq.innerText="√"+arrayOfAdvMaths[i].equations+"="
pa.innerText=ansOfSqrt
}
 inputData.value=Math.sqrt( Number(inputData.value))
}else if(sign=="percentage"){
 equationw=inputData.value
  arrayOfAdvMaths.push({
    equations:equationw,
    answer:"",
})
 var ansOfPer= Number(inputData.value)/100
  inputData.value=inputData.value+"%"
  inputData.value=ansOfPer
arrayOfAdvMaths[0].answer =ansOfPer
var pq=document.createElement("b")
var pa=document.createElement("b")
histroyDiv.appendChild(pq)
histroyDiv.appendChild(pa)
pa.style.marginRight="32px"
for(var i=0;i<arrayOfAdvMaths.length;i++){
  pq.innerText=arrayOfAdvMaths[i].equations+"%"+"="
pa.innerText=ansOfPer
}
}}
function clearall(){
  inputData.value=""
}
function clearOneByOne() {
    inputData.value = inputData.value.substring(0, inputData.value.length - 1);
}

