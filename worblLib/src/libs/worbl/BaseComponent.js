import { IOC } from "./IOC.js";
import { IComponentRegistry } from "./PsudoTypes.js";
/**
 * @param queryString selector must point to a valid components container element
 * @returns instance of the component.
 */
export function GetComponent(queryString) {
    return document.querySelector(queryString).Component;
}
export class BaseComponent {
    Model;
    #container;
    #id;
    get Id() {
        if (this.#id === undefined) {
            throw Error("Component Id not assigned before request!");
        }
        return this.#id;
    }
    set Id(val) {
        this.#id = val;
    }
    get Container() {
        return this.#container;
    }
    constructor() {
        this.#container = this.makeContainer();
        this.Container.Component = this;
    }
    IsInitialized = false;
    children = [];
    SetChildren(children) {
        this.children = children;
    }
    makeContainerDefault(ctr, params = { tagType: undefined, class: undefined }) {
        this.Id = crypto.randomUUID();
        ;
        const componentRegistry = IOC.Instance.Service(IComponentRegistry);
        /*optional params --> */
        const element = document.createElement(params.tagType ?? "div");
        if (params.class) {
            element.className = params.class;
        }
        /*<-- optional params  */
        const tag = componentRegistry.GetTag(ctr);
        if (tag === undefined) {
            throw new Error(`MakeContainrDefault could not find the specified tag "${tag}"`);
        }
        element.setAttribute("data-tagtype", tag);
        element.id = this.Id;
        return element;
    }
    RenderAsync = async () => {
        this.#container.innerHTML = "";
        const view = await this.ViewAsync?.() ?? undefined;
        if (view === undefined) {
            return;
        }
        if (view !== null) {
            this.#container.appendChild(view);
        }
        requestAnimationFrame(() => {
            this.postRender?.();
        });
    };
    Render() {
        this.#container.innerHTML = "";
        const view = this.View();
        if (view !== null && typeof (view) === "string") {
            this.#container.textContent = view;
        }
        else if (view !== null && typeof (view) === "bigint") {
            this.#container.textContent = view.toString();
        }
        else if (view !== null && typeof (view) === "number") {
            this.#container.textContent = view.toString();
        }
        else if (view !== null && typeof (view) === "boolean") {
            this.#container.textContent = view.toString();
        }
        else if (view !== null && typeof (view) === "symbol") {
        }
        else if (view !== null && typeof (view) === "function") {
        }
        else if (view !== null && typeof (view) === "undefined") {
        }
        else if (view !== null) {
            this.#container.appendChild(view);
        }
        requestAnimationFrame(() => {
            this.postRender?.();
        });
    }
}
//# sourceMappingURL=BaseComponent.js.map