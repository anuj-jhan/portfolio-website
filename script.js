function hamburg(){
    document .querySelector(".dropdown") .style .transform = "translateY(0)";

}
function cancel(){
    document .querySelector(".dropdown") .style .transform = "translateY(-500px)";

}

const roles = [" Web developer", " Frontend developer", " BCA student"];

 let index = 0;

function changetext(){
    const text = document .querySelector(".typewriter-text");
    text.textContent =roles[index];

    index++;


    if (index >=roles.length){
        index=0;
    }
}


changetext();
setInterval(changetext, 1000);


const scrollButton = document.querySelector(".scroll-button");

window.addEventListener("scroll",function(){
    if (window.scrollY > 300){
        scrollButton.style.display="block";
    }else{
        scrollButton.style.display="none";
    }
});

const form = document.querySelector("#contactForm");


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const message = document.querySelector("#message").value;
    const formMessage = document.querySelector("#formMessage");

    if (name == "" || email == "" || message == "") {
        formMessage.textContent = "Please fill all fields";
    } else {
        formMessage.textContent = "Message sent!";
    }
});
