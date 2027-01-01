let count=0;
function check(qName){
let question=document.getElementsByName(qName);//array
let msg=document.getElementById(qName);
for(let i=0; i<question.length; i++){
	if(question[i].checked){
		if(question[i].value=="1"){
			msg.innerHTML="✅";
			count++;
		}
		else{
			msg.innerHTML="❎";
			
		}
	}
}
}
function mark(){
document.getElementById("result").innerHTML=`${count}/10`;
document.getElementById("result").style.border="5px solid #2d4a3e";
document.getElementById("result").style.borderRadius="50%";
document.getElementById("result").style.margin="50px auto";
document.getElementById("result").style.padding="40px";
document.getElementById("result").style.width="fit-content";
document.getElementById("result").style.fontSize="40px";
}