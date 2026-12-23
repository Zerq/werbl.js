var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var TestSelector_1;
import { BaseComponent, Component, React, CSS } from "./libs/worbl/index.js";
let TestSelector = TestSelector_1 = class TestSelector extends BaseComponent {
    constructor() {
        super();
        this.Render();
        setTimeout(() => {
            this.RenderAsync();
        }, 2000);
    }
    makeContainer() {
        return this.makeContainerDefault(TestSelector_1, { tagType: "ul" });
    }
    SetParam(name, value) { }
    ViewAsync = async () => {
        return React.createElement(React.Fragment, null,
            React.createElement("li", null, "One"),
            React.createElement("li", null, "Two"),
            React.createElement("li", null, "Three"));
    };
    View() {
        return React.createElement(React.Fragment, null,
            React.createElement("li", null, "One"),
            React.createElement("li", null, "Two"),
            React.createElement("li", null, "Three"));
    }
};
TestSelector = TestSelector_1 = __decorate([
    CSS("./TestSelector.css", import.meta),
    Component("test-selector"),
    __metadata("design:paramtypes", [])
], TestSelector);
export { TestSelector };
//# sourceMappingURL=TestSelector.js.map