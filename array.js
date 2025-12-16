let arr=[10,205,30,40,50]
//for(let i=0;i<arr.length;i++){
    //console.log(arr[i])
arr.forEach(function (a,i){
    console.log(i,a)
})
let arr2=[10,30,40,50]
    console.log(arr2)
    arr.push(34)
    arr.unshift(3)
    arr.pop()
    arr.shift()
    console.log(arr2)
    let arr3=[10,205,30,45,50,60]
    let result=arr3.find(function(a) {
        return a>15;
    })
    console.log(result)
    result=arr3.filter(function (a) {
        return a%2==0;
    })
    console.log(result)
    let arr5=[10,23,44,66]
    let r=arr5.map((a)=>{
        return a+2;
    })
        console.log(r)

    
