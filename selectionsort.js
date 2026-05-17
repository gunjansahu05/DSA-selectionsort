let arr = [1,4,3,2,9,10];
console.log(arr);
for(let i=0;i<arr.length-1;i++){
    let small = i;
    for(let j = i+1;j<arr.length;j++){
        if(arr[j]<arr[small]){
            small = j;
        }
    }
    if(i != small){
        let temp = arr[i];
        arr[i] = arr[small];
        arr[small] = temp;
    }
}
console.log(arr);