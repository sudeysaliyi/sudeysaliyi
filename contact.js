const contactForm = document.getElementById("contact-form");

if (contactForm) {
  const submitButton = document.getElementById("contact-submit");
  const statusBox = document.getElementById("form-status");

  const originalButtonText = submitButton.textContent;

  const fields = [
    {
      input: document.getElementById("contact-name"),
      error: document.getElementById("name-error"),
      check: function (value) {
        if (value.length < 2) {
          return "Please enter your name.";
        }
        return "";
      },
    },
    {
      input: document.getElementById("contact-email"),
      error: document.getElementById("email-error"),
      check: function (value) {
        if (value === "") {
          return "Please enter your email address.";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value)) {
          return "Please enter a valid email, like name@example.com.";
        }

        return "";
      },
    },
    {
      input: document.getElementById("contact-subject"),
      error: document.getElementById("subject-error"),
      check: function (value) {
        if (value.length < 3) {
          return "Please add a short subject.";
        }
        return "";
      },
    },
    {
      input: document.getElementById("contact-message"),
      error: document.getElementById("message-error"),
      check: function (value) {
        if (value.length < 10) {
          return "Please write a message of at least 10 characters.";
        }
        return "";
      },
    },
  ];

  function validateField(field) {
    const value = field.input.value.trim();
    const message = field.check(value);

    field.error.textContent = message;

    if (message === "") {
      field.input.removeAttribute("aria-invalid");
      return true;
    }

    field.input.setAttribute("aria-invalid", "true");
    return false;
  }

  function showStatus(message, type) {
    statusBox.textContent = message;
    statusBox.className = "form-status";

    if (type) {
      statusBox.classList.add(type);
    }

    statusBox.hidden = false;
    statusBox.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function hideStatus() {
    statusBox.hidden = true;
    statusBox.textContent = "";
  }

  function clearAllErrors() {
    fields.forEach(function (field) {
      field.error.textContent = "";
      field.input.removeAttribute("aria-invalid");
    });
  }

  fields.forEach(function (field) {
    field.input.addEventListener("blur", function () {
      validateField(field);
    });

    field.input.addEventListener("input", function () {
      if (field.input.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });

  async function sendToEndpoint(endpoint, formData) {
    submitButton.disabled = true;
    submitButton.textContent = "Sending…";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("The form service returned " + response.status + ".");
      }

      const name = formData.get("name").trim();
      const adminEmail = contactForm.dataset.email;

      contactForm.reset();
      clearAllErrors();
      showStatus(
        "Thanks, " + name + "! Your message was sent. I will reply as soon as I can.",
        "ok"
      );

      if (!adminEmail || adminEmail.includes("you@example.com")) {
        console.warn("Contact form: update data-email on the form.");
      }
    } catch (error) {
      console.error("Contact form error:", error);

      const adminEmail = contactForm.dataset.email;
      showStatus(
        "Sorry, the message could not be sent. Please email me directly at " +
          adminEmail +
          ".",
        "error"
      );
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalButtonText;
    }
  }

  function openEmailApp(formData) {
    const to = contactForm.dataset.email;
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();

    if (!to || to.includes("you@example.com")) {
      showStatus(
        "This form is not connected yet. Open contact.html and replace the placeholder email address.",
        "error"
      );
      return;
    }

    const body =
      "Name: " +
      name +
      "\nEmail: " +
      email +
      "\n\n" +
      message;

    const mailtoLink =
      "mailto:" +
      to +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.location.href = mailtoLink;

    showStatus(
      "Your email app should open with the message ready to send. If nothing happens, email me at " +
        to +
        ".",
      ""
    );
  }

  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    hideStatus();

    const honeypot = contactForm.elements["_gotcha"];

    if (honeypot && honeypot.value !== "") {
      return;
    }

    let firstInvalidField = null;

    fields.forEach(function (field) {
      const isValid = validateField(field);

      if (!isValid && firstInvalidField === null) {
        firstInvalidField = field;
      }
    });

    if (firstInvalidField) {
      firstInvalidField.input.focus();
      showStatus("Please check the highlighted fields and try again.", "error");
      return;
    }

    const formData = new FormData(contactForm);

    const endpoint =
      typeof CONTACT_FORM_ENDPOINT === "string"
        ? CONTACT_FORM_ENDPOINT.trim()
        : "";

    if (endpoint !== "") {
      await sendToEndpoint(endpoint, formData);
      return;
    }

    openEmailApp(formData);
  });
}
