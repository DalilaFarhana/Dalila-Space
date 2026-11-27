const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuButton.textContent = isOpen ? "✕" : "☰";

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}

const categories = document.querySelectorAll(".category-card");
const sections = document.querySelectorAll(".portfolio-section");

categories.forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.dataset.category;

        categories.forEach(function (item) {

            item.classList.remove("active");

        });

        button.classList.add("active");

        sections.forEach(function (section) {

            section.classList.remove("active");

            if (section.id === category) {

                section.classList.add("active");

            }

        });

    });

});

const skillVideos = document.querySelectorAll(".hover-video");

const canHover = window.matchMedia(
    "(hover: hover)"
).matches;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

skillVideos.forEach(function (video) {

    if (canHover && !reducedMotion) {

        video.addEventListener("mouseenter", function () {

            video.play().catch(function () {

            });

        });

        video.addEventListener("mouseleave", function () {

            video.pause();

        });

    }

});

const commentForm = document.getElementById("commentForm");

if (commentForm) {

    commentForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = commentForm.querySelector(
            'button[type="submit"]'
        );

        const formStatus = document.getElementById("formStatus");

        submitButton.disabled = true;

        formStatus.textContent = "Sending your message...";

        try {

            const response = await fetch(commentForm.action, {

                method: "POST",

                body: new FormData(commentForm),

                headers: {
                    "Accept": "application/json"
                }

            });

            if (response.ok) {

                alert(
                    "Your message has been sent successfully!\n\n" +
                    "Thank you for your feedback. ♡"
                );

                commentForm.reset();

                formStatus.textContent =
                    "Thank you! Your message has been sent.";

            }

            else {

                formStatus.textContent =
                    "Message not sent. Please try again.";

                alert(
                    "Sorry! Your message could not be sent.\n" +
                    "Please try again."
                );

            }

        }

        catch (error) {

            formStatus.textContent =
                "Connection error. Please try again.";

            alert(
                "Connection error!\n" +
                "Please check your internet connection."
            );

        }

        finally {

            submitButton.disabled = false;

        }

    });

}
