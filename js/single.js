let url= location.search
let id = new URLSearchParams(url).get("card-id")
let singleImg = document.querySelector(".singleImg")
let singleTitle = document.querySelector(".singleTitle")
let singleDesc = document.querySelector(".singleDesc")
let singlePrice = document.querySelector(".singlePrice")
let updateBtn = document.querySelector(".update")
let deleteBtn = document.querySelector(".trash")
fetch(`https://dummyjson.com/products/${id}`)
.then(res=>res.json())
.then(data=>{
    getSingleData(data) 
    
})
function getSingleData(item){
    singleImg.src = item.thumbnail 
    singleTitle.innerText = item.title
    singleDesc.innerText = item.description
    singlePrice.innerText = `$${item.price}`
}
deleteBtn.addEventListener("click",()=>{
fetch(`https://dummyjson.com/products/${id}`,{
    method:"DELETE"

})
.then(res=>res.json())
.then(data=>{
    if(data){
        alert("siz bu mahsulotni ochirdingiz")
        setTimeout(()=>{
            window.location.href = "../index.html"
        },1000)
    }

    
})
    
})
