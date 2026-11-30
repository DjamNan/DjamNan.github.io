const Media = (() => {
    function parse(line) {
        const match = line.match(/^\s*(photo|video)\s*:\s*(.+?)\s*$/i);
        if (!match) {
            return null;
        }

        const [file, ...rest] = match[2].split("|");
        const src = file.trim();

        if (!/^https?:\/\//i.test(src) && !/\.[a-z0-9]{2,5}$/i.test(src)) {
            return null;
        }

        return { type: match[1].toLowerCase(), src, caption: rest.join("|").trim() };
    }

    function youtubeId(url) {
        const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/);
        return match && match[1];
    }

    async function videoProblem(source) {
        try {
            const response = await fetch(source, { method: "HEAD" });
            return response.ok ? "Video format not supported, convert it to MP4 (H.264)" : "Video file not found";
        } catch (error) {
            return "Video could not be played";
        }
    }

    function render(media, base) {
        const external = /^(https?:\/\/|\/)/i.test(media.src);
        const source = base && !external ? `${base}/${media.src}` : media.src;
        const youtube = media.type === "video" && youtubeId(source);
        let node;

        if (youtube) {
            node = el("iframe", {
                src: `https://www.youtube-nocookie.com/embed/${youtube}`,
                title: media.caption || "Video",
                allow: "fullscreen; encrypted-media; picture-in-picture",
                allowfullscreen: "",
                referrerpolicy: "strict-origin-when-cross-origin"
            });
        } else if (media.type === "video") {
            node = el("video", { src: source, controls: "", playsinline: "", preload: "metadata", "aria-label": media.caption || "Video" });
        } else {
            node = el("img", { src: source, alt: media.caption });
        }

        if (!youtube) {
            node.addEventListener("error", async () => {
                const problem = media.type === "video" ? await videoProblem(source) : "Photo not found";
                node.replaceWith(el("div", { class: "missing" }, `${problem}: ${source}`));
            });
        }

        return el("figure", { class: "media" }, node, media.caption && el("figcaption", null, copy(media.caption)));
    }

    function heading(level, text) {
        return el(`h${level + 2}`, { class: `heading heading-${level}` }, copy(text));
    }

    function blocks(lines, base) {
        const result = [];
        let paragraph = [];
        let items = [];

        function flushParagraph() {
            if (paragraph.length) {
                result.push(el("p", null, copy(paragraph.join("\n").trim())));
                paragraph = [];
            }
        }

        function flushList() {
            if (items.length) {
                result.push(el("ul", { class: "marks" }, items));
                items = [];
            }
        }

        function flush() {
            flushParagraph();
            flushList();
        }

        lines.forEach((line) => {
            const media = parse(line);
            const title = line.match(/^\s*(#{2,3}(?!#)|#(?=\s))\s*(.+?)\s*$/);
            const item = line.match(/^\s*([+\-*])\s+(.+?)\s*$/);

            if (item) {
                const marks = { "+": "mark-plus", "-": "mark-minus" };
                flushParagraph();
                items.push(el("li", { class: marks[item[1]] }, copy(item[2])));
                return;
            }

            flushList();

            if (title) {
                flush();
                result.push(heading(title[1].length, title[2]));
            } else if (media) {
                flush();
                result.push(render(media, base));
            } else if (!line.trim()) {
                flush();
            } else {
                paragraph.push(line);
            }
        });

        flush();

        return result;
    }

    return { blocks, heading };
})();
