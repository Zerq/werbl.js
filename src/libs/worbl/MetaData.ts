import { RegisterService } from "./IOC.js";
import { IMetaDataService } from "./PsudoTypes.js";


import type { AnnotationDataLike, TypeMetadataLike } from "./Types.js";

@RegisterService(IMetaDataService)
class MetaDataService implements IMetaDataService {

    #annotations: Map<string, Array<AnnotationDataLike>> = new Map();

    public GetAnnotate(typeName: string): Array<AnnotationDataLike> | undefined {
        return this.#annotations.get(typeName);
    }

    Annotate(type: string, annotationData: AnnotationDataLike) {
        if (this.#annotations.has(type)) {
            this.#annotations.set(type, []);
        }

        const list = this.#annotations.get(type);

        if (list === undefined) {
            throw new Error("could not get annotation list");
        }

        if (list.indexOf(annotationData) === -1) {
            list.push(annotationData);
        }
    }


    Remove(type: string, annotationData: AnnotationDataLike) {
        if (this.#annotations.has(type)) {
            this.#annotations.set(type, []);
        }

        const list = this.#annotations.get(type);
        if (list === undefined) {
            throw new Error("could not get annotation list");
        }

        const index = list.indexOf(annotationData);
        if (index !== -1) {
            list.splice(index, 1);
        }
    }


    public Get(object: unknown) {
        let result = typeof object;
        if (result !== "object") {
            return { Name: result, IsPrimitive: true } as TypeMetadataLike;
        }

        result = Object.getPrototypeOf(object).constructor.name;
        return { Name: result, IsPrimitive: false } as TypeMetadataLike;
    }
}

MetaDataService;