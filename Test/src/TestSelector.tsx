import { BaseComponent, Component, CSS, React } from "./libs/worbl/index.js";
import type { AnyElement } from "./libs/worbl/index.js";

@CSS("./TestSelector.css", import.meta)
@Component("test-selector")
export class TestSelector extends BaseComponent<null> {

    public constructor() {
        super();
        this.Render();

        setTimeout(() => {
            this.RenderAsync();
        }, 2000);
    }

    protected makeContainer(): AnyElement {
        return this.makeContainerDefault(TestSelector, { tagType: "ul", class: "testclass123" });
    }
    public SetParam(name: string, value: any): void {


        if (this.IsInitialized) {
            this.Render();
        }
    }


    protected readonly ViewAsync = async () => {
        return <>
            <li>One</li>
            <li>Two</li>
            <li>Three</li>
        </>;
    };
    public count = 0;

    protected View(): AnyElement {
        this.count++;

        return <>
            <li>One</li>
            <li>Two</li>
            <li>Three</li>
        </> as unknown as AnyElement;
    }
}
