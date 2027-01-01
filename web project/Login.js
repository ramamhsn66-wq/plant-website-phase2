function checkEmail() {
 const password=document.getElementById("pass1").value;
 const confirmation=document.getElementById("pass2").value;
 const message=document.getElementById("msg");
 if(password.length<8){message.textContent="يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.";message.style.color="red";document.getElementById("pass1").focus();return false;}
 if(password!==confirmation){message.textContent="يجب تطابق كلمتي المرور.";message.style.color="red";document.getElementById("pass2").focus();return false;}
 message.textContent="";return true;
}
