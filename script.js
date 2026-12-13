sec=0
setInterval(function(){
    sec+=1;
    document.getElementById("sec").textContent="you are here from" + sec+"seconds";
},1000)
function submit(){
    let name = document.getElementById('name').value
let guess = document.getElementById('guess').value
let flag = true
if(name==''){
    document.getElementById('msg-g').textContent=
    "please enter your name(you cant leave it empty!!)"
 document.getElementById('msg-g').style.color="red"
    flag=false
}
else{
    document.getElementById("msg-g").textContent=
    "you have written ypur name"
 document.getElementById("msg-g").style.color="green"
    
}
if(guess==""){
    document.getElementById("pick").textContent=
    "please enter your guess(you cant leave it empty!!)"
 document.getElementById("pick").style.color="red"
    flag=false
}
else{
    document.getElementById("pick").textContent=
    "you have written our name"
 document.getElementById("pick").style.color="green"
    

}
let ans=Math.floor(Math.random()*10)+1
if(ans==guess){
    document.getElementById("result").textContent="congratulations you won!!!"
}
else{
    document.getElementById("result").textContent="sorrry you lost"
}
}