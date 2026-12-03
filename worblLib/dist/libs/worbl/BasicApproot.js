import { IOC } from "./IOC.js";
import { React } from "./JSX.js";
import { BaseComponent } from "./BaseComponent.js";
import { IComponentRegistry, IRouter } from "./PsudoTypes.js";
export class BasicAppRoot extends BaseComponent {
    constructor() {
        super();
        window.addEventListener("hashchange", () => {
            this.#router.HandleRoute(location.hash);
        });
    }
    get router() {
        return this.#router;
    }
    #router = IOC.Instance.Service(IRouter);
    #componentRegistry = IOC.Instance.Service(IComponentRegistry);
    setInitialView(view) {
        requestAnimationFrame(() => {
            location.hash = view;
            this.#router.HandleRoute(location.hash);
        });
    }
    renderView(view, params, children) {
        const result = this.#componentRegistry.CreateElement(view, params, children);
        const main = this.Container.querySelector("main");
        if (main && result) {
            main.innerHTML = "";
            result.Render();
            main.appendChild(result.Container);
        }
    }
    makeContainer() {
        this.Id = crypto.randomUUID();
        return React.createElement("div", { class: "appContainer", id: this.Id });
    }
}
//# sourceMappingURL=BasicApproot.js.map