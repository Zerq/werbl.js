import { IBrowserSettings, ISyncResponse, BrowserErrorCaptureEnum } from "happy-dom"
import { beforeAll } from "vitest";





beforeAll(() => {



    const x: IBrowserSettings = (window as any)?.happyDOM?.settings;

    if (x) {
       // x.errorCapture = BrowserErrorCaptureEnum.disabled;

    }


})


