
console.log("Hello, World!");
console.log("This is my first JavaScript code!");
console.log("I'm learning JavaScript!");

function greetUser(name) {
    console.log("Hello, " + name + "!");
}

greetUser("Alfred");

setTimeout(function() {
    console.log("This message is displayed after 2 seconds.");
}, 2000);



const greeting = document.createElement("h2");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good Morning, welcome to my website!";
} else if (hour < 18) {
    greeting.textContent = "Good Afternoon, welcome to my website!";
} else {
    greeting.textContent = "Good Evening, welcome to my website!";
}

greeting.style.textAlign = "center";
greeting.style.padding = "15px";
greeting.style.color = "#2f0864";
greeting.textContent += " - JavaScript is working!";
document.body.appendChild(greeting);



const skillsButton = document.querySelector("#skillsButton");
const skillsContent = document.querySelector("#skillsContent");

if (skillsButton && skillsContent) {
    skillsButton.addEventListener("click", function() {

 skillsContent.hidden = !skillsContent.hidden;

    if (skillsContent.hidden) {
  skillsButton.textContent = "Show Skills";     
   skillsButton.setAttribute("aria-expanded", "false");
    } else {
  skillsButton.textContent = "Hide Skills";
    skillsButton.setAttribute("aria-expanded", "true");
    }
    });
}


const contactForm = document.querySelector("#contactForm");

if (contactForm) {

    const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");
const formStatus = document.querySelector("#formStatus");

   const fields = [nameInput, emailInput, subjectInput, messageInput];

    function validateField(field) {

        const error = document.querySelector(
            "#" + field.id + "Error"
        );

        let errorMessage = "";

        if (field.value.trim() === "") {
            errorMessage = "This field is required.";
        } else if (field.type === "email" &&
                   !field.validity.valid) {
            errorMessage = "Please enter a valid email.";
        }

        error.textContent = errorMessage;

        field.setAttribute(
            "aria-invalid",
            String(errorMessage !== "")
        );

        return errorMessage === "";
    }

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();
        formStatus.textContent = "";

        let formValid = true;
        let firstInvalidField = null;

        fields.forEach(function(field) {
            if (!validateField(field)) {
                formValid = false;
             if (!firstInvalidField) {
                 firstInvalidField = field;
             }
        }
        });
     if (formValid) {
         formStatus.textContent =
             "Form validated successfully!";
         contactForm.reset();
     } else {
         firstInvalidField.focus();
     }
 });

    fields.forEach(function(field) {
     field.addEventListener("input", function() {
     validateField(field);
     formStatus.textContent = "";
    });
 });
}

const githubButton = document.querySelector("#githubButton");
const githubResult = document.querySelector("#githubResult");

if (githubButton && githubResult) {

githubButton.addEventListener("click", async function() {

 githubResult.textContent = "Loading GitHub data...";

try {
    const response = await fetch(
         "https://api.github.com/users/agonzalez04"
     );

    if (!response.ok) {
         throw new Error("Unable to load GitHub data.");
        }

     const data = await response.json();

     githubResult.textContent =
         "Username: " + data.login +
         " | Public Repositories: " + data.public_repos +
          " | Followers: " + data.followers;

    } catch (error) {
        githubResult.textContent =
             "Unable to load GitHub data. Please try again.";
        }
    });
}
