function stringChop(str, size) {
  // your code here
	let res=[]
	l=0
	while(l<str.length){
		cur=""
		for(let r=0;r<str.length;r++){
			cur+=str.charCodeAt(l)
			l=r
		}
		res.push(cur)
		l=l+1
	}

	console.log(res)

}

// // Do not change the code below
// const str = prompt("Enter String.");
// const size = prompt("Enter Chunk Size.");
// alert(stringChop(str, size));
