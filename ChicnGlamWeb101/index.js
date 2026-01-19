// Add JavaScript code for your web site here and call it from index.html.
// Step 1: Select the theme button

let themeButton = document.getElementById("theme-button");

// Step 2: Callback function
const toggleDarkMode = () => {
  document.body.classList.toggle("dark-mode");
};


// Step 3: Add event listener
themeButton.addEventListener("click", toggleDarkMode);





// Step 1: Query for the submit RSVP button
const rsvpButton = document.getElementById("rsvp-button");


// Step 2: Function to add participant
let count = 3;

const addParticipant = (person) => {
  const participantsDiv = document.querySelector(".rsvp-participants");

  // create new participant element
  const newParticipant = document.createElement("p");
  newParticipant.textContent = `🎟️ ${person.name} from ${person.hometown} has RSVP'd.`;
  participantsDiv.appendChild(newParticipant);

  // update counter
  const oldCounter = document.getElementById("rsvp-count");
  if (oldCounter) oldCounter.remove();

  count++;
  const newCounter = document.createElement("p");
  newCounter.id = "rsvp-count";
  newCounter.textContent = `⭐ ${count} people have RSVP'd to this event!`;
  participantsDiv.appendChild(newCounter);
};



/*** Form Validation ***/

const validateForm = (event) => {
  event.preventDefault();

  
  let containsErrors = false;
  const rsvpInputs = document.getElementById("rsvp-form").elements;

 const person = {
  name: rsvpInputs[0].value,
  hometown: rsvpInputs[1].value,
  email: rsvpInputs[2].value
};

  if (person.name.length < 2) {
    rsvpInputs[0].classList.add("error");
    containsErrors = true;
  } else {
    rsvpInputs[0].classList.remove("error");
  }

  // Validate hometown
  if (person.hometown.length < 2) {
    rsvpInputs[1].classList.add("error");
    containsErrors = true;
  } else {
    rsvpInputs[1].classList.remove("error");
  }

  // Validate email
  if (!person.email.includes("@")) {
    rsvpInputs[2].classList.add("error");
    containsErrors = true;
  } else {
    rsvpInputs[2].classList.remove("error");
  }

 

//   // Loop through inputs
//   for (let i = 0; i < rsvpInputs.length; i++) {
//     const input = rsvpInputs[i];
//     if (input.type === "submit" || input.type === "button") continue;

//     if (input.value.trim().length < 2) {
//       input.classList.add("error");
//       containsErrors = true;
//     } else {
//       input.classList.remove("error");
//     }
//   }

//   // Email validation
//   const emailInput = document.querySelector("#email");
//   if (!emailInput.value.includes("@")) {
//     emailInput.classList.add("error");
//     containsErrors = true;
//   } else {
//     emailInput.classList.remove("error");
//   }

  // If no errors, add participant + clear form
  if (!containsErrors) {
    addParticipant(person);
    toggleModal(person);


    // clear form
    for (let i = 0; i < rsvpInputs.length; i++) {
      const input = rsvpInputs[i];
      if (input.type !== "submit" && input.type !== "button") {
        input.value = "";
      }
    }
  }
};

// Step 3: Event listener for form button
rsvpButton.addEventListener("click", validateForm);


/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/

const toggleModal = (person) => {
    let modal = document.getElementById("success-modal");
    let modalText = document.getElementById("modal-text");

    modal.style.display = "flex";
    modalText.textContent = `🎉 Thanks for RSVP'ing, ${person.name}!`;

    let intervalId = null;
    if (motionEnabled) {
        intervalId = setInterval(animateImage, 500);
    }

    setTimeout(() => {
        modal.style.display = "none";
        if (intervalId) clearInterval(intervalId);
    }, 5000);
};



// TODO: animation variables and animateImage() function
let rotateFactor = 0;  // Step 5A-1
let modalImage = document.getElementById("modal-image"); // Step 5A-2

function animateImage() {  // Step 5A-3
  // Step 5A-4: alternate between 0° and -10°
  if (rotateFactor === 0) {
    rotateFactor = -10;
  } else {
    rotateFactor = 0;
  }

  // Step 5A-5: apply rotation to the image
  modalImage.style.transform = `rotate(${rotateFactor}deg)`;
}

// Step 6: Close modal button
let closeModalButton = document.getElementById("close-modal-button");

function closeModal() {
  let modal = document.getElementById("success-modal");
  modal.style.display = "none";
}

closeModalButton.addEventListener("click", closeModal);

let motionEnabled = true;

function reduceMotion() {
  motionEnabled = !motionEnabled;

  // Optional: update button text
  const button = document.getElementById("reduce-motion-button");
  button.textContent = motionEnabled ? "Reduce Motion" : "Enable Motion";
}
document.getElementById("reduce-motion-button")
  .addEventListener("click", reduceMotion);
