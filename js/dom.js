function el(tag, props, ...children) {
    const node = document.createElement(tag);

    Object.entries(props || {}).forEach(([key, value]) => {
        if (key.startsWith("on")) {
            node.addEventListener(key.slice(2), value);
        } else if (value !== undefined && value !== null) {
            node.setAttribute(key, value);
        }
    });

    children.flat(Infinity).forEach((child) => {
        if (child !== undefined && child !== null && child !== false) {
            node.append(child);
        }
    });

    return node;
}

function copy(value) {
    const marker = "[Placeholder]";

    if (!value.startsWith(marker)) {
        return value;
    }

    return el("span", { class: "placeholder" }, value);
}
