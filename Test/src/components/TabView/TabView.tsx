import { BaseComponent,Component, React,CSS } from "@werbl";
import type { AnyElement } from "@werbl";

@CSS("./TabView.css", import.meta)
//@CSS("/libs/worbl/Components/TabView/TabView.css")
@Component("tabview")
export class TabView extends BaseComponent<number> {
    protected ViewAsync?: () => Promise<AnyElement>;
    public constructor() {
        super();
        this.Model = 0;
    }

    protected makeContainer(): AnyElement {
        return this.makeContainerDefault(TabView, { "class": "TabView" } as any);
    }
    
    public SetParam(name: string, value: any) {
        if (name === "index") {
            this.Model = value;
        }
    }

    readonly #click = (index: number) => {
        this.Model = index;
        this.Render();
    };

    protected View(): AnyElement {

        if (typeof (this.children) === "object" && Object.getPrototypeOf(this.children).constructor.name === "Array") {
            return <>
                <ul>
                    {...this.children.map((n, index) => 
                    {
                        if (index === this.Model){
                         return  <li class="selected" onClick={() => this.#click(index)}>{(n as HTMLElement).title}</li>;
                        }else {
                             return  <li onClick={() => this.#click(index)}>{(n as HTMLElement).title}</li>;
                        }
                    }
                   )}
                </ul>
                <div class="content">
                {this.children[this.Model]}
                </div>
            </>;
        }
        return <></>;
    }
}