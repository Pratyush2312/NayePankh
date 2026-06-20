const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = '<i class="ri-sun-fill"></i>';
    }
    else {
        themeBtn.innerHTML = '<i class="ri-moon-fill"></i>';
    }

});


const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute("data-target");

        let count = 0;

        const increment = target / 100;

        const updateCounter = () => {

            count += increment;

            if (count < target) {

                counter.innerText = Math.ceil(count);

                requestAnimationFrame(updateCounter);

            }
            else {

                counter.innerText = target + "+";
            }

        };

        updateCounter();

    });

};



const reveals = document.querySelectorAll(".reveal");

const revealElements = () => {

    reveals.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop =
            element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {

            element.classList.add("active");
        }

    });

};

window.addEventListener("scroll", revealElements);


window.addEventListener("load", () => {

    revealElements();
    startCounter();

});




const buttons =
    document.querySelectorAll(".cta-btn");

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const circle =
            document.createElement("span");

        const diameter =
            Math.max(this.clientWidth,
                this.clientHeight);

        const radius =
            diameter / 2;

        circle.style.width =
            circle.style.height =
            `${diameter}px`;

        circle.style.left =
            `${e.clientX -
            this.offsetLeft -
            radius}px`;

        circle.style.top =
            `${e.clientY -
            this.offsetTop -
            radius}px`;

        circle.classList.add("ripple");

        const ripple =
            this.getElementsByClassName("ripple")[0];

        if (ripple) {
            ripple.remove();
        }

        this.appendChild(circle);

    });

});