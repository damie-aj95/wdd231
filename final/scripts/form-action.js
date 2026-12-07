
const submittedInfo = document.querySelector("#submitted-info");

// GET FORM INFORMATION FROM THE URL
const params = new URLSearchParams(window.location.search);

const fullname = params.get("fullname");
const email = params.get("email");
const subject = params.get("subject");
const message = params.get("message");

// DISPLAY SUBMITTED INFORMATION
if (fullname && email && subject && message) {
    const heading = document.createElement("h2");
    heading.textContent = "Submission Details";
    submittedInfo.replaceChildren(heading);

    const details = [
        ["Name", fullname],
        ["Email", email],
        ["Subject", subject],
        ["Message", message]
    ];

    details.forEach(([label, value]) => {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = `${label}: `;
        paragraph.append(strong, document.createTextNode(value));

        submittedInfo.appendChild(paragraph);
    });
} else {
    submittedInfo.textContent =
        "No form information was found. Please return to the About page and complete the form.";

    const link = document.createElement("a");
    link.href = "about.html";
    link.textContent = "Go to Contact Form";

    submittedInfo.appendChild(link);
}
