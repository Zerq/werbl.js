This work is licensed under the lgpl
https://opensource.org/license/lgpl-3-0
Werbl.js is a frontend library that focused on low dependecny and being a tight easy fit with dotnet 

with frameworks like nextjs etc you get a node backend along with everything else and its kinda messy... you also get the typical dependecny hell with a bazilion diffrent dependencies..

This project is avalible in two templat flavores.. plain and webpack... 
the plain one just uses the build in module loader but it wont play nice if you need any npm dependedcies 
beyond webpack for that flavor there are no dependecies  only dev dependecies like typescript and react (for typing) and and gulp for moving some files about.


the library basically comsists of a custom JSX factory, a router and a component object oriented component model previous attemps at this i did used webcomponents and my model is inspired by that 
webcomponent messes with tab ordering and focus and stuff which is less then ideal for accessability and none of the major framworks/libaries use them.

Oh and i also have a IOC container that uses abstact classes as psudo interfaces (you can treat a class like an interface with the upshot that it has a constructor that persists beyond transpilation i.e you can use the constructor name for a reference)



+++Build and installation instructions++++

develop branch is recomended for now.. i tend to not update the master version very often.. and its not like i have a first final release yet still tinkering a lot...
part of the idea is that i keep the stuff in a lib folder because your kinda supposed to muck around with the code and make it your own.. eventually i might name a npm package too..


running npm build inside teh worblLib
update the worblLib and werbelWebpack projects (the parcel project is still a work in progress)

on linux at least running the ./install.sh file should install the dotnet cli tempalte i've not looked into creating a nuget package yet...
i am still working on the templates and maybe doing a better example website since the current one is a bit plain and really does not show of the capabilities of the system..


once it installed 

the current template will be added


Omnicatz Werbl Basic

"werbl"                      

this one runs of the native browser ecmascript module loader no bundler needed



Omnicatz Werbl Vite                        

Used to maintain  a webpack version but vite turnsed out to have a more reliable bundler that handles native esm models more accurately to the standard...
so that is what i am using

