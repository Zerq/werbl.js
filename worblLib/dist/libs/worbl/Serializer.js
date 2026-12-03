var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { RegisterService } from "./IOC.js";
import { ISerializer } from "./PsudoTypes.js";
export function GetConstructorName(obj) {
    const generalType = typeof obj;
    switch (generalType) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "symbol":
        case "undefined":
        case "function": return null;
    }
    if (obj.$type) {
        return obj.$type;
    }
    return Object.getPrototypeOf(obj).constructor.name;
}
export class DualMap {
    #map = new Map();
    #imap = new Map();
    KeyOf(value) {
        return this.#imap.get(value);
    }
    ValueOf(key) {
        return this.#map.get(key);
    }
    Set(key, value) {
        this.#map.set(key, value);
        this.#imap.set(value, key);
    }
    DeleteKey(key) {
        const value = this.#map.get(key);
        this.#map.delete(key);
        this.#imap.delete(value);
    }
    DeleteValue(value) {
        const key = this.#imap.get(value);
        this.#map.delete(key);
        this.#imap.delete(value);
    }
    HasKey(key) {
        return this.#map.has(key);
    }
    hasValue(obj) {
        return this.#imap.has(obj);
    }
    forEach(callback) {
        this.#imap.forEach(callback);
    }
    Count(callback) {
        let result = 0;
        this.forEach((a, b) => {
            if (callback(a, b)) {
                result++;
            }
        });
        return result;
    }
    Where(callback) {
        const map = new Map();
        this.forEach((a, b) => {
            if (callback(a, b)) {
                map.set(a, b);
            }
        });
        return map;
    }
    Select(callback) {
        const result = [];
        this.forEach((a, b) => {
            result.push(callback(a, b));
        });
        return result;
    }
}
let Serializer = class Serializer {
    #typeHandlers = new Map();
    RegisterTypeHandler(name, handler) {
        this.#typeHandlers.set(name, handler);
    }
    circularReplacer() {
        const map = new DualMap();
        return (key, value) => {
            key = key;
            if (typeof value === "object" && value !== null) {
                if (value?.$type) {
                    const handler = this.#typeHandlers.get(value.$type);
                    if (handler) {
                        value = handler(value);
                    }
                }
                if (!map.hasValue(value)) {
                    value.$id = crypto.randomUUID();
                    map.Set(value.$id, value);
                    return value;
                }
                else {
                    return { $ref: map.KeyOf(value) };
                }
            }
            return value;
        };
    }
    reviver(key, value, instances) {
        key = key;
        if (value.$type !== undefined) {
            const handler = this.#typeHandlers.get(value.$type);
            if (handler) {
                value = handler(value);
            }
        }
        if (value.$id !== undefined) {
            instances.set(value.$id, value);
        }
        if (value.$ref !== undefined) {
            value = instances.get(value.$ref);
        }
        return value;
    }
    Serialize(obj) {
        return JSON.stringify(obj, this.circularReplacer());
    }
    Deserialize(val) {
        const temp = new Map();
        return JSON.parse(val, (key, value) => {
            return this.reviver(key, value, temp);
        });
    }
};
Serializer = __decorate([
    RegisterService(ISerializer)
], Serializer);
export { Serializer };
//# sourceMappingURL=Serializer.js.map