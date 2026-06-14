const form = document.getElementById("leadForm");
      const submitBtn = document.getElementById("submitBtn");
      const statusMessage = document.getElementById("statusMessage");

      form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !phone) {
          showMessage("Name and Contact Number are required", "error");
          return;
        }

        if (email && !isValidEmail(email)) {
          showMessage("Please enter a valid email", "error");
          return;
        }


        const formData = {
          name: name,
          phone: phone,
          email: email,
          message: message,
          timestamp: new Date().toISOString(),
        };

        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";

        try {
          const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(formData),
            }
          );

          if (!response.ok) {
            throw new Error("Submission failed");
          }

          const result = await response.json();
          console.log("Success:", result);

          showMessage("Registration submitted successfully!", "success");
          form.reset();
        } catch (error) {
          console.error("Error:", error);
          showMessage("Failed to submit. Please try again.", "error");
        } finally {

          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Registration";
        }
      });

      function showMessage(text, type) {
        statusMessage.textContent = text;
        statusMessage.className = `message ${type}`;

        setTimeout(() => {
          statusMessage.className = "message";
        }, 5000);
      }

      function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      }