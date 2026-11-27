
const API_URL = "http://localhost:5000/api";

// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
        menuBtn.textContent =
            navLinks.classList.contains("show") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
            menuBtn.textContent = "☰";
        });
    });
}

// =====================================
// 2. PUPPY DATA FROM MONGODB
// =====================================

const puppyGrid = document.getElementById("puppyGrid");
const searchInput = document.getElementById("puppySearch");
const breedFilter = document.getElementById("breedFilter");
const genderFilter = document.getElementById("genderFilter");
const noResults = document.getElementById("noResults");
const selectedPuppy = document.getElementById("selectedPuppy");

let allPuppies = [];

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getGenderLabel(gender) {
    const value = String(gender || "").toLowerCase();

    if (value === "male") return "Boy";
    if (value === "female") return "Girl";

    return "Not specified";
}

// Render puppy cards
function renderPuppies(puppies) {
    if (!puppyGrid) return;

    puppyGrid.innerHTML = "";

    if (puppies.length === 0) {
        if (noResults) noResults.style.display = "block";
        return;
    }

    if (noResults) noResults.style.display = "none";

    puppies.forEach(puppy => {
        const name = escapeHTML(puppy.name);
        const breed = escapeHTML(puppy.breed);
        const age = escapeHTML(puppy.age || "Age not specified");
        const gender = getGenderLabel(puppy.gender);
        const description = escapeHTML(puppy.description || "");

        const image = escapeHTML(
            puppy.image || "https://placehold.co/600x400?text=Puppy"
        );

        const price = Number(puppy.price);

        const card = document.createElement("article");
        card.className = "puppy-card";

        card.innerHTML = `
            <div class="puppy-image">
                <img src="${image}" alt="${name}" loading="lazy">

                <span class="puppy-badge">
                    ${puppy.available ? "Available" : "Unavailable"}
                </span>
            </div>

            <div class="puppy-info">
                <h3>${name}</h3>

                <div class="puppy-meta">
                    ${breed} · ${gender} · ${age}
                </div>

                ${Number.isFinite(price) ? `
                    <p class="puppy-price">
                        ₹${price.toLocaleString("en-IN")}
                    </p>
                ` : ""}

                <p>${description}</p>

                <button
                    type="button"
                    class="btn enquire-puppy"
                    data-puppy="${name}"
                    ${puppy.available ? "" : "disabled"}
                >
                    Ask About ${name} →
                </button>
            </div>
        `;

        const img = card.querySelector("img");

        img.addEventListener("error", () => {
            img.src = "https://placehold.co/600x400?text=Puppy";
        }, { once: true });

        puppyGrid.appendChild(card);
    });
}

// Update breed dropdown
function updateBreedOptions() {
    if (!breedFilter) return;

    const currentValue = breedFilter.value;

    const breeds = [
        ...new Set(
            allPuppies.map(p => p.breed).filter(Boolean)
        )
    ];

    breedFilter.innerHTML =
        '<option value="all">All Breeds</option>';

    breeds.forEach(breed => {
        const option = document.createElement("option");
        option.value = breed.toLowerCase();
        option.textContent = breed;
        breedFilter.appendChild(option);
    });

    if ([...breedFilter.options].some(
        option => option.value === currentValue
    )) {
        breedFilter.value = currentValue;
    }
}

// Update contact form puppy dropdown
function updatePuppySelect() {
    if (!selectedPuppy) return;

    selectedPuppy.innerHTML =
        '<option value="">Select a puppy (optional)</option>';

    allPuppies
        .filter(puppy => puppy.available)
        .forEach(puppy => {
            const option = document.createElement("option");
            option.value = puppy.name;
            option.textContent = puppy.name;
            selectedPuppy.appendChild(option);
        });
}

// Search and filters
function filterPuppies() {
    const search = (searchInput?.value || "").toLowerCase().trim();
    const breed = breedFilter?.value || "all";
    const gender = genderFilter?.value || "all";

    const filtered = allPuppies.filter(puppy => {
        const name = String(puppy.name || "").toLowerCase();
        const puppyBreed = String(puppy.breed || "").toLowerCase();
        const puppyGender = getGenderLabel(puppy.gender).toLowerCase();

        return (
            puppy.available &&
            (name.includes(search) || puppyBreed.includes(search)) &&
            (breed === "all" || puppyBreed === breed) &&
            (gender === "all" || puppyGender === gender)
        );
    });

    renderPuppies(filtered);
}

// Fetch puppies from MongoDB
async function loadPuppies() {
    if (!puppyGrid) return;

    puppyGrid.innerHTML = "<p>Loading puppies...</p>";

    try {
        const response = await fetch(`${API_URL}/puppies`);

        if (!response.ok) {
            throw new Error("Unable to load puppies.");
        }

        const result = await response.json();

        allPuppies = result.data || [];

        updateBreedOptions();
        updatePuppySelect();
        filterPuppies();

        console.log("Puppies loaded:", allPuppies);

    } catch (error) {
        console.error("Puppy loading error:", error);

        puppyGrid.innerHTML =
            "<p>Unable to load puppies. Please try again later.</p>";
    }
}

// Search events
if (searchInput) {
    searchInput.addEventListener("input", filterPuppies);
}

if (breedFilter) {
    breedFilter.addEventListener("change", filterPuppies);
}

if (genderFilter) {
    genderFilter.addEventListener("change", filterPuppies);
}

// Enquire button
if (puppyGrid) {
    puppyGrid.addEventListener("click", event => {
        const button = event.target.closest(".enquire-puppy");

        if (!button || button.disabled) return;

        if (selectedPuppy) {
            selectedPuppy.value = button.dataset.puppy;
        }

        document.getElementById("contact")?.scrollIntoView({
            behavior: "smooth"
        });
    });
}

loadPuppies();

// =====================================
// 3. FAQ ACCORDION
// =====================================

document.querySelectorAll(".faq-question").forEach(question => {
    question.addEventListener("click", () => {
        const item = question.parentElement;
        const wasActive = item.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(faq => {
            faq.classList.remove("active");

            const icon = faq.querySelector(".faq-question span");
            if (icon) icon.textContent = "+";
        });

        if (!wasActive) {
            item.classList.add("active");

            const icon = question.querySelector("span");
            if (icon) icon.textContent = "−";
        }
    });
});

// =====================================
// 4. CONTACT FORM - MONGODB
// =====================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", async event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const puppy = selectedPuppy?.value || "";
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !phone || !message) {
            if (formMessage) {
                formMessage.textContent =
                    "Please fill in all required fields.";
                formMessage.style.color = "red";
            }
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            if (formMessage) {
                formMessage.textContent =
                    "Please enter a valid email address.";
                formMessage.style.color = "red";
            }
            return;
        }

        const phonePattern = /^[+]?[0-9\s()-]{7,20}$/;

        if (!phonePattern.test(phone)) {
            if (formMessage) {
                formMessage.textContent =
                    "Please enter a valid phone number.";
                formMessage.style.color = "red";
            }
            return;
        }

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {
            const response = await fetch(`${API_URL}/contacts`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    phone,
                    subject: puppy
                        ? `Puppy enquiry: ${puppy}`
                        : "General enquiry",
                    message
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to submit enquiry."
                );
            }

            if (formMessage) {
                formMessage.textContent =
                    "Your enquiry has been saved successfully! Thank you.";
                formMessage.style.color = "green";
            }

            contactForm.reset();

        } catch (error) {
            console.error("Contact form error:", error);

            if (formMessage) {
                formMessage.textContent =
                    error.message || "Something went wrong. Please try again.";
                formMessage.style.color = "red";
            }

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Send Enquiry →";
            }
        }
    });
}

// =====================================
// 5. SMOOTH SCROLLING
// =====================================

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// =====================================
// 6. FOOTER YEAR
// =====================================

const footerBottom = document.querySelector(".footer-bottom");

if (footerBottom) {
    footerBottom.innerHTML = `
        © ${new Date().getFullYear()} TeddyPups.
        All Rights Reserved.
        <br>
        Website clone created for educational purposes.
    `;
}

console.log("TeddyPups frontend connected successfully!");
