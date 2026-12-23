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
        return this.makeContainerDefault(TestSelector, { tagType: "ul" });
    }
    public SetParam(name: string, value: any): void { }


    protected readonly ViewAsync = async () => {
        return <>
            <li>One</li>
            <li>Two</li>
            <li>Three</li>
        </>;
    };

    protected View(): AnyElement {
        return <>
            <li>One</li>
            <li>Two</li>
            <li>Three</li>
        </> as unknown as AnyElement;
    }
}
