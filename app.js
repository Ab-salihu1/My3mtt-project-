/* =====================================================
   FUSTA RESULT MANAGEMENT PORTAL
   FRONTEND JAVASCRIPT
   ===================================================== */


/* ===============================
   GET HTML ELEMENTS
   =============================== */

const loginForm = document.getElementById("loginForm");

const studentIdInput = document.getElementById("studentId");

const passwordInput = document.getElementById("password");

const rememberInput = document.getElementById("remember");

const loginMessage = document.getElementById("loginMessage");


/* ===============================
   LOGIN FORM
   =============================== */

loginForm.addEventListener("submit", function (event) {

    // Stop the browser from refreshing the page
    event.preventDefault();


    // Get values entered by the user
    const studentId = studentIdInput.value.trim();

    const password = passwordInput.value.trim();


    /* ===============================
       BASIC VALIDATION
       =============================== */

    if (studentId === "") {

        showMessage(
            "Please enter your student ID or matric number.",
            "error"
        );

        studentIdInput.focus();

        return;
    }


    if (password === "") {

        showMessage(
            "Please enter your password.",
            "error"
        );

        passwordInput.focus();

        return;
    }


    /* ===============================
       DEMO LOGIN
       =============================== */

    showMessage(
        "Checking your login details...",
        "loading"
    );


    /*
       This is only a temporary login.

       Later, we will replace this section
       with the real Node.js + Express API.
    */

    setTimeout(function () {

        /*
           Demo account

           Student ID:
           FUSTA/CSC/001

           Password:
           123456
        */

        if (
            studentId === "FUSTA/CSC/001" &&
            password === "123456"
        ) {

            showMessage(
                "Login successful. Redirecting...",
                "success"
            );


            /* ===============================
               REMEMBER LOGIN
               =============================== */

            if (rememberInput.checked) {

                localStorage.setItem(
                    "studentId",
                    studentId
                );

            } else {

                localStorage.removeItem(
                    "studentId"
                );

            }


            /* ===============================
               REDIRECT
               =============================== */

            setTimeout(function () {

                window.location.href =
                    "dashboard.html";

            }, 1000);


        } else {

            showMessage(
                "Invalid student ID or password.",
                "error"
            );

        }

    }, 1000);

});


/* ===============================
   DISPLAY MESSAGE
   =============================== */

function showMessage(message, type) {

    loginMessage.textContent = message;


    /*
       Remove previous message classes
    */

    loginMessage.classList.remove(
        "success",
        "error",
        "loading"
    );


    /*
       Add the new message class
    */

    loginMessage.classList.add(type);

}


/* ===============================
   LOAD SAVED STUDENT ID
   =============================== */

window.addEventListener("DOMContentLoaded", function () {

    const savedStudentId =
        localStorage.getItem("studentId");


    if (savedStudentId) {

        studentIdInput.value =
            savedStudentId;

        rememberInput.checked = true;

    }

});