const Router = (() => {
    const view = document.getElementById("view");
    const path = document.getElementById("path");
    const links = document.querySelectorAll(".nav a");
    let firstRender = true;

    function render() {
        const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
        const [page = "", id, sprint] = parts;
        const project = window.PORTFOLIO.projects.find((item) => item.id === id);
        const pages = { "": Views.home, about: Views.about, projects: Views.projects, skills: Views.skills, contact: Views.contact };

        let content;
        let title = page ? page.charAt(0).toUpperCase() + page.slice(1) : "Portfolio";

        if (page === "projects" && project) {
            content = Views.project(project, sprint);
            title = project.title;
        } else if (Object.hasOwn(pages, page) && !id) {
            content = pages[page]();
        } else {
            content = Views.notFound();
            title = "Page not found";
        }

        Gallery.close();
        view.replaceChildren(...content.flat(2));
        document.title = `Djamal - ${title}`;
        path.textContent = parts.length ? `guest@portfolio:~/${parts.slice(0, 2).join("/")}` : "guest@portfolio:~";

        links.forEach((link) => {
            if (link.dataset.route === page) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        window.scrollTo(0, 0);

        if (!firstRender && document.activeElement.id !== "console-input") {
            view.focus({ preventScroll: true });
        }

        if (sprint) {
            document.getElementById("sprint-logs")?.scrollIntoView();
        }

        firstRender = false;
    }

    function go(route) {
        const target = `#/${route}`;

        if (location.hash === target) {
            render();
        } else {
            location.hash = target;
        }
    }

    document.getElementById("skip-link").addEventListener("click", (event) => {
        event.preventDefault();
        view.focus();
    });

    window.addEventListener("hashchange", render);
    render();

    return { go };
})();
