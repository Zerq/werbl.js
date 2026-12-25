import { IOC, React, CSS, Component, BasicAppRoot } from "@werbl";
import { AnyElement, IRouter } from "@werbl";

import "./libs/worbl/MetaData.js";
import "./libs/worbl/ComponentRegistry.js";
import "./libs/worbl/Router.js";
import "./libs/worbl/Serializer.js"

import "./components/core/NavMenu/NavMenu.js";
import "./components/core/Box/Box.js";
import "./components/core/TabView/TabView.js";
import "./components/core/ListView/ListView.js";
import "./components/core/FileBrowser/FileBrowser.js";

import type { LinkLike } from "./libs/worbl/Types.js";
import { LogoPosition, BrandingDisplayMode, TitleSize } from "./components/core/NavMenu/NavMenu.js";

import "./components/core/FormatCode/FormatCode.js";
import "./Views/Home/HomeView.js";
import "./Views/Components/ComponentsView.js";
import "./Views/ListViewTest/ListViewTest.js";
import "./Views/Test/TestView.js";

@CSS("./layout.css", import.meta)
@Component("my-app")
export class AppComponent extends BasicAppRoot {
    public Route(router: IRouter) {
        console.log(router);
    }


    protected menuItems: LinkLike[] =
        [
            { Name: "Home", Url: "#home" },
            { Name: "Tests", Url: "#test" },
            { Name: "Components", Url: "#components" },
            { Name: "ListViewtest", Url: "#listview" },
            {
                Name: "Invert", action: (e: Event) => {
                    e.preventDefault();
                    if (document.body.style.filter === "") {
                        document.body.style.filter = "invert()";
                    } else {
                        document.body.style.filter = "";
                    }
                }
            },
            {
                Name: "Sepia", action: (e: Event) => {
                    e.preventDefault();
                    if (document.body.style.filter === "") {
                        document.body.style.filter = "sepia(1)";
                    } else {
                        document.body.style.filter = "";
                    }
                }
            }
        ];

    public constructor() {
        super();
        this.setInitialView("#home")
        IOC.Instance.Service(IRouter).defaultRouteHandler = (tag, params) => {
            this.renderView(tag, params, []);
        };
    }

    public SetParam(/*name: string, value: any*/): void {
        if (this.IsInitialized) {
            this.Render();
        }
    }


    protected View(): AnyElement {
        const displaymode: BrandingDisplayMode = "IconOnly"
        const position: LogoPosition = "Below";
        const titlesize: TitleSize = "N";

        return <>
            <navbox
                displaymode={displaymode}
                position={position}
                titlesize={titlesize}
                title="My Test App"
                logo="./assets/worbl.svg"
                items={this.menuItems} ></navbox>
            <main class="MyApp">
            </main>
        </>
    }
}

(() => {
    document.body.appendChild(<my-app></my-app>);
})();