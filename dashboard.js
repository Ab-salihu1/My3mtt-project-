/* =====================================================
   FUSTA RESULT MANAGEMENT PORTAL
   STUDENT DASHBOARD JAVASCRIPT
   ===================================================== */


/* ===============================
   GET ELEMENTS
   =============================== */

const menuButton =
    document.getElementById("menuButton");

const sidebar =
    document.getElementById("sidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");

const logoutButton =
    document.getElementById("logoutButton");

const sessionSelect =
    document.getElementById("session");


/* ===============================
   OPEN MOBILE SIDEBAR
   =============================== */

if (menuButton) {

    menuButton.addEventListener("click", function () {

        sidebar.classList.add("open");

        sidebarOverlay.classList.add("active");

    });

}


/* ===============================
   CLOSE MOBILE SIDEBAR
   =============================== */

if (sidebarOverlay) {

    sidebarOverlay.addEventListener(
        "click",
        function () {

            closeSidebar();

        }
    );

}


/* ===============================
   CLOSE SIDEBAR FUNCTION
   =============================== */

function closeSidebar() {

    sidebar.classList.remove("open");

    sidebarOverlay.classList.remove("active");

}


/* ===============================
   CLOSE SIDEBAR WHEN NAV LINK
   IS CLICKED
   =============================== */

const navLinks =
    document.querySelectorAll(".nav-link");


navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        closeSidebar();

    });

});


/* ===============================
   SESSION SELECTOR
   =============================== */

if (sessionSelect) {

    sessionSelect.addEventListener(
        "change",
        function () {

            const selectedSession =
                sessionSelect.value;


            console.log(
                "Selected academic session:",
                selectedSession
            );


            /*
               Later this will request the
               student's results from the
               backend/database.
            */

        }
    );

}


/* ===============================
   LOGOUT
   =============================== */

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            const confirmLogout =
                confirm(
                    "Are you sure you want to logout?"
                );


            if (confirmLogout) {

                /*
                   Remove saved login information.
                */

                localStorage.removeItem(
                    "studentId"
                );


                /*
                   Return to login page.
                */

                window.location.href =
                    "index.html";

            }

        }
    );

}


/* ===============================
   NOTIFICATION BUTTON
   =============================== */

const notificationButton =
    document.querySelector(
        ".notification-button"
    );


if (notificationButton) {

    notificationButton.addEventListener(
        "click",
        function () {

            alert(
                "You have 2 new notifications."
            );

        }
    );

}


/* ===============================
   RESPONSIVE SIDEBAR
   =============================== */

window.addEventListener(
    "resize",
    function () {

        /*
           If the screen becomes desktop size,
           close the function mobile() {
               
           } sidebar.
        */

        if (window.innerWidth > 750) {

            closeSidebar();

        }

    }
);