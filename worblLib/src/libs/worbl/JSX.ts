import { IOC } from "./IOC.js";
import { IComponentRegistry, IMetaDataService } from "./PsudoTypes.js";
class jsxContext {
    static nameSpace: string | undefined = undefined;
}

import type { AnyElement } from "./Types.js"

export class React {

    static readonly #appendChild = (newElement: Element, elm: AnyElement, metaData: IMetaDataService) => {


        if (!elm) {
            return;
        }

        const type = metaData.Get(elm);

        if (type.Name === "string") {
            let txt = (elm as string).replace(`
`, "\n");


            newElement.appendChild(document.createTextNode(txt));
            return;
        }

        if (type.Name === "number") {
            newElement.appendChild(document.createTextNode(elm + ""));
            return;
        }

        if (type.Name === "bigint") {
            newElement.appendChild(document.createTextNode(elm + ""));
            return;
        }
        if (type.Name === "boolean") {
            newElement.appendChild(document.createTextNode(elm + ""));
            return;
        }

        if (type.Name === "Date") {
            newElement.appendChild(document.createTextNode((elm as Date).toString()));
            return;
        }


        if (type.Name === "Promise") {
            (elm as unknown as Promise<Element>).then(n => this.#appendChild(newElement, n, metaData));
            return;

        }



        newElement.appendChild((elm as HTMLElement));

    };

    static readonly #appendChildFragment = (docFrag: DocumentFragment, child: AnyElement, metaData: IMetaDataService) => {
        if (!child) {
            return;
        }

        const type = metaData.Get(child);

        if (type.Name === "string") {
            docFrag.appendChild(document.createTextNode(child as string));
            return;
        }

        if (type.Name === "number") {
            docFrag.appendChild(document.createTextNode(child + ""));
            return;
        }

        if (type.Name === "bigint") {
            docFrag.appendChild(document.createTextNode(child + ""));
            return;
        }
        if (type.Name === "boolean") {
            docFrag.appendChild(document.createTextNode(child + ""));
            return;
        }

        if (type.Name === "Date") {
            docFrag.appendChild(document.createTextNode((child as Date).toString()));
            return;
        }

        if (type.Name === "Promise") {
            (child as unknown as Promise<Element>).then(n => this.#appendChildFragment(docFrag, n, metaData));
            return;

        }

        docFrag.appendChild(child as HTMLElement);
    };


    public static createElement(tag: string, attributes: { [name: string]: any; }, ...children: Array<AnyElement>) {
        const metaData = IOC.Instance.Service(IMetaDataService);
        const componentRegistry = IOC.Instance.Service(IComponentRegistry);


        if (tag === "xml-namespace") {
            jsxContext.nameSpace = children[0] as string;

            if (jsxContext.nameSpace === "") {
                jsxContext.nameSpace = undefined;
            }

            return;
        }


        if (tag as any === React.Fragment) {
            const docFrag = document.createDocumentFragment();
            children.forEach(child => {
                this.#appendChildFragment(docFrag, child, metaData);
            });

            return docFrag;
        }


        if (componentRegistry.Has(tag)) {
            const newElement = componentRegistry.CreateElement(tag, attributes, children);
            if (newElement === undefined) {
                throw new Error("");
            }

            return newElement.Container;
        }




        let newElement: Element | undefined;

        if (jsxContext.nameSpace === undefined) {
            newElement = document.createElement(tag);
        }

        if (jsxContext.nameSpace !== undefined) {
            newElement = document.createElementNS(jsxContext.nameSpace, tag);
        }

        if (newElement === undefined) {
            throw new Error("could not create element");
        }

        for (const key in attributes) {
            if (key.startsWith("on")) {
                newElement.addEventListener(key.substring(2).toLowerCase(), attributes[key]);
                continue;
            }

            newElement.setAttribute(key, attributes[key]);
        }

        children.forEach(elm => {
            this.#appendChild(newElement, elm, metaData);
        });
        return newElement;
    }

    public static readonly Fragment = Symbol.for("react.fragment");
}




export declare namespace React {
    export namespace JSX {

        export interface IntrinsicElements {
            [name: string]: any;
        }
    }
}


export function SetNameSpace(namespace: string | undefined) {
    jsxContext.nameSpace = namespace;
}
