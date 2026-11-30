(() => {
    const form = document.getElementById("console-form");
    const input = document.getElementById("console-input");
    const output = document.getElementById("console-output");
    const projects = window.PORTFOLIO.projects;
    const pages = ["home", "about", "projects", "skills", "contact"];
    const names = ["help", ...pages, "open", "logs", "ls", "clear"];
    const history = [];
    let cursor = 0;

    function print(text, type) {
        output.hidden = false;
        output.append(el("div", { class: type }, text));
        output.scrollTop = output.scrollHeight;
    }

    function clear() {
        output.replaceChildren();
        output.hidden = true;
    }

    function findProject(query) {
        const needle = query.toLowerCase().replace(/\s+/g, "-").replace(/\/$/, "");
        return needle && projects.find((project) => project.id.startsWith(needle));
    }

    function help() {
        print([
            "home, about, projects, skills, contact   go to a page",
            "open <project>                           open a project",
            "logs <number>                            show a sprint's logs",
            "ls                                       list pages and projects",
            "clear                                    clear this terminal",
            "Tab completes a command, arrow up repeats one."
        ].join("\n"));
    }

    function run(raw) {
        const text = raw.trim();
        if (!text) {
            return;
        }

        history.push(text);
        cursor = history.length;

        const [first, ...rest] = text.split(/\s+/);
        const command = first.toLowerCase();
        const argument = rest.join(" ");

        if (command === "clear") {
            clear();
            return;
        }

        print(`$ ${text}`, "echo");

        if (command === "help") {
            help();
        } else if (command === "ls") {
            print(`Pages: ${pages.join(", ")}\nProjects: ${projects.map((project) => project.id).join(", ")}`);
        } else if (pages.includes(command)) {
            Router.go(command === "home" ? "" : command);
            print(`Opened ${command}.`);
        } else if (command === "open" || command === "cd") {
            const project = findProject(argument);

            if (project) {
                Router.go(`projects/${project.id}`);
                print(`Opened ${project.title}.`);
            } else if (pages.includes(argument.toLowerCase())) {
                Router.go(argument.toLowerCase() === "home" ? "" : argument.toLowerCase());
                print(`Opened ${argument.toLowerCase()}.`);
            } else if (command === "cd" && ["", "~", ".."].includes(argument)) {
                Router.go("");
                print("Opened home.");
            } else {
                print(`No project called "${argument}". Try: ${projects.map((item) => item.id).join(", ")}`, "error");
            }
        } else if (command === "logs") {
            const project = projects.find((item) => item.sprints?.length);
            const sprint = project?.sprints[Number(argument || 1) - 1];

            if (sprint) {
                Router.go(`projects/${project.id}/${sprint.id}`);
                print(`Opened ${sprint.name} of ${project.title}.`);
            } else {
                print(`There is no sprint "${argument}".`, "error");
            }
        } else {
            print(`Command not found: ${command}. Type help to see all commands.`, "error");
        }
    }

    function complete() {
        const value = input.value.toLowerCase();
        const opening = value.match(/^(open|cd)\s+(.*)$/);
        const options = opening ? projects.map((project) => `${opening[1]} ${project.id}`) : names;
        const matches = options.filter((option) => option.startsWith(value) && option !== value);

        if (!value || !matches.length) {
            return false;
        }

        if (matches.length === 1) {
            input.value = matches[0] === "open" ? "open " : matches[0];
        } else {
            print(matches.join("   "));
        }

        return true;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        run(input.value);
        input.value = "";
    });

    input.addEventListener("keydown", (event) => {
        if (event.key === "Tab" && !event.shiftKey && complete()) {
            event.preventDefault();
        } else if (event.key === "ArrowUp" && cursor > 0) {
            event.preventDefault();
            cursor -= 1;
            input.value = history[cursor];
        } else if (event.key === "ArrowDown" && cursor < history.length) {
            event.preventDefault();
            cursor += 1;
            input.value = history[cursor] || "";
        } else if (event.key === "Escape") {
            clear();
        }
    });

    document.querySelector(".nav").addEventListener("click", clear);

    document.getElementById("console-help").addEventListener("click", () => {
        clear();
        help();
    });

    document.addEventListener("keydown", (event) => {
        const typing = event.target.matches("input, textarea");

        if (event.key === "/" && !typing && !document.querySelector("dialog[open]")) {
            event.preventDefault();
            input.focus();
        }
    });
})();
