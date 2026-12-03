import { type LinkLike } from "../../components/NavMenu/NavMenu.js";
import { IOC } from "./IOC.js";
import { React } from "./JSX.js";
import { BaseComponent } from "./BaseComponent.js";
import { IComponentRegistry, IRouter } from "./PsudoTypes.js";

export abstract class BasicAppRoot extends BaseComponent<unknown> {
    public constructor() {
        super();
        window.addEventListener("hashchange", () => {
            this.#router.HandleRoute(location.hash);
        });

    }

    public get router(): IRouter {
        return this.#router;
    
    }

    #router:IRouter = IOC.Instance.Service(IRouter);
    #componentRegistry = IOC.Instance.Service<IComponentRegistry>(IComponentRegistry);

    protected setInitialView(view: string) {
        requestAnimationFrame(() => {
            location.hash = view
            this.#router.HandleRoute(location.hash);
        });
    }


    public renderView(view: string, params: { [name: string]: any }, children: Array<string | HTMLElement>) {
        const result = this.#componentRegistry.CreateElement(view, params, children);
        const main = (this.Container as HTMLElement).querySelector("main") ;
        if (main && result) {
            main.innerHTML = "";
            result.Render();
            main.appendChild(result.Container as Node);
        }
    }

    protected abstract menuItems: Array<LinkLike>;

    protected makeContainer(): HTMLElement {
        this.Id = crypto.randomUUID();
        return <div class="appContainer" id={this.Id}></div>;
    }

    public abstract SetParam(name: string, value: any):void;
}