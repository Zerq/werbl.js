import { IOC } from "./IOC.js";
import { BaseComponent } from "./BaseComponent.js";
import type {  Ctr,  } from "./Types.js";
import {IComponentRegistry} from "./PsudoTypes.js"

export function Component<V, T extends BaseComponent<V>>(tagName: string) {
    return (ctor: Ctr<T>) => {
        IOC.Instance.Service(IComponentRegistry).RegisterElement(tagName, ctor);
    };
}