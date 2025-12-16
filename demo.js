//let a=function(){
// console.log("is my country");
//}
//console.log(a)
//let x=67;
//function fun(args){
    //console.log(args);
//}
//fun(x)
//function fun(args) {

//}//
let a = function(id,name) {
    console.log(id,name, "is my country");
}
let x = 24;
fun(
    function(id,name) {
        console.log(id,name, "is my country");
    }
);
function fun(arg) {
    arg(101,"china")
}
let add1=(a,b)