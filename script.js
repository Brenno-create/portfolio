const skills = document.querySelectorAll(".skill-box");

skills.forEach(skill => {

    skill.querySelector(".skill-header")
    .addEventListener("click", () => {

        skill.classList.toggle("active");

    });

});