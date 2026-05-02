const regEx = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#&^$])[A-Za-z0-9!@#&^$]{4,8}$/
const myform=document.querySelector(".myform")

myform.aaaa.addEventListener("keyup",(e)=>{
	let result=regEx.test(e.target.value)
	console.log(e.target.value);
	
	if(result){
		myform.aaaa.setAttribute("class","success")
	}
	else{
		myform.aaaa.setAttribute("class", "error")
	}
})
