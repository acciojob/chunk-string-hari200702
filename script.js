function stringChop(str, size) {
  // your code here
	let res=[]
	l=0
	while(l<str.length){
		cur=""
		for(let r=0;r<size;r++){
            if(l<str.length){
                cur+=str[l]
                l+=1
            }
			
		}
		res.push(cur)
	}

	console.log(res)

}

// // Do not change the code below
// const str = prompt("Enter String.");
// const size = prompt("Enter Chunk Size.");
// alert(stringChop(str, size));
