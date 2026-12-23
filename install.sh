#!/bin/sh

build(){
    cd "$1"
    npm install
    npm run build
    dotnet build "*.csproj"
}
propLib(){
    cd worblLib
    npm run build
}


install_template() {
    build $1
    dotnet new install "$1" --force
}


failed() {
    cd "Test"
    return $(npx vitest run --reporter=./src/FailCountReporter.ts)
}


if  failed -eq 0 ; then
    echo "---starting installation werbl Basic---"
    install_template "./werblBasicApp"
    echo "---starting installation werbl Vite---"
    install_template "./werblVite"
    echo "---installation complete---"
else
    echo "Tests failed!"
fi
