const Views = (() => {
    const data = window.PORTFOLIO;

    function commandLine(command) {
        return el("p", { class: "command-line" }, "$ ", el("b", null, command));
    }

    function tags(items) {
        return el("ul", { class: "tags" }, items.map((item) => el("li", null, copy(item))));
    }

    function bullets(items) {
        return el("ul", { class: "bullets" }, items.map((item) => el("li", null, copy(item))));
    }

    function projectList(headingTag) {
        return el("ul", { class: "project-list" }, data.projects.map((project) => el("li", { class: "project-row" },
            el("div", null,
                el(headingTag, null, project.title),
                el("p", { class: "role" }, project.role),
                el("p", null, copy(project.summary)),
                tags(project.tags)
            ),
            el("a", { class: "button", href: `#/projects/${project.id}`, "aria-label": `View project ${project.title}` }, "View project")
        )));
    }

    function home() {
        return [
            commandLine("welcome"),
            el("h1", null, "Hi, I'm Djamal."),
            el("p", { class: "lead" }, data.intro),
            el("div", { class: "actions" },
                el("a", { class: "button primary", href: "#/projects" }, "View my projects"),
                el("a", { class: "button", href: "#/contact" }, "Get in touch")
            ),
            el("section", { class: "block" }, el("h2", null, "Projects"), projectList("h3"))
        ];
    }

    function about() {
        return [
            commandLine("about"),
            el("h1", null, "About me"),
            data.about.map((text) => el("p", null, text)),
            el("dl", { class: "facts" }, data.facts.map(([term, value]) => [el("dt", null, term), el("dd", null, value)]))
        ];
    }

    function projects() {
        return [commandLine("projects"), el("h1", null, "Projects"), projectList("h2")];
    }

    function skills() {
        return [
            commandLine("skills"),
            el("h1", null, "Technical skills"),
            el("section", { class: "block" },
                el("h2", null, "Languages"),
                el("ul", { class: "levels" }, data.languages.map(([name, level]) =>
                    el("li", null, el("span", null, name), el("span", null, level))
                ))
            ),
            data.skillGroups.map((group) => el("section", { class: "block" }, el("h2", null, group.title), tags(group.items)))
        ];
    }

    function contact() {
        const { message, email, linkedin, discord } = data.contact;
        const copyButton = el("button", { type: "button", class: "button", "aria-live": "polite" }, "Copy username");

        copyButton.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(discord);
                copyButton.textContent = "Username copied";
            } catch (error) {
                copyButton.textContent = `Copy by hand: ${discord}`;
            }
            setTimeout(() => {
                copyButton.textContent = "Copy username";
            }, 2500);
        });

        return [
            commandLine("contact"),
            el("h1", null, "Get in touch"),
            el("p", { class: "lead" }, message),
            el("ul", { class: "contact-list" },
                el("li", null, el("span", null, "Email: ", el("a", { href: `mailto:${email}` }, email))),
                el("li", null, el("span", null, "LinkedIn: ", el("a", { href: linkedin, target: "_blank", rel: "noopener" }, "Djamal Nanhekhan"))),
                el("li", null, el("span", null, `Discord: ${discord}`), copyButton)
            )
        ];
    }

    function project(item, sprint) {
        const blocks = item.sections.map((section) => ({
            title: section.title,
            content: section.list ? bullets(section.list) : Media.blocks(section.text.flatMap((item) => [...item.split("\n"), ""]))
        }));

        if (item.gallery && item.gallery.length) {
            blocks.push({ title: "Gallery", content: Gallery.render(item.gallery) });
        }

        if (item.sprints && item.sprints.length) {
            blocks.push({ title: "Sprint logs", id: "sprint-logs", content: Logs.render(item, sprint) });
        }

        const sections = blocks.map((block) =>
            el("section", { class: "block", id: block.id, tabindex: "-1" }, el("h2", null, block.title), block.content)
        );

        return [
            commandLine(`open ${item.id}`),
            el("h1", null, item.title),
            el("p", { class: "role" }, `My role: ${item.role}`),
            el("p", { class: "lead" }, copy(item.summary)),
            tags(item.tags),
            el("div", { class: "actions" },
                item.links.map((link) => el("a", { class: "button primary", href: link.url, target: "_blank", rel: "noopener" }, link.label)),
                el("a", { class: "button", href: "#/projects" }, "All projects")
            ),
            el("nav", { class: "jump", "aria-label": "On this page" }, blocks.map((block, position) =>
                el("button", {
                    type: "button",
                    onclick: () => {
                        sections[position].scrollIntoView({ block: "start" });
                        sections[position].focus({ preventScroll: true });
                    }
                }, block.title)
            )),
            sections
        ];
    }

    function notFound() {
        return [
            commandLine("open ?"),
            el("h1", null, "Page not found"),
            el("p", null, "This page does not exist. Pick a page from the menu above."),
            el("div", { class: "actions" }, el("a", { class: "button primary", href: "#/" }, "Go to home"))
        ];
    }

    return { home, about, projects, skills, contact, project, notFound };
})();
