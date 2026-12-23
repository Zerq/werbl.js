export default class FailCountReporter {
    onTestRunEnd(testModules) {
        var failed = 0;
        for (const testModule of testModules) {
            if (!testModule.ok()) {
                failed++;
            }
        }
        console.clear();
        console.log(failed);
    }
}
//# sourceMappingURL=FailCountReporter.js.map