const { src, dest } = require("gulp");


exports.default = async function () {
    src([
        "./src/libs/worbl/**/*.*"        
    ],
        { base: "./dist/libs/worbl" }).pipe(dest("../werblBasicApp/src/libs/worbl"));

    src([
        "./src/libs/worbl/**/*.*"        
    ],
        { base: "./dist/libs/worbl" }).pipe(dest(   "../werblVite/src/libs/worbl"));



};
 
