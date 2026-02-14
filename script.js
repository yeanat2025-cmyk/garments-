// PAGE GO
function go(page){
  location.href = page;
}

// MENU
function openMenu(){
  alert("Menu Clicked");
}

// SEARCH
function search(){
  let v = document.getElementById("searchInput").value.trim();
  if(v===""){
    alert("নাম লিখুন");
  }else{
    location.href="user_check.html?search="+encodeURIComponent(v);
  }
}

// IMAGE SLIDER (4 IMAGE)
const images=["img1.jpg","img2.jpg","img3.jpg","img4.jpg"];
let i=0;
setInterval(()=>{
  i=(i+1)%images.length;
  document.getElementById("slideImg").src=images[i];
},3000);