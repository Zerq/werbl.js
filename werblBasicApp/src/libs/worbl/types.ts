import { ParamsObj } from "./Router.js";
import { PsudoInterface } from "./PsudoInterface.js";
import { Routmappinng } from "./Routmappinng.js";
import { BaseComponent } from "./BaseComponent.js";

export abstract class IComponentRegistry extends PsudoInterface {
    private constructor() { super(); }
    public abstract RegisterElement<T>(tag: string, ctr: Ctr<BaseComponentLike<T>>): void;
    public abstract CreateElement<T, V extends BaseComponentLike<T>>(tag: string, params: { [name: string]: any; }, children: Array<string | boolean | number | bigint | Date | HTMLElement>): BaseComponentLike<V> | undefined;
    public abstract Has(tag: string): boolean;
    public abstract GetTag(ctr: Ctr<BaseComponentLike<any>>): string | undefined;
    public abstract GetTagByCtrName(ctrName: string): string | undefined;
}
export abstract class IMetaDataService extends PsudoInterface {
    private constructor() { super(); }
    public abstract Get(object: unknown): TypeMetadataLike;
    public abstract GetAnnotate(typeName: string): Array<AnnotationDataLike> | undefined;
    public abstract Annotate(type: string, annotationData: AnnotationDataLike): void;
    public abstract Remove(type: string, annotationData: AnnotationDataLike): void;
}

export interface AnnotationDataLike {
}

export interface TypeMetadataLike {
    Name: string;
    IsPrimitive: boolean;
    Anotations: Map<string, AnnotationDataLike>;
}

export abstract class IRouter extends PsudoInterface {
    private constructor() { super(); }
    public defaultRouteHandler?: (tag: string, params: ParamsObj) => void;
    public abstract HandleRoute(hash: string): void;
    public abstract routeMappings: Map<string, Routmappinng>;
    public abstract HasMatch(hash: string): boolean;
}

/** abstract class type */
export type AbsCtr<T> = Function & { prototype: T; };
/** non-abstract class type */
export interface Ctr<T> {
    new(...params: unknown[]): T;
}

export type VoidFunc = () => void;

export interface BaseComponentLike<T> {
    get Container(): AnyElement;
    SetChildren(children: Array<AnyElement>): void;
    SetParam(name: string, value: any): void;
    Render(): void;
    RenderAsync?: () => void;
    IsInitialized: boolean;
}

export type AnyElement = BaseComponentLike<any> | boolean | number | bigint | Date | string | HTMLElement | Node | Array<AnyElement>;

export abstract class ISerializer extends PsudoInterface {
    public abstract RegisterTypeHandler(name: string, handler: (obj: any) => any): void;
    public abstract Serialize<T>(obj: T): string;
    public abstract Deserialize<T>(val: string): T;
}