/* =====================================================
   FUSTA RESULT MANAGEMENT PORTAL
   RESULT PAGE JAVASCRIPT
   ===================================================== */


/* ===============================
   GET ELEMENTS
   =============================== */

const academicSession =
    document.getElementById("academicSession");

const semester =
    document.getElementById("semester");

const viewResultButton =
    document.getElementById("viewResultButton");

const displaySession =
    document.getElementById("displaySession");

const displaySemester =
    document.getElementById("displaySemester");

const printResult =
    document.getElementById("printResult");

const downloadResult =
    document.getElementById("downloadResult");

const resultDocument =
    document.getElementById("resultDocument");


/* ===============================
   VIEW RESULT
   =============================== */

if (viewResultButton) {

    viewResultButton.addEventListener(
        "click",
        function () {

            const selectedSession =
                academicSession.value;

            const selectedSemester =
                semester.value;


            /* =========================
               UPDATE SESSION
               ========================= */

            if (displaySession) {

                displaySession.textContent =
                    selectedSession;

            }


            /* =========================
               UPDATE SEMESTER
               ========================= */

            if (displaySemester) {

                if (selectedSemester === "first") {

                    displaySemester.textContent =
                        "First Semester Result";

                } else {

                    displaySemester.textContent =
                        "Second Semester Result";

                }

            }


            /* =========================
               SHOW SUCCESS MESSAGE
               ========================= */

            showResultMessage(
                `Showing ${selectedSession} ${
                    selectedSemester === "first"
                        ? "First"
                        : "Second"
                } Semester result.`
            );

        }
    );

}


/* ===============================
   PRINT RESULT
   =============================== */

if (printResult) {

    printResult.addEventListener(
        "click",
        function () {

            window.print();

        }
    );

}


/* ===============================
   DOWNLOAD RESULT
   =============================== */

if (downloadResult) {

    downloadResult.addEventListener(
        "click",
        function () {

            downloadResultAsText();

        }
    );

}


/* ===============================
   RESULT MESSAGE
   =============================== */

function showResultMessage(message) {

    const oldMessage =
        document.querySelector(
            ".result-message"
        );


    if (oldMessage) {

        oldMessage.remove();

    }


    const messageElement =
        document.createElement("div");


    messageElement.className =
        "result-message";


    messageElement.textContent =
        message;


    messageElement.style.position =
        "fixed";

    messageElement.style.top =
        "20px";

    messageElement.style.right =
        "20px";

    messageElement.style.zIndex =
        "9999";

    messageElement.style.padding =
        "12px 18px";

    messageElement.style.background =
        "#087443";

    messageElement.style.color =
        "#ffffff";

    messageElement.style.borderRadius =
        "8px";

    messageElement.style.fontSize =
        "13px";

    messageElement.style.fontWeight =
        "600";

    messageElement.style.boxShadow =
        "0 8px 25px rgba(0,0,0,0.15)";


    document.body.appendChild(
        messageElement
    );


    setTimeout(function () {

        messageElement.remove();

    }, 3000);

}


/* ===============================
   DOWNLOAD RESULT
   =============================== */

function downloadResultAsText() {

    const studentName =
        "Abubakar Salihu";

    const matricNumber =
        "FUSTA/CSC/001";

    const department =
        "Computer Science";

    const session =
        academicSession.value;

    const selectedSemester =
        semester.value === "first"
            ? "First Semester"
            : "Second Semester";


    /*
       Temporary result information.

       Later this information will come
       directly from the backend/database.
    */

    const resultText = `

FEDERAL UNIVERSITY OF SCIENCE
AND TECHNOLOGY, ANKPA
KOGI STATE, NIGERIA

STUDENT ACADEMIC RESULT
========================================

Student Name:
${studentName}

Matriculation Number:
${matricNumber}

Department:
${department}

Academic Session:
${session}

Semester:
${selectedSemester}

========================================
COURSE RESULTS
========================================

CSC301 - Web Development
Unit: 3
Score: 78
Grade: A
Grade Point: 5.0

CSC303 - Database Systems
Unit: 3
Score: 72
Grade: A
Grade Point: 5.0

CSC305 - Data Structures and Algorithms
Unit: 3
Score: 69
Grade: B
Grade Point: 4.0

MTH301 - Mathematics III
Unit: 3
Score: 64
Grade: B
Grade Point: 4.0

GST301 - Entrepreneurship Studies
Unit: 2
Score: 58
Grade: C
Grade Point: 3.0

CSC307 - Computer Networks
Unit: 2
Score: 61
Grade: B
Grade Point: 4.0

CSC309 - Operating Systems
Unit: 2
Score: 55
Grade: C
Grade Point: 3.0

========================================

Total Credit Units: 18

Semester GPA: 4.28

Cumulative CGPA: 4.18

Academic Status: Good Standing

========================================

Generated by FUSTA Result Management Portal

`;


    /* =========================
       CREATE FILE
       ========================= */

    const blob =
        new Blob(
            [resultText],
            {
                type: "text/plain"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;


    link.download =
        `FUSTA-${matricNumber}-${session}-result.txt`;


    document.body.appendChild(link);


    link.click();


    document.body.removeChild(link);


    URL.revokeObjectURL(url);


    showResultMessage(
        "Result downloaded successfully."
    );

}