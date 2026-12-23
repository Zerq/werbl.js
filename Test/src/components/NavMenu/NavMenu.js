var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NavMenu_1;
import { Component, CSS, React, BaseComponent } from "@werbl";
let NavMenu = NavMenu_1 = class NavMenu extends BaseComponent {
    ViewAsync;
    get Component() {
        return this;
    }
    constructor() {
        super();
        this.Model = { Title: "", Items: [], "DisplayMode": undefined, "LogoPosition": undefined, "TitleSize": undefined, IconSize: "3rem" };
    }
    makeContainer() {
        return this.makeContainerDefault(NavMenu_1, { class: "navMenu" });
    }
    SetParam(name, value) {
        if (name.toLowerCase() === "title") {
            this.Model.Title = value;
        }
        if (name.toLowerCase() === "logo") {
            this.Model.Logo = value;
        }
        if (name.toLowerCase() === "displaymode") {
            this.Model.DisplayMode = value;
        }
        if (name.toLowerCase() === "position") {
            this.Model.LogoPosition = value;
        }
        if (name.toLowerCase() === "titlesize") {
            this.Model.TitleSize = value;
        }
        if (name.toLowerCase() === "items") {
            this.Model.Items = value;
        }
        if (name.toLowerCase() === "iconsize") {
            this.Model.IconSize === value;
        }
        if (this.IsInitialized) {
            this.Render();
        }
    }
    #Branding = () => {
        if (typeof (this.Model?.Logo) === "string") {
            return this.#formatBranding();
        }
        else {
            return this.#formatInlineBranding();
        }
    };
    #formatInlineBranding = () => {
        const size = `font_size_${this.Model.TitleSize ?? "N"}`;
        if (this.Model.DisplayMode === "IconAndTitle" && (this.Model.LogoPosition === "Before" || this.Model.LogoPosition === undefined)) {
            const logo = this.Model.Logo;
            logo.style.width = this.Model.IconSize;
            return React.createElement("h1", { class: `${size}` },
                React.createElement("img", { style: `width: ${this.Model.IconSize};`, src: this.Model.Logo, alt: "" }),
                logo,
                this.Model.Title);
        }
        if (this.Model.DisplayMode === "IconAndTitle" && this.Model.LogoPosition === "Above") {
            const logo = this.Model.Logo;
            logo.style.width = this.Model.IconSize;
            return React.createElement("h1", { class: `${size} IconAbove` },
                logo,
                this.Model.Title);
        }
        if (this.Model.DisplayMode === "IconAndTitle" && this.Model.LogoPosition === "After") {
            const logo = this.Model.Logo;
            logo.style.width = this.Model.IconSize;
            return React.createElement("h1", { class: `${size}` },
                this.Model.Title,
                logo);
        }
        if (this.Model.DisplayMode === "IconAndTitle" && this.Model.LogoPosition === "Below") {
            const logo = this.Model.Logo;
            logo.style.width = this.Model.IconSize;
            return React.createElement("h1", { class: `${size} IconBelow` },
                this.Model.Title,
                logo);
        }
        if (this.Model.DisplayMode === "IconOnly") {
            const logo = this.Model.Logo;
            logo.style.width = this.Model.IconSize;
            return logo;
        }
        return React.createElement("h1", { style: `width: ${this.Model.IconSize};`, class: size }, this.Model.Title);
    };
    #formatBranding = () => {
        const size = `font_size_${this.Model.TitleSize ?? "N"}`;
        if (this.Model.DisplayMode === "IconAndTitle" && (this.Model.LogoPosition === "Before" || this.Model.LogoPosition === undefined)) {
            return React.createElement("h1", { class: `${size}` },
                React.createElement("img", { style: `width: ${this.Model.IconSize};`, src: this.Model.Logo, alt: "" }),
                this.Model.Title);
        }
        if (this.Model.DisplayMode === "IconAndTitle" && this.Model.LogoPosition === "Above") {
            return React.createElement("h1", { class: `${size} IconAbove` },
                React.createElement("img", { style: `width: ${this.Model.IconSize};`, src: this.Model.Logo, alt: "" }),
                this.Model.Title);
        }
        if (this.Model.DisplayMode === "IconAndTitle" && this.Model.LogoPosition === "After") {
            return React.createElement("h1", { class: `${size}` },
                this.Model.Title,
                " ",
                React.createElement("img", { style: `width: ${this.Model.IconSize};`, src: this.Model.Logo, alt: "" }));
        }
        if (this.Model.DisplayMode === "IconAndTitle" && this.Model.LogoPosition === "Below") {
            return React.createElement("h1", { class: `${size} IconBelow` },
                this.Model.Title,
                " ",
                React.createElement("img", { style: `width: ${this.Model.IconSize};`, src: this.Model.Logo, alt: "" }));
        }
        if (this.Model.DisplayMode === "IconOnly") {
            return React.createElement("img", { style: `width: ${this.Model.IconSize};`, src: this.Model.Logo, title: this.Model.Title, alt: this.Model.Title });
        }
        return React.createElement("h1", { style: `width: ${this.Model.IconSize};`, class: size }, this.Model.Title);
    };
    View() {
        return React.createElement("header", null,
            React.createElement("div", { class: "branding" }, this.#Branding()),
            React.createElement("nav", null,
                React.createElement("ul", null, ...this.Model.Items.map(n => {
                    if (n.action) {
                        return React.createElement("li", null,
                            React.createElement("a", { href: location.hash, onClick: (e) => n.action?.(e) }, n.Name));
                    }
                    if (n.Url) {
                        return React.createElement("li", null,
                            React.createElement("a", { href: n.Url }, n.Name));
                    }
                }))));
    }
};
NavMenu = NavMenu_1 = __decorate([
    Component("navbox"),
    CSS("./NavMenu.css", import.meta),
    __metadata("design:paramtypes", [])
], NavMenu);
export { NavMenu };
//# sourceMappingURL=NavMenu.js.map