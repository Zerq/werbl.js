import { type ParamsObj } from "./Router.js";

export class Routmappinng {


    public ctrName: string;
    public func?: (params: ParamsObj) => void;


    public constructor(ctrName: string, func?: (params: ParamsObj) => void) {
        this.ctrName = ctrName;
        this.func = func;
     }
}