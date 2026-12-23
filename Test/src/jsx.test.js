import * as viteTest from "vitest";
import { IOC, PsudoInterface, React } from "./libs/worbl/index.js";
//abstract class because the IOC need the "interface" to have some substance beyond traspilation
export class IBork extends PsudoInterface {
}
export class Bork {
    #shitDone = 0;
    DoShit() {
        this.#shitDone++;
    }
    get Spoon() { return this.#shitDone; }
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
    }
    catch (ex) {
    }
    //my work around for css not really working... 
    viteTest.expect(CSS).toBeTruthy();
    const csslink = Array.from(document.querySelector("head")?.children)[0].href;
    viteTest.expect(csslink).equal("http://localhost:3000/TestSelector.css");
    const val = React.createElement("test-selector", null);
    viteTest.expect(val.children.length).equal(3);
    setTimeout(() => {
        viteTest.expect(val.children.length).equal(1);
    }, 2000);
});
//# sourceMappingURL=jsx.test.js.map