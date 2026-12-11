document.addEventListener("DOMContentLoaded",()=>{
 document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
 const header=document.querySelector(".site-header");
 const scroll=()=>header?.classList.toggle("is-scrolled",window.scrollY>16);
 scroll();window.addEventListener("scroll",scroll,{passive:true});
 document.querySelectorAll(".navbar .nav-link").forEach(link=>link.addEventListener("click",()=>{
  const menu=document.querySelector("#navMain");
  if(menu?.classList.contains("show")&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(menu).hide();
 }));
 const search=document.querySelector("#articleSearch"),items=[...document.querySelectorAll(".article-item")],buttons=[...document.querySelectorAll("[data-filter]")];
 let filter="all";
 const runFilter=()=>{let shown=0;items.forEach(item=>{const ok=item.textContent.toLowerCase().includes((search?.value||"").toLowerCase())&&(filter==="all"||item.dataset.category===filter);item.classList.toggle("d-none",!ok);if(ok)shown++;});document.querySelector("#emptySearch")?.classList.toggle("d-none",shown!==0);};
 search?.addEventListener("input",runFilter);
 buttons.forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;buttons.forEach(x=>x.classList.toggle("active",x===b));runFilter();}));
 const form=document.querySelector("#contactForm");
 if(form){
  const tabs=[...document.querySelectorAll("[data-form]")],type=document.querySelector("#enquiryType"),org=document.querySelector("#organizationField"),orgInput=document.querySelector("#organization");
  tabs.forEach(tab=>tab.addEventListener("click",()=>{tabs.forEach(x=>x.classList.toggle("active",x===tab));const t=tab.dataset.form;type.value=t==="quote"?"Business enquiry":t==="support"?"Technical support":"General contact";org.classList.toggle("d-none",t!=="quote");if(t!=="quote")orgInput.value="";}));
  form.addEventListener("submit",e=>{e.preventDefault();form.classList.add("was-validated");if(!form.checkValidity()){form.querySelector(":invalid")?.focus();return;}
   const data=new FormData(form),recipient="REPLACE_WITH_OFFICIAL_EMAIL";
   const subject=`${type.value} - ${data.get("fullName")}`;
   const body=[`Enquiry type: ${type.value}`,`Name: ${data.get("fullName")}`,`Email: ${data.get("email")}`,`Organization: ${data.get("organization")||"Not provided"}`,`Phone: ${data.get("phone")||"Not provided"}`,`Service: ${data.get("interest")||"Not specified"}`,"",data.get("message")].join("\\n");
   const alert=document.querySelector("#formAlert");
   if(recipient==="REPLACE_WITH_OFFICIAL_EMAIL"){alert.textContent="Your details passed validation. Replace REPLACE_WITH_OFFICIAL_EMAIL in assets/js/main.js with your official business email to enable email handoff.";alert.className="form-alert alert alert-warning";return;}
   alert.textContent="Your email application will open with the enquiry prepared. Review and send the message.";alert.className="form-alert alert alert-success";
   location.href=`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
 }
});
