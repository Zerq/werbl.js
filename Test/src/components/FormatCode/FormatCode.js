var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var FormatCode_1;
import { CSS, Component, BaseComponent } from "@werbl";
let FormatCode = FormatCode_1 = class FormatCode extends BaseComponent {
    makeContainer() {
        return this.makeContainerDefault(FormatCode_1, { tagType: "code", class: "formatedCode" });
    }
    SetParam(name, value) {
        if (name === "text") {
            this.Model = value;
        }
        if (this.IsInitialized) {
            this.Render();
        }
    }
    View() {
        if (!this.Model) {
            return "";
        }
        return this.Model;
    }
};
FormatCode = FormatCode_1 = __decorate([
    CSS("./FormatCode.css", import.meta),
    Component("format-code")
], FormatCode);
export { FormatCode };
//# sourceMappingURL=FormatCode.js.map