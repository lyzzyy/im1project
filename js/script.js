/* =================================
   01 – THEME SWITCH
   ================================= */

/* Farbwechsel-Button auswählen */

const themeSwitch = document.querySelector(".theme-switch");


/* Gespeicherten Farbmodus überprüfen */

if (sessionStorage.getItem("dark-mode") === "true") {

    document.body.classList.add("dark-mode");

}


/* Farbmodus beim Klick wechseln */

themeSwitch.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    sessionStorage.setItem(
        "dark-mode",
        document.body.classList.contains("dark-mode")
    );

});