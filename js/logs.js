const Logs = (() => {
    function parse(raw) {
        const lines = raw.replace(/^﻿/, "").replace(/\r/g, "").split("\n");
        const log = { title: "", date: "", photos: [], paragraphs: [] };
        let start = 0;

        while (start < lines.length) {
            const match = lines[start].match(/^(title|date|photo)\s*:\s*(.*)$/i);
            if (!match) {
                break;
            }

            const key = match[1].toLowerCase();
            const value = match[2].trim();

            if (key === "photo") {
                const [file, ...rest] = value.split("|");
                if (file.trim()) {
                    log.photos.push({ file: file.trim(), caption: rest.join("|").trim() });
                }
            } else {
                log[key] = value;
            }

            start += 1;
        }

        log.paragraphs = lines.slice(start).join("\n").split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);

        return log;
    }

    function renderLog(log, folder) {
        return el("article", { class: "log" },
            el("h3", null, copy(log.title || "Untitled log")),
            log.date && el("time", null, log.date),
            log.paragraphs.map((text) => el("p", null, copy(text))),
            log.photos.map((photo) => {
                const source = `${folder}/${photo.file}`;
                const image = el("img", { src: source, alt: photo.caption || log.title, loading: "lazy" });

                image.addEventListener("error", () => {
                    image.replaceWith(el("div", { class: "missing" }, `Photo not found: ${source}`));
                });

                return el("figure", null, image, photo.caption && el("figcaption", null, copy(photo.caption)));
            })
        );
    }

    async function load(folder, file) {
        try {
            const response = await fetch(`${folder}/${file}`, { cache: "no-cache" });
            if (!response.ok) {
                throw new Error(response.status);
            }
            return renderLog(parse(await response.text()), folder);
        } catch (error) {
            const message = location.protocol === "file:"
                ? "Logs only load through a web server. Run \"python -m http.server\" in the portfolio folder and open http://localhost:8000."
                : `This log could not be loaded: ${folder}/${file}`;

            return el("p", { class: "status" }, message);
        }
    }

    function render(project, activeSprint) {
        const panel = el("div", { class: "tab-panel", role: "tabpanel", id: "log-panel", tabindex: "0" });
        let current = null;

        const tabs = project.sprints.map((sprint, position) => el("button", {
            type: "button",
            role: "tab",
            id: `tab-${sprint.id}`,
            "aria-controls": "log-panel",
            onclick: () => {
                select(position);
                history.replaceState(null, "", `#/projects/${project.id}/${sprint.id}`);
            },
            onkeydown: (event) => {
                const steps = { ArrowLeft: position - 1, ArrowRight: position + 1, Home: 0, End: project.sprints.length - 1 };
                if (!(event.key in steps)) {
                    return;
                }
                event.preventDefault();
                const next = (steps[event.key] + tabs.length) % tabs.length;
                tabs[next].focus();
                tabs[next].click();
            }
        }, sprint.name));

        async function select(position) {
            const sprint = project.sprints[position];
            current = sprint.id;

            tabs.forEach((tab, number) => {
                tab.setAttribute("aria-selected", String(number === position));
                tab.tabIndex = number === position ? 0 : -1;
            });
            panel.setAttribute("aria-labelledby", `tab-${sprint.id}`);

            if (!sprint.logs.length) {
                panel.replaceChildren(el("p", { class: "status" }, `No logs for ${sprint.name} yet.`));
                return;
            }

            panel.replaceChildren(el("p", { class: "status" }, "Loading logs..."));

            const folder = `${project.logFolder}/${sprint.id}`;
            const entries = await Promise.all(sprint.logs.map((file) => load(folder, file)));

            if (current === sprint.id) {
                panel.replaceChildren(...entries);
            }
        }

        const wanted = project.sprints.findIndex((sprint) => sprint.id === activeSprint);
        select(Math.max(wanted, 0)).then(() => {
            if (wanted >= 0) {
                document.getElementById("sprint-logs")?.scrollIntoView();
            }
        });

        return [el("div", { class: "tabs", role: "tablist", "aria-label": "Sprints" }, tabs), panel];
    }

    return { render };
})();
