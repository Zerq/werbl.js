import { React } from "./JSX.js";
export function Header(element) {
    return (ctor) => {
        if (ctor == null) {
            throw new Error("no instance?");
        }
        const elm = element;
        const possiblecss = document.getElementById(elm.id);
        if (!possiblecss) {
            document.head.appendChild(element);
        }
    };
}
export function CSS(href, meta) {
    if (!meta || !meta.resolve) {
        return (ctor) => {
            if (ctor == null) {
                throw new Error("no instance?");
            }
            const possiblecss = document.querySelectorAll(`link[rel="stylesheet"][href="{href}"]`);
            if (possiblecss.length === 0) {
                document.head.appendChild(React.createElement("link", { rel: "stylesheet", href: location.origin + href }));
            }
        };
    }
    const url = meta.resolve(href);
    if (url.startsWith("http")) {
        return (ctor) => {
            if (ctor == null) {
                throw new Error("no instance?");
            }
            const possiblecss = document.querySelectorAll(`link[rel="stylesheet"][href="{url}"]`);
            if (possiblecss.length === 0) {
                document.head.appendChild(React.createElement("link", { rel: "stylesheet", href: url }));
            }
        };
    }
    return (ctor) => {
        if (ctor == null) {
            throw new Error("no instance?");
        }
        const possiblecss = document.querySelectorAll(`link[rel="stylesheet"][href="{href}"]`);
        if (possiblecss.length === 0) {
            document.head.appendChild(React.createElement("link", { rel: "stylesheet", href: href }));
        }
    };
}
//# sourceMappingURL=CSS.js.map