const message = document.getElementById("message");
message.textContent = "hello";
const changeText = document.getElementById("change-text");
   changeText.addEventListener("click",function(){
     message.textContent = "welcome";
   });
const changeColor = document.getElementById("change-color");
   changeColor.addEventListener("click",function(){
     message.style.color = "brown";
   });
function changeImages(filename) {
    const mainImage = document.getElementById("main-image");
    mainImage.src =(filename);
}
function toggleDone(element) {
    element.parentElement.classList.toggle("done");
}

function deleteTask(button) {
    button.parentElement.remove();
} 


let count = 0;
const counter = document.getElementById("number");
const minus = document.getElementById("minus-btn");
const plus= document.getElementById("plus-btn");
minus.addEventListener("click",function(){
 
  if (count > 0) {
        count -= 1;
        counter.textContent = count;
 }
});
 
plus.addEventListener("click",function(){
  counter.textContent = count;
count +=1;

});
function showNextItem(item) {

  if (item.nextElementSibling) {
    console.log(item.nextElementSibling.textContent);
  } else {
    console.log("No more items");
  }

}

const firstItem = document.querySelector("li");

showNextItem(firstItem);
const lastItem = document.querySelectorAll("li")[3];

showNextItem(lastItem);