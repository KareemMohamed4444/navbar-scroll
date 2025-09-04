// Bom=> browser object model
// window
// window.innerwidth

// var x = window.innerWidth;

window.addEventListener("scroll",function(){
var scrollvalue =window.scrollY;
var navbar = this.document.querySelector(".navbar");
if(scrollvalue>300){

    navbar.setAttribute("class", "navbar navbar-expand-lg navbar-light bg-primary")
}else{
    navbar.setAttribute("class", "navbar navbar-expand-lg navbar-light bg-light")
}
});



// });

// location

// document.querySelector("#demo").innerHTML= window.location.href;
// document.querySelector("#demo").innerHTML= window.location.protocol;

// function getdata(){

//     window.location.href= "https://www.google.com";

// }

// var x = navigator.appVersion;
// var x = navigator.platform; // about os 
// var x = navigator.cookieEnabled; // about cookies files related to user


// set interval
// settimeout

// function getdata() {

//     alert(123);
// }

// var mouse = setInterval(mytimer,1000);

// function mytimer (){

//     var d = new Date() ;
//     document.querySelector("jimmy").innerHTML= d;
// }

