const filterBtns =document.querySelectorAll('button[data-filter]')
const products =document.querySelectorAll('.product')


filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter"); // مسافة اتشالت
    products.forEach(product => {
      if (filter === "all" || product.getAttribute("data-category") === filter) {
        product.style.display = "";
      } else {
        product.style.display = "none";
      }
    });
  });
});



// نجيب كل الصور
const images = document.querySelectorAll('.product img');

// نعمل ملاحظة ظهور باستخدام IntersectionObserver
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 }); // الصورة لازم تبان بنسبة 20% على الأقل

// نربط المراقبة بكل صورة
images.forEach(img => observer.observe(img));