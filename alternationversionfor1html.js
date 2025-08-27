    class BlogApp {
        constructor() {
        // DOM refs
        this.titleInput = document.getElementById("title");
        this.topicInput = document.getElementById("topic");
        this.blogInput = document.getElementById("blog");
        this.blogsContainer = document.querySelector(".blogs");
        this.form = document.querySelector("form");
        this.searchInput = document.getElementById("search");
        this.toggleBtn = document.querySelector(".themetoggle");
        this.modal = document.getElementById("myModal");
        this.openBtn = document.getElementById("myBtn");
        this.closeBtn = document.querySelector(".close");
    
        // State
        this.data = [
            { id: 1, title: "JavaScript Basics", topic: "JS", blog: "Learn variables, loops, and functions" },
            { id: 2, title: "React Guide", topic: "React", blog: "Hooks, components, state, and props" },
            { id: 3, title: "Node.js Intro", topic: "Backend", blog: "Server-side JavaScript" },
        ];
        this.filteredData = [...this.data];
        this.editId = null;
    
        // Init app
        this.bindEvents();
        this.render();
        this.initTheme();
        }
    
        // Attach all event listeners
        bindEvents() {
        this.form.addEventListener("submit", (e) => this.handleSubmit(e));
        this.searchInput.addEventListener("input", this.debounce((e) => this.handleSearch(e.target.value), 300));
    
        // Event delegation for edit/delete
        this.blogsContainer.addEventListener("click", (e) => {
            if (e.target.matches(".edit-btn")) {
            this.startEdit(Number(e.target.dataset.id));
            }
            if (e.target.matches(".delete-btn")) {
            this.deleteBlog(Number(e.target.dataset.id));
            }
        });
    
        // Theme toggle
        this.toggleBtn.addEventListener("click", () => this.toggleTheme());
    
        // Modal controls
        this.openBtn.addEventListener("click", () => (this.modal.style.display = "block"));
        this.closeBtn.addEventListener("click", () => (this.modal.style.display = "none"));
        window.addEventListener("click", (e) => {
            if (e.target === this.modal) this.modal.style.display = "none";
        });
        }

        escapeHTML(str) {
            return str.replace(/[&<>'"]/g, (char) =>
                ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char])
            );
            }
    
        // Render all blogs
        render() {
        this.blogsContainer.innerHTML = "";
    
        if (this.filteredData.length === 0) {
            this.blogsContainer.innerHTML = "<p>No blogs found.</p>";
            return;
        }
    
        const fragment = document.createDocumentFragment();
    
        this.filteredData
            .slice() // clone
            .reverse() // newest first
            .forEach(({ id, title, topic, blog }) => {
            const blogDiv = document.createElement("div");
            blogDiv.className = "blog-item";
            blogDiv.innerHTML = `
                <h1>${this.escapeHTML(title)}</h1>
                <h3>${this.escapeHTML(topic)}</h3>
                <p>${this.escapeHTML(blog)}</p>
                <p><small>ID: ${id}</small></p>
                <button class="edit-btn" data-id="${id}">Edit</button>
                <button class="delete-btn" data-id="${id}">Delete</button>
            `;
            fragment.appendChild(blogDiv);
            });
    
        this.blogsContainer.appendChild(fragment);
        }
    
        // Handle form submit
        handleSubmit(e) {
        e.preventDefault();
        const title = this.titleInput.value.trim();
        const topic = this.topicInput.value.trim();
        const blog = this.blogInput.value.trim();
    
        if (!title || !topic || !blog) return;
    
        if (this.editId !== null) {
            this.data = this.data.map((item) =>
            item.id === this.editId ? { ...item, title, topic, blog } : item
            );
            this.editId = null;
        } else {
            this.data.push({ id: Date.now(), title, topic, blog });
        }
    
        this.filteredData = [...this.data];
        this.form.reset();
        this.render();
        }
    
        // Edit blog
        startEdit(id) {
        const item = this.data.find((b) => b.id === id);
        if (!item) return;
        this.titleInput.value = item.title;
        this.topicInput.value = item.topic;
        this.blogInput.value = item.blog;
        this.editId = id;
        }
    
        // Delete blog
        deleteBlog(id) {
        if (!confirm("Are you sure you want to delete this blog?")) return;
        this.data = this.data.filter((item) => item.id !== id);
        this.filteredData = [...this.data];
        this.render();
        }
    
        // Search blogs
        handleSearch(query) {
        query = query.toLowerCase();
        this.filteredData = this.data.filter(
            (item) =>
            item.title.toLowerCase().includes(query) ||
            item.topic.toLowerCase().includes(query) ||
            item.blog.toLowerCase().includes(query)
        );
        this.render();
        }
    
        // Debounce util
        debounce(fn, delay) {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
        }
    
        // Escape HTML (security)
        escapeHTML(str) {
        return str.replace(/[&<>'"]/g, (char) =>
            ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char])
        );
        }
    
        // Theme
        initTheme() {
        const saved = localStorage.getItem("theme") || "light";
        document.documentElement.setAttribute("data-theme", saved);
        this.toggleBtn.textContent = saved === "dark" ? "Dark → Light" : "Light → Dark";
        }
    
        toggleTheme() {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
        this.toggleBtn.textContent = next === "dark" ? "Dark → Light" : "Light → Dark";
        }
    }
    
    // Boot the app
    document.addEventListener("DOMContentLoaded", () => new BlogApp());
    