import * as viteTest from "vitest";
import { GetComponent, IOC, PsudoInterface, React } from "./libs/worbl/index.js";
import { TestSelector } from "./TestSelector.js";

//abstract class because the IOC need the "interface" to have some substance beyond traspilation
export abstract class IBork extends PsudoInterface {
    public abstract DoShit(): void;
    public abstract readonly Spoon: number;
}

export class Bork implements IBork {
    #shitDone: number = 0;
    public DoShit(): void {
        this.#shitDone++;
    }
    public get Spoon(): number { return this.#shitDone; }

}

viteTest.test("IOC Test", () => {
    IOC.Instance.RegisterCtr(IBork, Bork);
    const instance = IOC.Instance.New(IBork);
    viteTest.expect(instance).toBeTruthy();
    viteTest.expect(instance.Spoon).equal(0);
    instance.DoShit();
    viteTest.expect(instance.Spoon).equal(1);
    instance.DoShit();
    viteTest.expect(instance.Spoon).equal(2);
});

viteTest.test("Components plus async behavior plus css imports working", async () => {
    try {
        await import("./TestSelector.js");
    } catch (ex) { }


    //my work around for css not really working... 
    viteTest.expect(CSS).toBeTruthy();
    const csslink = (Array.from(document.querySelector("head")?.children!)[0] as HTMLLinkElement).href
    viteTest.expect(csslink).equal("http://localhost:3000/TestSelector.css");

    const val: HTMLUListElement = <test-selector></test-selector>;
    viteTest.expect(val.children.length).equal(3);
    setTimeout(() => {
        viteTest.expect(val.children.length).equal(1);
    }, 2000);
});



viteTest.test("render once only based on propr component implementation", async () => {
    await import("./TestSelector.js");

    viteTest.expect(CSS).toBeTruthy();
    const val = <test-selector></test-selector> as any;
    var testselector = val.Component as TestSelector;
    viteTest.expect(testselector.count).equal(1);
}, 2000);

