/* Form validation and order-price calculation for the plant shop. */
(function () {
"use strict";
const form=document.getElementById("orderForm");
if(!form)return;
const result=document.getElementById("resultSection");
const summary=document.getElementById("orderSummary");
const value=name=>{const el=form.querySelector(`input[name="${name}"]:checked`);return el?el.value:"";};
const groupError=(name,msg)=>{document.getElementById(name+"Error").textContent=msg;};

function validate(){
 let valid=true;
 const checks=[
  ["customerName",v=>v.trim().length>=3,"يرجى إدخال الاسم الكامل (3 أحرف على الأقل)."],
  ["customerEmail",v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),"يرجى إدخال بريد إلكتروني صحيح."],
  ["customerPhone",v=>/^07\d{8}$/.test(v.trim()),"أدخل رقم هاتف أردني مكوّناً من 10 أرقام ويبدأ بـ 07."],
  ["customerAddress",v=>v.trim().length>=5,"يرجى إدخال عنوان توصيل واضح (5 أحرف على الأقل)."],
  ["plant",v=>v!=="","يرجى اختيار نوع النبتة."],
  ["amount",v=>Number.isInteger(Number(v))&&Number(v)>=1&&Number(v)<=50,"يجب أن يكون العدد رقماً صحيحاً بين 1 و50."]
 ];
 checks.forEach(([id,test,msg])=>{
  const el=document.getElementById(id),ok=test(el.value);
  el.classList.toggle("is-invalid",!ok);el.classList.toggle("is-valid",ok);
  const feedback=el.parentElement.querySelector(".invalid-feedback");if(feedback)feedback.textContent=msg;
  if(!ok)valid=false;
 });
 [["size","يرجى اختيار حجم النبتة."],["type","يرجى اختيار مادة وعاء الزراعة."]].forEach(([name,msg])=>{
  const ok=!!value(name);groupError(name,ok?"":msg);if(!ok)valid=false;
 });
 return valid;
}

form.addEventListener("submit",function(event){
 event.preventDefault();result.hidden=true;
 if(!validate()){
  const first=form.querySelector(".is-invalid");
  if(first)first.focus();else form.querySelector('input[name="size"]:not(:checked),input[name="type"]:not(:checked)')?.focus();
  return;
 }
 const name=document.getElementById("customerName").value.trim();
 const email=document.getElementById("customerEmail").value.trim();
 const phone=document.getElementById("customerPhone").value.trim();
 const address=document.getElementById("customerAddress").value.trim();
 const plant=document.getElementById("plant").value;
 const quantity=Number(document.getElementById("amount").value);
 const sizePrice=Number(value("size"));
 const sizeText=form.querySelector('input[name="size"]:checked').parentElement.innerText.trim();
 const pot=value("type"),potPrice=7;
 const tools=[...form.querySelectorAll('input[name="tool"]:checked')].map(x=>x.value);
 const toolsPrice=tools.length*7,unitPrice=sizePrice+potPrice+toolsPrice,total=unitPrice*quantity;
 summary.value=[
 "========== ملخص طلب الشراء ==========","","أولاً: بيانات المشتري",
 `الاسم الكامل: ${name}`,`البريد الإلكتروني: ${email}`,`رقم الهاتف: ${phone}`,`عنوان التوصيل: ${address}`,
 "","ثانياً: تفاصيل الطلب",`نوع النبتة: ${plant}`,`العدد: ${quantity}`,
 `حجم النبتة: ${sizeText} - ${sizePrice.toFixed(2)} دينار`,
 `مادة وعاء الزراعة: ${pot} - ${potPrice.toFixed(2)} دينار`,
 `الأدوات الإضافية: ${tools.length?tools.join("، "):"لا يوجد"}`,`عدد الأدوات الإضافية: ${tools.length}`,
 "","ثالثاً: تفاصيل الحساب",`سعر النبتة حسب الحجم: ${sizePrice.toFixed(2)} دينار`,
 `سعر الوعاء: ${potPrice.toFixed(2)} دينار`,`سعر الأدوات الإضافية: ${tools.length} × 7 = ${toolsPrice.toFixed(2)} دينار`,
 `سعر القطعة الواحدة: ${sizePrice.toFixed(2)} + ${potPrice.toFixed(2)} + ${toolsPrice.toFixed(2)} = ${unitPrice.toFixed(2)} دينار`,
 `السعر الإجمالي: ${unitPrice.toFixed(2)} × ${quantity} = ${total.toFixed(2)} دينار`,
 "","شكراً لثقتكم بعالم النباتات 🌿","ملاحظة: هذا ملخص حسابي تجريبي وليس تأكيداً لعملية دفع أو شحن."
 ].join("\n");
 result.hidden=false;result.scrollIntoView({behavior:"smooth",block:"start"});
});
form.addEventListener("reset",()=>setTimeout(()=>{
 form.querySelectorAll(".is-valid,.is-invalid").forEach(el=>el.classList.remove("is-valid","is-invalid"));
 ["size","type"].forEach(name=>groupError(name,""));result.hidden=true;summary.value="";
},0));
document.getElementById("copySummary").addEventListener("click",async function(){
 if(!summary.value)return;
 try{await navigator.clipboard.writeText(summary.value);this.textContent="تم نسخ التفاصيل ✓";}
 catch(e){summary.focus();summary.select();this.textContent="حدّد النص وانسخه يدوياً";}
});
})();