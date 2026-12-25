
/* =====================================
   CAMPUSVAULT - JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const uploadForm = document.getElementById("upload-form");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const resourceList = document.getElementById("resource-list");

    const STORAGE_KEY = "campusVaultResources";

    const categoryNames = {
        notes: "STUDY NOTES",
        papers: "QUESTION PAPERS",
        programming: "PROGRAMMING",
        books: "REFERENCE BOOKS"
    };

    const categoryIcons = {
        notes: "📘",
        papers: "📝",
        programming: "💻",
        books: "📖"
    };

    const categoryColors = {
        notes: "purple",
        papers: "orange",
        programming: "green",
        books: "pink"
    };

    // Get saved resources safely
    function getSavedResources() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return Array.isArray(saved) ? saved : [];
        } catch {
            return [];
        }
    }

    // Save resources
    function saveResources(resources) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(resources)
        );
    }

    // Create resource card
    function createResourceCard(resource) {

        const article = document.createElement("article");
        article.className = "resource-card";
        article.dataset.category = resource.category;

        const top = document.createElement("div");
        top.className = "resource-top";

        const icon = document.createElement("span");
        icon.className =
            "resource-icon " + categoryColors[resource.category];
        icon.textContent = categoryIcons[resource.category];

        const type = document.createElement("span");
        type.className = "resource-type";
        type.textContent = categoryNames[resource.category];

        top.append(icon, type);

        const title = document.createElement("h3");
        title.textContent = resource.title;

        const description = document.createElement("p");
        description.textContent = resource.subject;

        const meta = document.createElement("div");
        meta.className = "resource-meta";

        const subject = document.createElement("span");
        subject.textContent = resource.subject;

        const format = document.createElement("span");
        format.textContent = "LINK";

        meta.append(subject, format);

        const link = document.createElement("a");
        link.href = resource.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View Resource →";

        article.append(top, title, description, meta, link);

        return article;
    }

    // Display saved resources
    function loadSavedResources() {

        const resources = getSavedResources();

        resources.forEach(resource => {
            resourceList.appendChild(
                createResourceCard(resource)
            );
        });

    }

    // Assign categories to sample resources
    function assignSampleCategories() {

        const cards = resourceList.querySelectorAll(
            ".resource-card:not([data-category])"
        );

        cards.forEach((card, index) => {

            let category = "notes";

            if (index === 1) {
                category = "programming";
            } else if (index === 2) {
                category = "programming";
            }

            card.dataset.category = category;

        });

    }

    // Search and filter resources
    function filterResources() {

        const searchText = searchInput.value
            .trim()
            .toLowerCase();

        const selectedCategory = categoryFilter.value;

        const cards = resourceList.querySelectorAll(
            ".resource-card"
        );

        let visibleCount = 0;

        const oldMessage = resourceList.querySelector(
            ".no-results"
        );

        if (oldMessage) {
            oldMessage.remove();
        }

        cards.forEach(card => {

            const text = card.textContent.toLowerCase();

            const matchesSearch =
                text.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            const shouldShow =
                matchesSearch && matchesCategory;

            card.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCount++;
            }

        });

        if (visibleCount === 0) {

            const message = document.createElement("div");
            message.className = "no-results";
            message.textContent =
                "No resources found. Try another search or category.";

            resourceList.appendChild(message);

        }

    }

    // Validate resource URL
    function isValidURL(value) {

        try {
            const url = new URL(value);

            return (
                url.protocol === "https:" ||
                url.protocol === "http:"
            );

        } catch {
            return false;
        }

    }

    // Upload resource
    uploadForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title = document
            .getElementById("title")
            .value.trim();

        const subject = document
            .getElementById("subject")
            .value.trim();

        const category = document
            .getElementById("category")
            .value;

        const url = document
            .getElementById("resourceLink")
            .value.trim();

        if (!title || !subject || !category || !url) {
            alert("Please fill all fields.");
            return;
        }

        if (!isValidURL(url)) {
            alert("Please enter a valid HTTP or HTTPS resource URL.");
            return;
        }

        const resource = {
            id: Date.now(),
            title: title,
            subject: subject,
            category: category,
            url: url,
            createdAt: new Date().toISOString()
        };

        const resources = getSavedResources();

        resources.unshift(resource);

        try {
            saveResources(resources);
        } catch (error) {
            alert("Unable to save resource. Browser storage may be full.");
            return;
        }

        resourceList.prepend(
            createResourceCard(resource)
        );

        uploadForm.reset();

        searchInput.value = "";
        categoryFilter.value = "all";

        filterResources();

        alert("Resource shared successfully!");

        document.getElementById("resources")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

    // Search event
    searchInput.addEventListener(
        "input",
        filterResources
    );

    // Category filter event
    categoryFilter.addEventListener(
        "change",
        filterResources
    );

    // Initialize application
  assignSampleCategories();
loadSavedResources();

// SEARCH AND CATEGORY FILTER
searchInput.addEventListener("input", filterResources);
categoryFilter.addEventListener("change", filterResources);

filterResources();

const heroSearch = document.getElementById("heroSearch");

heroSearch.addEventListener("input", function () {
    document.getElementById("searchInput").value = this.value;
    filterResources();

    document.getElementById("resources").scrollIntoView({
        behavior: "smooth"
    });
});

});
