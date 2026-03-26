let picsDiv = document.getElementById("pics");
let favorites = document.getElementById("favorites");
let actions = document.getElementById("actions");

let images = document.querySelectorAll(".mandela");
let total = images.length;
let count = 0;

let message = document.createElement("p");
document.body.insertBefore(message, actions);

let counter = document.createElement("p");
document.body.insertBefore(counter, actions);

for(let i = 0; i < images.length; i++){
    images[i].dataset.position = i;
    images[i].title = images[i].alt;
}

counter.innerText = "Remaining images: " + total;

picsDiv.onclick = function(event){

    if(event.target.tagName == "IMG"){
        let img = event.target;

        favorites.appendChild(img);
        img.style.border = "3px solid green";

        count++;

        let li = document.createElement("li");
        li.innerText = "Moved " + img.src + " to favorites";
        actions.appendChild(li);

        message.innerText = "Image " + img.dataset.position + " selected as favorite number " + count;

        counter.innerText = "Remaining images: " + (total - count);

        if(count == total){
            message.innerText = "All images have been selected!";
        }
    }

};

favorites.onclick = function(event){

    if(event.target.tagName == "IMG"){
        let img = event.target;

        img.style.border = "";

        let allPics = picsDiv.querySelectorAll("img");
        let putBack = false;

        for(let i = 0; i <= allPics.length; i++){
            if(allPics[i] && img.dataset.position < allPics[i].dataset.position){
                picsDiv.insertBefore(img, allPics[i]);
                putBack = true;
                break;
            }
        }

        if(putBack == false){
            picsDiv.appendChild(img);
        }

        count--;

        let li = document.createElement("li");
        li.innerText = "Reverted " + img.src + " back to the main list";
        actions.appendChild(li);

        counter.innerText = "Remaining images: " + (total - count);
    }

};