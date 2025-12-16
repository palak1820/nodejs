//"use strict";
//function f2() {
   // console.log(this);
//}
//f2();
//window.f2()
document.querySelector("#abc").
addEventListener("click", () =>{

});
let obj2={
    UserName: "manu";
    email: "palak@kushwaha",
    age: 20,
    printName2: function() {
        console.log(this);
        console.log(this.UserName);
    },
};
obj2.printName2();
