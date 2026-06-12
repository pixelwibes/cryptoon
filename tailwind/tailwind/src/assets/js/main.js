
// ctreate button with id #ltr-rtl-btn to add ltr
$(document).ready(() => {
    let savedDirection = localStorage.getItem("textDirection");
    if (savedDirection) {
        document.documentElement.setAttribute("dir", savedDirection);
        $("#ltr-rtl-btn").html(savedDirection === "rtl" ? "ltr" : "rtl");
    } else {
        document.documentElement.setAttribute("dir", "ltr");
        localStorage.setItem("textDirection", "ltr");
    }

    $("#ltr-rtl-btn").click(() => {
        let direction = document.documentElement.getAttribute("dir");
        if (direction === "ltr") {
            $("#ltr-rtl-btn").html("rtl");
            document.documentElement.setAttribute("dir", "rtl");
            localStorage.setItem("textDirection", "rtl"); 
        } else {
            $("#ltr-rtl-btn").html("ltr");
            document.documentElement.setAttribute("dir", "ltr");
            localStorage.setItem("textDirection", "ltr"); 
        }
    });
});

