const toast=document.querySelector("#toast");let timer;
function note(text){toast.textContent=text;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),2300)}
document.querySelectorAll("[data-note]").forEach(b=>b.addEventListener("click",()=>note(b.dataset.note)));
function showTab(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("active",s.id===id));document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("selected",b.dataset.tab===id));window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
document.querySelector("#allTransactions").addEventListener("click",()=>note("Показаны последние демонстрационные операции."));
