var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var FileBrowser_1;
import { BaseComponent, Component, React, CSS } from "@werbl";
export function Frame() {
    return new Promise((resolve) => {
        requestAnimationFrame(() => {
            resolve();
        });
    });
}
export class IconSource {
    #defaultTheme = undefined;
    #getDefaultTheme = async () => {
        if (!this.#defaultTheme) {
            const request = await fetch(location.origin + "/api/defaulticontheme");
            this.#defaultTheme = await request.json();
            // if (this.#defaultTheme.Directory && this.#defaultTheme.Directory.MimeTypes) {
            //     this.#defaultTheme.Directory.MimeTypes.forEach(i => {
            //         if (i !== undefined && i.Name !== undefined) {
            //             this.#map.set(i.Name, i);
            //         }
            //     });
            // }
            return this.#defaultTheme;
        }
        return this.#defaultTheme;
    };
    async Initialize() {
        await this.#getDefaultTheme();
    }
    GetIcon = async (key) => {
        const [section, name] = key.split("+");
        const theme = await this.#getDefaultTheme();
        if (theme.Directory === undefined) {
            throw Error("cant find theme");
        }
        if (theme.Directory?.[section] === undefined
            ||
                theme.Directory[section].find(n => n.Name === name) === undefined) {
            const fallback = theme.Directory.MimeTypes.find(n => n.Name === "gnome-fs-regular.svg");
            if (!fallback) {
                throw new Error("Defalt fallback file icon not found");
            }
            return fallback;
        }
        return theme.Directory[section].find(n => n.Name === name);
    };
}
let FileBrowser = FileBrowser_1 = class FileBrowser extends BaseComponent {
    constructor() {
        super();
    }
    #iconSource = new IconSource();
    #iconPathTransformer = (path) => {
        return `${location.origin}/api/deficons/${encodeURIComponent(path)}`;
    };
    makeContainer() {
        return this.makeContainerDefault(FileBrowser_1, { class: "FileBrowser" });
    }
    SetParam(name, value) {
        if (name.toLowerCase() === "model") {
            this.Model = value;
            this.RenderAsync();
        }
        if (name.toLocaleLowerCase() === "rendermode") {
            this.RenderMode = value;
            this.RenderAsync();
        }
    }
    //  #iconSource = new IconSource();
    #getters = new Array({
        Title: "",
        Getter: n => n.Type === "Directory" ? `[${n?.Name}]` : n?.Name
    });
    #getIcon = (t) => {
        if (t.Type === "Directory") {
            return "Places+folder.svg";
        }
        return "Mimetypes+" + (t?.Mime?.replace("\/", "_") ?? "application-x-zerosize");
    };
    RenderMode = "Big";
    ViewAsync = async () => {
        await this.#iconSource.Initialize();
        await Frame();
        if (!this.Model) {
            return React.createElement(React.Fragment, null);
        }
        console.log("filebrowser render list", IconSource, this.Model);
        const temp = [];
        this.Model.Directories?.forEach(n => {
            if (n) {
                temp.push(n);
            }
        });
        this.Model.Files?.forEach(n => {
            if (n) {
                temp.push(n);
            }
        });
        temp.sort((a, b) => a.Type.localeCompare(b.Type) || a.Name.localeCompare(b.Name));
        return React.createElement("listview", { class: "listView1", iconsource: this.#iconSource, iconpathmodifier: this.#iconPathTransformer, rendermode: this.RenderMode, data: temp, getters: this.#getters, geticon: this.#getIcon });
    };
    View() {
        const load = async () => {
            await Frame();
            await this.RenderAsync();
        };
        load().then();
        return React.createElement(React.Fragment, null);
    }
};
FileBrowser = FileBrowser_1 = __decorate([
    CSS("./FileBrowser.css", import.meta),
    Component("file-browser"),
    __metadata("design:paramtypes", [])
], FileBrowser);
export { FileBrowser };
//# sourceMappingURL=FileBrowser.js.map