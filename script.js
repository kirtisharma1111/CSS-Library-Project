const toggle = document.getElementById('dark-mode-toggle');
toggle.addEventListener('click',()=>{
    document.body.classList.toggle('dark-mode');
});
function toggleMenu(elem){
    const menu = document.getElementById("mobileMenu");
    menu.classList.toggle("hidden");
    menu.classList.toggle("show");
}
function toggleMenu2(){
    const menu = document.getElementById("hamburgerMenu");
    menu.classList.toggle("hidden");
    menu.classList.toggle("show");
}
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const templateId = btn.getAttribute('data-template');
    const template = document.getElementById(templateId);
    const code = template.textContent.trim(); // <-- This line changed
    navigator.clipboard.writeText(code).then(() => {
      btn.innerText = "✅ Copied!";
      setTimeout(() => {
        btn.innerText = "Copy Code";
      }, 1500);
    }).catch(err => {
      console.error("❌ Copy failed:", err);
      btn.innerText = "Error";
    });
  });
});

// Global functions so HTML onclick works
function toggleMenu() {
    const menu = document.getElementById("mobileMenu");
    if (menu) {
        menu.classList.toggle("hidden");
        menu.classList.toggle("show");
    }
}

function toggleMenu2() {
    const menu = document.getElementById("hamburgerMenu");
    if (menu) {
        menu.classList.toggle("hidden");
        menu.classList.toggle("show");
    }
}





