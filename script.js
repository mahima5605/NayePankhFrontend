AOS.init({
    duration:1000,
    once:true
});

window.addEventListener("scroll",()=>{

    const winScroll =
    document.documentElement.scrollTop;

    const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const scrolled =
    (winScroll/height)*100;

    document.getElementById("progressBar")
    .style.width = scrolled + "%";

});
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText =
            Math.ceil(current + increment);

            setTimeout(updateCounter,20);

        }
        else{

            counter.innerText =
            target + "+";
        }
    }

    updateCounter();
});


const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){
        topBtn.style.display="block";
    }else{
        topBtn.style.display="none";
    }

});

topBtn.addEventListener("click",()=>{
    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});
const themeBtn = document.getElementById("themeBtn");
const icon = themeBtn.querySelector("i");

// Page load par saved theme lagao
if(localStorage.getItem("theme") === "dark"){

    document.body.classList.add("dark-mode");

    document.querySelector(".navbar")
    .classList.replace("navbar-light","navbar-dark");

    icon.classList.replace("bi-moon-stars","bi-sun");
}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle("navbar-dark");
    navbar.classList.toggle("navbar-light");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

        icon.classList.replace(
            "bi-moon-stars",
            "bi-sun"
        );

    }else{

        localStorage.setItem("theme","light");

        icon.classList.replace(
            "bi-sun",
            "bi-moon-stars"
        );
    }
    if(window.innerWidth < 992){

    const navbarCollapse =
    document.querySelector(".navbar-collapse");

    const bsCollapse =
    bootstrap.Collapse.getInstance(navbarCollapse)
    || new bootstrap.Collapse(navbarCollapse);

    bsCollapse.hide();
}

});
const navLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        if(window.innerWidth < 992){

            const bsCollapse =
            bootstrap.Collapse.getInstance(navbarCollapse)
            || new bootstrap.Collapse(navbarCollapse);

            bsCollapse.hide();
        }

    });

});