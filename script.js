 const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {
      const question = item.querySelector(".question");
      const icon = item.querySelector(".icon");

      question.addEventListener("click", () => {

        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove("active");
            otherItem.querySelector(".icon").textContent = "+";
          }
        });

        item.classList.toggle("active");

        if (item.classList.contains("active")) {
          icon.textContent = "−";
        } else {
          icon.textContent = "+";
        }
      });
    });