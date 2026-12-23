import type { Reporter, TestModule } from 'vitest/node';

export default class FailCountReporter implements Reporter {
  onTestRunEnd(testModules: ReadonlyArray<TestModule>) {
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