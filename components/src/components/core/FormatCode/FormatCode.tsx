import { CSS,Component,BaseComponent } from "@werbl";
import { AnyElement } from "@werbl";

@CSS("./FormatCode.css", import.meta)
@Component("format-code")
export class FormatCode extends BaseComponent<string> {
    protected makeContainer(): AnyElement {
        return this.makeContainerDefault(FormatCode, { tagType: "code", class: "formatedCode" });
    }

    public SetParam(name: string, value: any) {
        if (name === "text") {
            this.Model = value;
        }

        if (this.IsInitialized) {
            this.Render();
        }
    }

    protected View(): AnyElement {
        if (!this.Model) {
            return "";
        }

        return this.Model;
    }
}
