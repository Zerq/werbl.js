import { IOC } from "./IOC.js";
import { IComponentRegistry, IMetaDataService } from "./PsudoTypes.js";
class jsxContext {
    static nameSpace = undefined;
}
export class React {
    static #appendChild = (newElement, elm, metaData) => {
        if (!elm) {
            return;
        }
        const type = metaData.Get(elm);
        if (type.Name === "string") {
            let txt = elm.replace(`
`, "\n");
            newElement.appendChild(document.createTextNode(txt));
            return;
        }
        if (type.Name === "number") {
            newElement.appendChild(document.createTextNode(elm + ""));
            return;
        }
        if (type.Name === "bigint") {
            newElement.appendChild(document.createTextNode(elm + ""));
            return;
        }
        if (type.Name === "boolean") {
            newElement.appendChild(document.createTextNode(elm + ""));
            return;
        }
        if (type.Name === "Date") {
            newElement.appendChild(document.createTextNode(elm.toString()));
            return;
        }
        if (type.Name === "Promise") {
            elm.then(n => this.#appendChild(newElement, n, metaData));
            return;
        }
        newElement.appendChild(elm);
    };
    static #appendChildFragment = (docFrag, child, metaData) => {
        if (!child) {
            return;
        }
        const type = metaData.Get(child);
        if (type.Name === "string") {
            docFrag.appendChild(document.createTextNode(child));
            return;
        }
        if (type.Name === "number") {
            docFrag.appendChild(document.createTextNode(child + ""));
            return;
        }
        if (type.Name === "bigint") {
            docFrag.appendChild(document.createTextNode(child + ""));
            return;
        }
        if (type.Name === "boolean") {
            docFrag.appendChild(document.createTextNode(child + ""));
            return;
        }
        if (type.Name === "Date") {
            docFrag.appendChild(document.createTextNode(child.toString()));
            return;
        }
        if (type.Name === "Promise") {
            child.then(n => this.#appendChildFragment(docFrag, n, metaData));
            return;
        }
        docFrag.appendChild(child);
    };
    static createElement(tag, attributes, ...children) {
        const metaData = IOC.Instance.Service(IMetaDataService);
        const componentRegistry = IOC.Instance.Service(IComponentRegistry);
        if (tag === "xml-namespace") {
            jsxContext.nameSpace = children[0];
            if (jsxContext.nameSpace === "") {
                jsxContext.nameSpace = undefined;
            }
            return;
        }
        if (tag === React.Fragment) {
            const docFrag = document.createDocumentFragment();
            children.forEach(child => {
                this.#appendChildFragment(docFrag, child, metaData);
            });
            return docFrag;
        }
        if (componentRegistry.Has(tag)) {
            const newElement = componentRegistry.CreateElement(tag, attributes, children);
            if (newElement === undefined) {
                throw new Error("");
            }
            return newElement.Container;
        }
        let newElement;
        if (jsxContext.nameSpace === undefined) {
            newElement = document.createElement(tag);
        }
        if (jsxContext.nameSpace !== undefined) {
            newElement = document.createElementNS(jsxContext.nameSpace, tag);
        }
        if (newElement === undefined) {
            throw new Error("could not create element");
        }
        for (const key in attributes) {
            if (key.startsWith("on")) {
                newElement.addEventListener(key.substring(2).toLowerCase(), attributes[key]);
                continue;
            }
            newElement.setAttribute(key, attributes[key]);
        }
        children.forEach(elm => {
            this.#appendChild(newElement, elm, metaData);
        });
        return newElement;
    }
    static Fragment = Symbol.for("react.fragment");
}
export function SetNameSpace(namespace) {
    jsxContext.nameSpace = namespace;
}
//# sourceMappingURL=JSX.js.map