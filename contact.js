const text = "Contact Me";
const title = document.getElementById("about_me");
let index = 0;

function type() {
  if (index < text.length) {
    title.innerHTML += text.charAt(index);
    index++;
    setTimeout(type, 150); // السرعة بالمللي ثانية
  }
}

// إذا بغيت يبدأ ملي المستخدم ي scroll للـContact section
window.addEventListener("scroll", function() {
  const contactSection = document.getElementById("about");
  const sectionTop = contactSection.offsetTop;
  const sectionHeight = contactSection.offsetHeight;
  const scrollY = window.scrollY + window.innerHeight;

  if (scrollY > sectionTop && !title.innerHTML) {
    type();
  }
});