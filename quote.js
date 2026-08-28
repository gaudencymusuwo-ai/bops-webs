document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("quoteForm");
    const message = document.getElementById("formMessage");

    if (!form) return;


    /* =====================================================
       ECOVUS CONFIGURATION
    ===================================================== */

    const ECOVUS_WHATSAPP = "263000000000";

    const ECOVUS_EMAIL = "info@ecovus.co.zw";


    /* =====================================================
       FORM SUBMISSION
    ===================================================== */

    form.addEventListener("submit", (event) => {

        event.preventDefault();


        /* -------------------------------------------------
           GET FORM VALUES
        ------------------------------------------------- */

        const fullName =
            document.getElementById("fullName").value.trim();

        const company =
            document.getElementById("company").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const phone =
            document.getElementById("phone").value.trim();

        const location =
            document.getElementById("location").value.trim();

        const projectType =
            document.getElementById("projectType").value;

        const budget =
            document.getElementById("budget").value;

        const timeline =
            document.getElementById("timeline").value;

        const description =
            document.getElementById("description").value.trim();


        const serviceElement =
            document.querySelector(
                'input[name="service"]:checked'
            );

        const contactElement =
            document.querySelector(
                'input[name="contactMethod"]:checked'
            );

        const consent =
            document.getElementById("consent").checked;


        /* -------------------------------------------------
           VALIDATION
        ------------------------------------------------- */

        if (!fullName) {
            showError("Please enter your full name.");
            return;
        }

        if (!email || !validateEmail(email)) {
            showError("Please enter a valid email address.");
            return;
        }

        if (!phone) {
            showError(
                "Please enter your phone or WhatsApp number."
            );
            return;
        }

        if (!location) {
            showError(
                "Please enter the project location."
            );
            return;
        }

        if (!projectType) {
            showError(
                "Please select the project type."
            );
            return;
        }

        if (!serviceElement) {
            showError(
                "Please select the service required."
            );
            return;
        }

        if (!description) {
            showError(
                "Please describe your project."
            );
            return;
        }

        if (!consent) {
            showError(
                "Please confirm that the information provided is accurate."
            );
            return;
        }


        /* -------------------------------------------------
           GENERATE REFERENCE NUMBER
        ------------------------------------------------- */

        const reference =
            generateReference();


        /* -------------------------------------------------
           DATE / TIME
        ------------------------------------------------- */

        const enquiryDate =
            new Date();

        const formattedDate =
            enquiryDate.toLocaleDateString(
                "en-ZW",
                {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                }
            );

        const formattedTime =
            enquiryDate.toLocaleTimeString(
                "en-ZW",
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );


        /* -------------------------------------------------
           SERVICE
        ------------------------------------------------- */

        const service =
            serviceElement.value;

        const contactMethod =
            contactElement
                ? contactElement.value
                : "Email";


        /* =================================================
           CREATE ENQUIRY OBJECT
        ================================================= */

        const enquiry = {

            reference,

            date:
                formattedDate,

            time:
                formattedTime,

            fullName,

            company:
                company || "Not provided",

            email,

            phone,

            location,

            projectType,

            service,

            budget:
                budget || "Not provided",

            timeline:
                timeline || "Not provided",

            description,

            contactMethod

        };


        /* =================================================
           SAVE LOCALLY
        ================================================= */

        saveEnquiry(enquiry);


        /* =================================================
           CREATE WHATSAPP MESSAGE
        ================================================= */

        const whatsappMessage =

`*ECOVUS — PROJECT ENQUIRY*

Reference: *${reference}*

*CLIENT DETAILS*

Name:
${fullName}

Company:
${enquiry.company}

Email:
${email}

Phone / WhatsApp:
${phone}

*PROJECT DETAILS*

Location:
${location}

Project Type:
${projectType}

Service:
${service}

Estimated Budget:
${enquiry.budget}

Expected Timeline:
${enquiry.timeline}

*PROJECT DESCRIPTION*

${description}

Preferred Contact:
${contactMethod}

Submitted:
${formattedDate} at ${formattedTime}

This enquiry was submitted through the Ecovus website.`;


        const whatsappURL =

            `https://wa.me/${ECOVUS_WHATSAPP}?text=` +
            encodeURIComponent(whatsappMessage);


        /* =================================================
           CREATE EMAIL
        ================================================= */

        const emailSubject =
            `Ecovus Project Enquiry — ${reference}`;


        const emailBody =

`ECOVUS PROJECT ENQUIRY

Reference: ${reference}

CLIENT DETAILS

Name: ${fullName}
Company: ${enquiry.company}
Email: ${email}
Phone / WhatsApp: ${phone}

PROJECT DETAILS

Location: ${location}
Project Type: ${projectType}
Service: ${service}
Budget: ${enquiry.budget}
Timeline: ${enquiry.timeline}

PROJECT DESCRIPTION

${description}

Preferred Contact Method:
${contactMethod}

Submitted:
${formattedDate} at ${formattedTime}`;


        const emailURL =

            `mailto:${ECOVUS_EMAIL}` +
            `?subject=${encodeURIComponent(emailSubject)}` +
            `&body=${encodeURIComponent(emailBody)}`;


        /* =================================================
           UPDATE WHATSAPP BUTTON
        ================================================= */

        const whatsappButton =
            document.querySelector(".whatsapp-submit");


        if (whatsappButton) {

            whatsappButton.href =
                whatsappURL;

            whatsappButton.target =
                "_blank";

        }


        /* =================================================
           CREATE EMAIL BUTTON
        ================================================= */

        let emailButton =
            document.querySelector(".email-submit");


        if (!emailButton) {

            emailButton =
                document.createElement("a");

            emailButton.className =
                "email-submit";

            emailButton.textContent =
                "Email Enquiry";

            emailButton.target =
                "_blank";

            const formActions =
                document.querySelector(".form-actions");

            if (formActions) {

                formActions.appendChild(
                    emailButton
                );

            }

        }


        emailButton.href =
            emailURL;


        /* =================================================
           SUCCESS SCREEN
        ================================================= */

        showSuccess(
            enquiry,
            whatsappURL,
            emailURL
        );

    });


    /* =====================================================
       GENERATE REFERENCE
    ===================================================== */

    function generateReference() {

        const now =
            new Date();

        const year =
            now.getFullYear();

        const month =
            String(
                now.getMonth() + 1
            ).padStart(2, "0");

        const random =
            Math.floor(
                1000 +
                Math.random() * 9000
            );

        return `ECO-${year}${month}-${random}`;

    }


    /* =====================================================
       SAVE ENQUIRY
    ===================================================== */

    function saveEnquiry(enquiry) {

        const existing =
            JSON.parse(
                localStorage.getItem(
                    "ecovusEnquiries"
                )
            ) || [];


        existing.push(enquiry);


        localStorage.setItem(
            "ecovusEnquiries",
            JSON.stringify(existing)
        );

    }


    /* =====================================================
       EMAIL VALIDATION
    ===================================================== */

    function validateEmail(email) {

        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
            .test(email);

    }


    /* =====================================================
       ERROR MESSAGE
    ===================================================== */

    function showError(text) {

        message.className =
            "form-message error";

        message.innerHTML =
            `<strong>Unable to submit:</strong><br>${text}`;

        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    /* =====================================================
       SUCCESS MESSAGE
    ===================================================== */

    function showSuccess(
        enquiry,
        whatsappURL,
        emailURL
    ) {

        message.className =
            "form-message success";


        message.innerHTML = `

            <div class="success-box">

                <h3>
                    Enquiry Created Successfully
                </h3>

                <p>
                    Thank you,
                    <strong>${escapeHTML(enquiry.fullName)}</strong>.
                    Your project enquiry has been prepared.
                </p>

                <div class="reference-box">

                    <span>
                        Enquiry Reference
                    </span>

                    <strong>
                        ${enquiry.reference}
                    </strong>

                </div>

                <p>
                    Please choose one of the options below
                    to send your enquiry directly to Ecovus.
                </p>

                <div class="success-actions">

                    <a
                        href="${whatsappURL}"
                        target="_blank"
                        class="success-whatsapp">

                        Send via WhatsApp

                    </a>

                    <a
                        href="${emailURL}"
                        class="success-email">

                        Send via Email

                    </a>

                </div>

                <button
                    type="button"
                    id="newEnquiryBtn"
                    class="new-enquiry">

                    Submit Another Enquiry

                </button>

            </div>
        `;


        const newButton =
            document.getElementById(
                "newEnquiryBtn"
            );


        if (newButton) {

            newButton.addEventListener(
                "click",
                () => {

                    form.reset();

                    message.className =
                        "form-message";

                    message.innerHTML = "";

                    window.scrollTo({
                        top: form.offsetTop - 120,
                        behavior: "smooth"
                    });

                }
            );

        }


        message.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    /* =====================================================
       SECURITY / HTML ESCAPING
    ===================================================== */

    function escapeHTML(value) {

        return value
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }

});
