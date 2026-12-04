
const projects = [
    {
        title: "Abu Dhabi Travel Poster",
        category: "Advertisement Design",
        description: "Sleek travel flyer for Abu Dhabi advertising it's most popular travel destination: The Sheikh Zayed Grand Mosque.",
        image: "images/Abu.jpg"
    },
    {
        title: "Joy In a Can",
        category: "Brand Design",
        description: "Low-sugar, healthy soda brand aimed toward younger consumers.",
        image: "images/JiaC.jpg"
    },
    {
        title: "Sapo!",
        category: "Brand Design",
        description: "Vegan chocolate brand that uses Florida-based ingredients and prides itself on being cruelty-free, affordable, and natural.",
        image: "images/sapo.jpg"
    },
    {
        title: "All About Space Magazine",
        category: "Editorial Design",
        description: "Magazine cover design concept for All About Space Magazine",
        image: "images/AAS.jpg"
    },
    {
        title: "All About Space Magazine Website",
        category: "Web Design",
        description: "Website landing page concept for All About Space Magazine",
        image: "images/AASW.jpg"
    }
];

const projectsJSON = JSON.stringify(projects);

const parsedProjects = JSON.parse(projectsJSON);

// Gallery Container
const gallery = document.getElementById("projects-gallery");

const imageModal = document.getElementById("image-modal");

const modalImage = document.getElementById("modal-image");

const closeModal = document.querySelector(".close-modal");

// Generate Project Cards
function displayProjects(category = "All") {

    gallery.innerHTML = "";

    const filteredProjects = parsedProjects.filter(project =>
        category === "All" || project.category === category
    );

    filteredProjects.forEach(project => {

        const card = document.createElement("article");
        card.classList.add("project-card");
        card.setAttribute("tabindex", "0");

        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title} project preview" loading="lazy">
            </div>

            <div class="project-info">
                <p class="project-category">${project.category}</p>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        `;

        gallery.appendChild(card);

        const image =
            card.querySelector(".project-image img");

        image.addEventListener("click", () => {

            modalImage.src = image.src;

            modalImage.alt = image.alt;

            imageModal.classList.add("show");
        });
    });
}

closeModal.addEventListener("click", () => {

    imageModal.classList.remove("show");
});

imageModal.addEventListener("click", event => {

    if (event.target === imageModal) {

        imageModal.classList.remove("show");
    }
});

// Filter Button Functionality
const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        displayProjects(button.dataset.filter);
    });
});

// Display All Projects Initially
displayProjects();

// ================================== DROPDOWN NAVIGATION ==================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Open and close dropdown
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// Close dropdown after selecting a navigation link
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


/* ================================== CONTACT FORM VALIDATION ================================== */

const contactForm = document.getElementById("contact-form");

const formFeedback = document.getElementById("form-feedback");

const contactDate = document.getElementById("contact-date");

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];

contactDate.min = localDate;

// Form fields
const formFields = [
    {
        id: "name",
        errorId: "name-error",
        message: "Please enter your name (at least 2 characters)."
    },
    {
        id: "email",
        errorId: "email-error",
        message: "Please enter a valid email address."
    },
    {
        id: "inquiry",
        errorId: "inquiry-error",
        message: "Please select an inquiry type."
    },
    {
        id: "message",
        errorId: "message-error",
        message: "Please enter a message (at least 10 characters)."
    }
];

// Validate individual fields
function validateField(fieldInfo) {

    const field = document.getElementById(fieldInfo.id);
    const error = document.getElementById(fieldInfo.errorId);

    field.value = field.value.trim();

    let isValid = field.checkValidity();

    // Display error or success styling
    if (!isValid) {

        error.textContent = fieldInfo.message;

        field.classList.add("invalid");
        field.classList.remove("valid");

        field.setAttribute("aria-invalid", "true");

    } else {

        error.textContent = "";

        field.classList.remove("invalid");
        field.classList.add("valid");

        field.setAttribute("aria-invalid", "false");
    }

    return isValid;
}

// Validate fields while typing or leaving a field
formFields.forEach(fieldInfo => {

    const field = document.getElementById(fieldInfo.id);

    field.addEventListener("blur", () => {
        validateField(fieldInfo);
    });

    field.addEventListener("input", () => {

        if (field.classList.contains("invalid")) {
            validateField(fieldInfo);
        }

        formFeedback.textContent = "";
        formFeedback.className = "form-feedback";
    });

});

// Handle form submission
contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let formIsValid = true;
    let firstInvalidField = null;

    formFields.forEach(fieldInfo => {

        const isValid = validateField(fieldInfo);

        if (!isValid) {

            formIsValid = false;

            if (!firstInvalidField) {
                firstInvalidField =
                    document.getElementById(fieldInfo.id);
            }
        }
    });

    // Stop submission if validation fails
    if (!formIsValid) {

        formFeedback.textContent =
            "Please correct the highlighted fields before submitting.";

        formFeedback.className = "form-feedback error";

        firstInvalidField.focus();

        return;
    }

    // Display successful validation feedback
    formFeedback.textContent =
        "Thank you! Your form has been validated successfully.";

    formFeedback.className = "form-feedback success";

    // Reset form fields
    contactForm.reset();

    // Remove validation styling
    formFields.forEach(fieldInfo => {

        const field = document.getElementById(fieldInfo.id);
        const error = document.getElementById(fieldInfo.errorId);

        field.classList.remove("valid", "invalid");

        field.removeAttribute("aria-invalid");

        error.textContent = "";
    });
});

const themeToggle =
    document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.textContent =
            "☀️ Light Mode";

    } else {

        themeToggle.textContent =
            "🌙 Dark Mode";
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {navLinks.classList.remove("show"); menuToggle.setAttribute("aria-expanded","false"); imageModal.classList.remove("show");}
});


