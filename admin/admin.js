
const API_URL = "http://localhost:5000/api";

// Load dashboard statistics
async function loadDashboard() {
    try {
        const puppyResponse = await fetch(`${API_URL}/puppies`);
        const puppyResult = await puppyResponse.json();

        const enquiryResponse = await fetch(`${API_URL}/contacts`);
        const enquiryResult = await enquiryResponse.json();

        document.getElementById("totalPuppies").textContent =
            puppyResult.count || 0;

        document.getElementById("totalEnquiries").textContent =
            enquiryResult.count || 0;

        displayPuppies(puppyResult.data || []);
        displayEnquiries(enquiryResult.data || []);

    } catch (error) {
        console.error("Dashboard error:", error);
        document.getElementById("puppyList").textContent =
            "Unable to connect to backend. Check if server is running.";
    }
}

// Display all puppies
function displayPuppies(puppies) {
    const puppyList = document.getElementById("puppyList");

    if (puppies.length === 0) {
        puppyList.textContent = "No puppies available.";
        return;
    }

    puppyList.innerHTML = puppies.map(puppy => `
        <div style="border-bottom:1px solid #ddd; padding:12px 0;">
            <strong>${escapeHTML(puppy.name)}</strong>
            - ${escapeHTML(puppy.breed)}
            - ₹${puppy.price}
            <button onclick="deletePuppy('${puppy._id}')">
                Delete
            </button>
        </div>
    `).join("");
}

// Add new puppy
document.getElementById("puppyForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const puppy = {
        name: document.getElementById("name").value.trim(),
        breed: document.getElementById("breed").value.trim(),
        age: document.getElementById("age").value.trim(),
        gender: document.getElementById("gender").value,
        price: Number(document.getElementById("price").value),
        image: document.getElementById("image").value.trim(),
        description: document.getElementById("description").value.trim(),
        available: true
    };

    try {
        const response = await fetch(`${API_URL}/puppies`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(puppy)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to add puppy");
        }

        document.getElementById("formMessage").textContent =
            "Puppy added successfully!";

        this.reset();
        loadDashboard();

    } catch (error) {
        document.getElementById("formMessage").textContent = error.message;
    }
});

// Delete puppy
async function deletePuppy(id) {
    if (!confirm("Are you sure you want to delete this puppy?")) return;

    try {
        const response = await fetch(`${API_URL}/puppies/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Delete failed");
        }

        alert("Puppy deleted successfully!");
        loadDashboard();

    } catch (error) {
        alert(error.message);
    }
}

// Display customer enquiries
function displayEnquiries(enquiries) {
    const enquiryList = document.getElementById("enquiryList");

    if (enquiries.length === 0) {
        enquiryList.textContent = "No customer enquiries yet.";
        return;
    }

    enquiryList.innerHTML = enquiries.map(enquiry => `
        <div style="border-bottom:1px solid #ddd; padding:12px 0;">
            <strong>${escapeHTML(enquiry.name)}</strong>
            <p>${escapeHTML(enquiry.email)}</p>
            <p>${escapeHTML(enquiry.phone || "")}</p>
            <p>${escapeHTML(enquiry.message)}</p>
        </div>
    `).join("");
}

// Safely display customer text
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Start dashboard
loadDashboard();
