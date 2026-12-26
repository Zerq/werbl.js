#!/bin/sh

build(){
    cd "$1"
    npm install
    npm audit fix --force
    npm run build
    dotnet build "*.csproj"
    dotnet new install . --force
}
propLib(){
    cd worblLib
    npm run build
}



failed() {
    cd "Test"
    return $(npx vitest run --reporter=./src/FailCountReporter.ts)
}


if  failed -eq 0 ; then
    echo "---starting installation werbl Basic---"
    build "./werblBasicApp"
    echo "---starting installation werbl Vite---"
    build "./werblVite"
    echo "---installation complete---"
else
    echo "Tests failed!"
fi
