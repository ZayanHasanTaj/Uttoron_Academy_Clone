const btn = document.getElementById("scrollTopBtn");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
      btn.classList.remove("opacity-0", "pointer-events-none");
      btn.classList.add("opacity-100");
    } else {
      btn.classList.add("opacity-0", "pointer-events-none");
      btn.classList.remove("opacity-100");
    }
  });

  // Smooth scroll to top when clicked
  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // function sidebar(){
  //   const sidebar = document.querySelector(".sidebar");
  //   sidebar.style.display = "flex";
  // }

  // function hideSidebar(){
  //   const sidebar = document.querySelector(".sidebar");
  //   sidebar.style.display = "none";
  // }

  function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuBtn");
    sidebar.classList.toggle("translate-x-0");
    sidebar.classList.toggle("translate-x-full");

    // Toggle icon between bars and x
    if (menuBtn.innerHTML.includes("fa-bars")) {
      menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  };



  // Select all read-more containers
document.querySelectorAll('.read-more-container').forEach(container => {
  const button = container.querySelector('.read-more-btn');
  const text = container.querySelector('.read-more-text');

  button.addEventListener('click', () => {
    text.classList.toggle('hidden');

    // Change button text dynamically
    if (text.classList.contains('hidden')) {
      button.innerHTML = 'আরও দেখুন <i class="fa-solid fa-angle-down"></i>';
    } else {
      button.innerHTML = 'কম দেখুন <i class="fa-solid fa-angle-up"></i>';
    }
  });
});



    // Select js
      const selectEl = document.getElementById("contentSelect");
    const contents = document.querySelectorAll(".content");

    selectEl.addEventListener("change", function() {
      const selected = this.value;

      // সব content hide করো
      contents.forEach(c => c.classList.add("hidden"));

      // যেসব content এর data-type মিলে যাবে, শুধু সেগুলো দেখাও
      if (selected) {
        document.querySelectorAll(`[data-type="${selected}"]`).forEach(c => {
          c.classList.remove("hidden");
        });
      }
    });


    const btn1 = document.getElementById("btn1");
  const toggleBox = document.getElementById("toggleBox");

  btn1.addEventListener("click", () => {
    if (toggleBox.classList.contains("max-h-0")) {
      // Show
      toggleBox.classList.remove("max-h-0", "opacity-0", "py-0");
      toggleBox.classList.add("max-h-[2000px]", "opacity-100", "py-6");
    } else {
      // Hide
      toggleBox.classList.remove("max-h-[2000px]", "opacity-100", "py-6");
      toggleBox.classList.add("max-h-0", "opacity-0", "py-0");
    }
  });


  const filterBtn = document.getElementById("filterBtn");
    const selectSection = document.getElementById("selectSection");

    filterBtn.addEventListener("click", () => {
      if (selectSection.classList.contains("hidden")) {
        // Show
        selectSection.classList.remove("hidden");
        setTimeout(() => {
          selectSection.classList.remove("opacity-0", "-translate-y-5");
          selectSection.classList.add("opacity-100", "translate-y-0", "flex");
        }, 10);
      } else {
        // Hide
        selectSection.classList.add("opacity-0", "-translate-y-5");
        selectSection.classList.remove("opacity-100", "translate-y-0");
        setTimeout(() => {
          selectSection.classList.add("hidden");
          selectSection.classList.remove("flex");
        }, 500); // must match duration-500
      }
    });

