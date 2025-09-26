
    document.getElementById("myForm").addEventListener("submit", function(e) {
      e.preventDefault(); // Prevent page reload

      // Get values
      let name = document.getElementById("name").value;
      let email = document.getElementById("email").value;
      let password = document.getElementById("password").value;
      let contact = document.getElementById("contact").value;
      let dob = document.getElementById("dob").value;
      let gender = document.getElementById("gender").value;
      let address = document.getElementById("address").value;

      // Display data
      let outputDiv = document.getElementById("output");
      outputDiv.style.display = "block";
      outputDiv.innerHTML = `
        <h3>Submitted Data:</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Password:</strong> ${password}</p>
        <p><strong>Contact:</strong> ${contact}</p>
        <p><strong>Date of Birth:</strong> ${dob}</p>
        <p><strong>Gender:</strong> ${gender}</p>
        <p><strong>Address:</strong> ${address}</p>
      `;
    });
  