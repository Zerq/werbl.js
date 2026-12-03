const { src, dest } = require("gulp");
const newer = require("gulp-newer");
const flatten = require("gulp-flatten");
exports.default = async function () {
    src(["./src/**/*.css",],{ base: "./src" }).pipe(flatten()).pipe(dest("./wwwroot/assets"));

    src([
        "./src/**/*.html", 
        "./src/**/*.txt",],{ base: "./src" }).pipe(dest("./wwwroot/"));

    src([
        "./src/**/*.ts", 
        "./src/**/*.tsx", 
        "./src/**/*.d.ts"],{ base: "./src" }).pipe(dest("./wwwroot/src/"));

    src([
        "./src/**/*.svg",
        "./src/**/*.png",
        "./src/**/*.jpg",
        "./src/**/*.jpeg",
        "./src/**/*.gif"],{ base: "./src", encoding: false }).pipe(dest("./wwwroot/"));
};