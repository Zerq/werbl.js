import { type ParamsObj } from "./Router.js";
import { PsudoInterface } from "./PsudoInterface.js";
import { Routmappinng } from "./Routmappinng.js";
import type { AnnotationDataLike, AnyElement, BaseComponentLike, Ctr, TypeMetadataLike } from "./Types.js";


export abstract class IComponentRegistry extends PsudoInterface {
    private constructor() { super(); }
    public abstract RegisterElement<T>(tag: string, ctr: Ctr<BaseComponentLike<T>>): void;
    public abstract CreateElement<T, V extends BaseComponentLike<T>>(tag: string, params: { [name: string]: any; }, children: Array<AnyElement>): BaseComponentLike<V> | undefined;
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

export abstract class IRouter extends PsudoInterface {
    private constructor() { super(); }
    public defaultRouteHandler?: (tag: string, params: ParamsObj) => void;
    public abstract HandleRoute(hash: string): void;
    public abstract routeMappings: Map<string, Routmappinng>;
    public abstract HasMatch(hash: string): boolean;
}

export abstract class ISerializer extends PsudoInterface {
    public abstract RegisterTypeHandler(name: string, handler: (obj: any) => any): void;
    public abstract Serialize<T>(obj: T): string;
    public abstract Deserialize<T>(val: string): T;
}