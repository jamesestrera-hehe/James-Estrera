const PI = 3.1416;

console.log("Original PI: ", PI);

PI = 3.14;

//   TypeError: Assignment to constant variable.
//    at Module._load (node:internal/modules/cjs/loader:1290:12)
//    at TracingChannel.traceSync (node:diagnostics_channel:322:14)
//    at wrapModuleLoad (node:internal/modules/cjs/loader:238:24)
//    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
//    at node:internal/main/run_main_module:33:47