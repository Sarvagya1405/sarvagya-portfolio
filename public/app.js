const menuBtn=document.getElementById("menuBtn");
const header=document.querySelector(".site-header");
menuBtn?.addEventListener("click",()=>header.classList.toggle("nav-open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>header.classList.remove("nav-open")));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible")});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const form=document.getElementById("contactForm");
const status=document.getElementById("formStatus");
form.addEventListener("submit",async e=>{
  e.preventDefault();
  status.textContent="Sending...";
  const data=Object.fromEntries(new FormData(form).entries());
  try{
    const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
    const result=await r.json();
    if(!r.ok) throw new Error(result.message||"Something went wrong.");
    status.textContent=result.message;
    form.reset();
  }catch(err){status.textContent=err.message||"Unable to send message.";status.style.color="#ff9a9a";}
});