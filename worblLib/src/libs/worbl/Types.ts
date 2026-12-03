export interface AnnotationDataLike {

}

export interface LinkLike {
    Name: string;
    Url?: string;
    action?: (e: Event) => void;
}


export interface TypeMetadataLike {
    Name: string;
    IsPrimitive: boolean;
    Anotations: Map<string, AnnotationDataLike>;
}


/** abstract class type */
export type AbsCtr<T> = Function & { prototype: T; };
/** non-abstract class type */
export interface Ctr<T> {
    new(...params: unknown[]): T;
}

export type VoidFunc = () => void;

export interface BaseComponentLike<T> {
    Model:T;
    get Container(): AnyElement;
    SetChildren(children: Array<AnyElement>): void;
    SetParam(name: string, value: any): void;
    Render(): void;
    RenderAsync?: () => void;
    IsInitialized: boolean;
}

export type AnyElement = BaseComponentLike<any> | boolean | number | bigint | Date | string | HTMLElement | Node | Array<AnyElement>;