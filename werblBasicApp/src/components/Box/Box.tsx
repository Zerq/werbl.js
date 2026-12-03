import { BaseComponent, Component, React, CSS } from "@werbl";
import type { AnyElement } from "@werbl";

declare type Orientation = "Vertical" | "Horizontal" | "V" | "H";

@CSS("./Box.css", import.meta)
@Component("box")
export class Box extends BaseComponent<Orientation> {
    protected ViewAsync?: () => Promise<AnyElement>;
    protected makeContainer(): AnyElement {
        const defaultOrientation: Orientation = "Vertical";
        const result = this.makeContainerDefault(Box, { "class": "Box", "data-orientation": defaultOrientation } as any);
        if (result === undefined) {
            throw Error("failed to make default container");
        }
        return result;

    }

    public SetParam(name: string, value: any) {
        if (name === "orientation") {
            this.Model = value as Orientation;
            (this.Container as HTMLElement).setAttribute("data-orientation", this.Model);
        }
    }

    protected View(): AnyElement {
        if (typeof (this.children) === "object" && Object.getPrototypeOf(this.children).constructor.name === "Array") {
            return <>{...this.children}</>;
        }

        return <div></div>;
    }
}