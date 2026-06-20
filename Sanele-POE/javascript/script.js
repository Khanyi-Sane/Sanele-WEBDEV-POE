document.addEventListener("DOMContentLoaded", () => {
  // Keep per-page titles and descriptions set in HTML head

  const sideHustles = [
    "Graphic Design",
    "Tutoring",
    "Social Media Management",
    "Web Development",
  ];

  const sideHustlesList = document.getElementById("sideHustlesList");
  if (sideHustlesList) {
    sideHustlesList.innerHTML = sideHustles
      .map((hustle) => `<li class="searchable">${hustle}</li>`)
      .join("");
  }

  //  Validate specific forms (contact and enquiry)
  const formIds = ["contactForm", "enquiryForm"];
  formIds.forEach((id) => {
    const form = document.getElementById(id);
    if (form) {
      form.addEventListener("submit", (e) => {
        let valid = true;
        const nameInput = form.querySelector("#name");
        const emailInput = form.querySelector("#email");

        if (nameInput && nameInput.value.trim() === "") {
          alert("Please enter your name.");
          valid = false;
        }
        if (emailInput && !/\S+@\S+\.\S+/.test(emailInput.value.trim())) {
          alert("Please enter a valid email.");
          valid = false;
        }

        if (valid) {
          // Show the thank you popup before submitting
          alert("Thank you! We will be in contact with you soon.");
        } else {
          e.preventDefault();
        }
      });
    }
  });

  // 3. Toggle sections with class 'toggle-section' and data-target attribute
  document.querySelectorAll(".toggle-section").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        if (targetEl.style.display === "none" || !targetEl.style.display) {
          targetEl.style.display = "block";
          btn.textContent = "Hide"; // change button text
        } else {
          targetEl.style.display = "none";
          btn.textContent = "Read more"; // revert button text
        }
      }
    });
  });

  // 4. Load more content when clicking 'loadMore' button
  const loadMoreBtn = document.getElementById("loadMore");
  const extraContentDiv = document.getElementById("extraContent");

  if (loadMoreBtn && extraContentDiv) {
    loadMoreBtn.addEventListener("click", () => {
      fetch("additional-content.html")
        .then((res) => res.text())
        .then((data) => {
          extraContentDiv.innerHTML += data;
        })
        .catch((err) => console.error("Error loading content:", err));
    });
  }

  // 5. Search functionality999999
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");

  if (searchInput && searchBtn) {
    const filterSideHustles = () => {
      const query = searchInput.value.toLowerCase().trim();
      document.querySelectorAll(".searchable").forEach((item) => {
        item.style.display = item.textContent.toLowerCase().includes(query)
          ? ""
          : "none";
      });
    };

    searchBtn.addEventListener("click", filterSideHustles);
    searchInput.addEventListener("input", filterSideHustles);
  }

  // 6. Update canonical link for SEO
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute("href", window.location.href);
  }
});
