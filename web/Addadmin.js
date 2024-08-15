function addAdmin() {
  const email = document.getElementById('adminEmail').value;
  const password = document.getElementById('adminPassword').value;
  const addAdminMessage = document.getElementById('addAdminMessage');

  // Send the data to the server using AJAX or fetch
  fetch('http://localhost:3000/api/auth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  })
    .then(response => response.json())
    .then(data => {
      // Handle the server response
      console.log(data);
      if (data.success) {
        // Show success message
        addAdminMessage.textContent = 'Admin account added successfully!';
        addAdminMessage.style.color = 'green';
        addAdminMessage.style.display = 'block';

        // Reset the form
        document.getElementById('addAdminForm').reset();
      } else {
        // Show error message
        addAdminMessage.textContent = `Error: ${data.message}`;
        addAdminMessage.style.color = 'red';
        addAdminMessage.style.display = 'block';
      }
    })
    .catch(error => {
      // Handle any errors
      console.error(error);
      addAdminMessage.textContent = 'An unexpected error occurred.';
      addAdminMessage.style.color = 'red';
      addAdminMessage.style.display = 'block';
    });
}