var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var ListView_1;
import { BaseComponent, Component, React, CSS } from "@werbl";
export function IsValidRenederMode(val) {
    return val === "Big" || val === "Small" || val === "List";
}
let ListView = ListView_1 = class ListView extends BaseComponent {
    constructor() {
        super();
        this.Model = {};
        this.Model.RenderMode = "List";
    }
    makeContainer() {
        return this.makeContainerDefault(ListView_1, { "class": "ListView" });
    }
    set IconSource(source) {
        if (!this.Model) {
            throw new Error("model not defined");
        }
        this.Model.IconSource = source;
    }
    IconPathModifier = (path) => path;
    SetParam(name, value) {
        if (name.toLowerCase() === "id") {
            this.Container.id = value;
        }
        if (name.toLowerCase() === "class") {
            this.Container.className = value;
        }
        if (name.toLocaleLowerCase() === "iconpathmodifier") {
            this.IconPathModifier = value;
        }
        if (name.toLowerCase() === "data" && typeof (value) === "object" && Object.getPrototypeOf(value).constructor.name === "Array") {
            this.Model.Data = value;
        }
        if (name.toLowerCase() === "iconsource" && typeof (value) === "object") {
            this.Model.IconSource = value;
        }
        if (name.toLowerCase() === "geticon" && typeof (value) === "function") {
            this.Model.GetIcon = value;
        }
        if (name.toLowerCase() === "getters" && typeof (value) === "object" && Object.getPrototypeOf(value).constructor.name === "Array") {
            this.Model.Getters = value;
        }
        if (name.toLowerCase() === "selection" && typeof (value) === "object") {
            this.Model.Selection = value;
        }
        if (name.toLowerCase() === "rendermode" && IsValidRenederMode(value)) {
            this.Model.RenderMode = value;
        }
        if (this.Model !== undefined && this.Model.GetIcon !== undefined && this.Model.Getters !== undefined && this.Model.IconSource !== undefined && this.Model.RenderMode !== undefined) {
            this.RenderAsync().then();
        }
    }
    ViewAsync = async () => {
        if (!this.Model || !this.Model.Data || !this.Model.GetIcon || !this.Model.IconSource) {
            return React.createElement(React.Fragment, null);
        }
        if (this.Model.RenderMode === "Big") {
            return React.createElement("ul", { class: "BigList" }, ...await this.Model.Data.map(async (n) => {
                const key = this.Model.GetIcon(n);
                const icon = await this.Model.IconSource.GetIcon(key);
                const iconPath = this.IconPathModifier(icon.Vector ?? icon.Icon256 ?? icon.Icon128 ?? icon.Icon64 ?? icon.Icon48 ?? icon.Icon32 ?? icon.Icon16 ?? "");
                return React.createElement("li", null,
                    React.createElement("img", { class: "icon", src: iconPath, alt: icon.Alt }),
                    React.createElement("dl", null, ...this.Model.Getters.map(x => {
                        const title = x.Title;
                        const content = x.Getter(n).toString();
                        const titleHider = {};
                        if (title === "") {
                            titleHider.style = "display:none";
                        }
                        return React.createElement(React.Fragment, null,
                            React.createElement("dt", { ...titleHider },
                                title,
                                ":"),
                            React.createElement("dd", null, content));
                    })));
            }));
        }
        if (this.Model.RenderMode === "Small") {
            return React.createElement("ul", { class: "SmallList" }, ...await this.Model.Data.map(async (n) => {
                let key = this.Model.GetIcon(n);
                let icon = await this.Model.IconSource.GetIcon(key);
                let iconPath = this.IconPathModifier(icon.Vector ?? icon.Icon48 ?? icon.Icon32 ?? icon.Icon16 ?? "");
                return React.createElement("li", null,
                    React.createElement("img", { class: "icon", src: iconPath, alt: icon.Alt }),
                    React.createElement("dl", null, ...this.Model.Getters.map(x => {
                        const title = x.Title;
                        const content = x.Getter(n).toString();
                        const titleHider = {};
                        if (title === "") {
                            titleHider.style = "display:none";
                        }
                        return React.createElement(React.Fragment, null,
                            React.createElement("dt", { ...titleHider },
                                title,
                                ":"),
                            React.createElement("dd", null, content));
                    })));
            }));
        }
        if (this.Model.RenderMode === "List") {
            return React.createElement("table", { class: "List" },
                React.createElement("thead", null,
                    React.createElement("tr", null, ...this.Model.Getters.map(x => {
                        const title = x.Title;
                        return React.createElement("td", null, title);
                    }))),
                React.createElement("tbody", null, ...this.Model.Data.map(n => {
                    return React.createElement("tr", null, ...this.Model.Getters.map(x => {
                        const content = x.Getter(n).toString();
                        return React.createElement("td", null, content);
                    }));
                })));
        }
        return React.createElement(React.Fragment, null);
    };
    View() {
        return React.createElement(React.Fragment, null);
    }
};
ListView = ListView_1 = __decorate([
    CSS("./ListView.css", import.meta),
    Component("listview"),
    __metadata("design:paramtypes", [])
], ListView);
export { ListView };
//# sourceMappingURL=ListView.js.map