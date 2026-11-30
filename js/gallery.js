const Gallery = (() => {
    const dialog = document.getElementById("lightbox");
    const image = document.getElementById("lightbox-image");
    const caption = document.getElementById("lightbox-caption");
    let items = [];
    let index = 0;

    function show(position) {
        index = (position + items.length) % items.length;
        image.src = items[index].src;
        image.alt = items[index].caption;
        caption.textContent = `${items[index].caption} (${index + 1} of ${items.length})`;
    }

    function open(list, position) {
        items = list;
        show(position);
        dialog.showModal();
    }

    function render(list) {
        const available = [...list];

        return el("div", { class: "gallery" }, list.map((item) => {
            const thumbnail = el("img", { src: item.src, alt: "", loading: "lazy" });
            const button = el("button", {
                type: "button",
                class: "thumb",
                onclick: () => {
                    const usable = available.filter(Boolean);
                    open(usable, usable.indexOf(item));
                }
            }, thumbnail, el("span", null, copy(item.caption)));

            thumbnail.addEventListener("error", () => {
                available[list.indexOf(item)] = null;
                button.disabled = true;
                thumbnail.replaceWith(el("span", { class: "missing" }, `Image not found: ${item.src}`));
            });

            return button;
        }));
    }

    document.getElementById("lightbox-prev").addEventListener("click", () => show(index - 1));
    document.getElementById("lightbox-next").addEventListener("click", () => show(index + 1));
    document.getElementById("lightbox-close").addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            show(index - 1);
        }
        if (event.key === "ArrowRight") {
            show(index + 1);
        }
    });

    return { render, close: () => dialog.close() };
})();
