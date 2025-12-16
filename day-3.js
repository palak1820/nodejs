/*function HOF(Callback){
    console.log("Hello from HOF function");
;
        Callback();
        console.log("byy from HOF function");
    
}
function greet(){
    console.log("Hello from Callback function");
};
HOF(greet);
// callback function is those function that passed as a argument as a another function
// higher order function are those function which is another function passed as a parameter and executive inside the f()
// parameter are fixed and static 
// argument are real value dynamic value which we evaluate something
// MAP is a array higher order f() that text another f()  as a argument
// it returns a new array
// the siz aof output array is exactly = input array
let arr=[10,2,3,4,5];
const ans=arr.map((el,i,arr)=>{
    //console.log(el,i,arr);
    return el*5
});
console.log(ans);
// filter method is used to filter out elements from input array based on certain conditon
// size of the output arr is dynamic
let arr=[10,2,3,4,5];
let ans=arr.filter((el,i,arr)=>{
    //console.log(el,i,arr);
    return el%2 == 0
});
console.log(ans);
// sort  is array higher order f()
let arr=[10,2,3,4,5,6,7];
let ans=arr.sort((b,a)=>a-b)

console.log(ans);
// For each()
//for each return undefined
// for each method is used only for iteration f()
let arr=[10,2,3,4,5];
arr.forEach((el,i)=>{
    console.log(el, el+5);
})
// reduce
let arr=[10,2,3,4,5];
let ans=arr.reduce((acc,el)=>{
    return acc+el
},0)
// reduce is a ARR HIGHER ORDER f() that is used to return single value as a result
let arr=["h","e","l","l","o"];
let ans=arr.reduce((acc,el)=>{
    return acc+el
})
console.log(ans);
let arr=[10,2,3,4,5];
let ans=arr.includes(10);
let ans1=arr.includes(1);
console.log(ans, ans1);
let str="hello world";
let ans =str.split(" ").reverse().join(" ");
//let ans1="world hello"
console.log(ans);
let str="olleh dleow";
let ans =str.split(" ").reverse().join(" ");
//let ans1="world hello"*/
console.log(ans);
let ans1=str
.split(" ").reverse()
.map((el)) =>el.split("").reverse().join(""))
.join(" ");







  
