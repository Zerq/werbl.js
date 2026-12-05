import * as viteTest from "vitest";

import { IOC, PsudoInterface, React } from "./libs/worbl/index.js";
import "./TestSelector.js";

//abstract class because the IOC need the "interface" to have some substance beyond traspilation
export abstract class IBork extends PsudoInterface{
    public abstract DoShit():void;
    public abstract readonly Spoon:number;
}

export class Bork implements IBork {
    #shitDone:number = 0;
    public DoShit(): void {
        this.#shitDone++;
    }
    public get Spoon(): number { return this.#shitDone; }

}






viteTest.test("IOC Test",()=> {    
    IOC.Instance.RegisterCtr(IBork,Bork);
    const instance =  IOC.Instance.New(IBork);
    viteTest.expect(instance).toBeTruthy();
    viteTest.expect(instance.Spoon).equal(0);
    instance.DoShit();
    viteTest.expect(instance.Spoon).equal(1);
    instance.DoShit();
    viteTest.expect(instance.Spoon).equal(2);
});



viteTest.test("Components plus async behavior", ()=> {
    const val: HTMLUListElement = <test-selector></test-selector>;
    viteTest.expect(val.children.length).equal(3);
    setTimeout(() => {
        viteTest.expect(val.children.length).equal(1);
    }, 2000);
});

 