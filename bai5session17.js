let a= document.querySelector(".email");
let b= document.querySelector(".password");
let c = document.querySelector("form");
c.addEventListener("submit",function(event){
    event.preventDefault();
if(a.value==="huanrose@gmail.com"&& b.value==="123456"){
    alert("Đăng nhập thành công.");}
    else{
        alert("Đăng nhập thất bại.");
    }
});
