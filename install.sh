#!/bin/sh

install_template() {
    cd $1
    npm install
    npm run build
    dotnet build
    cd ..
    dotnet new install $1 --force
}

echo "---starting installation---"
install_template "./werblBasicApp"
install_template "./werblVite"
echo "---installation complete---"
