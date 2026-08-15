document.addEventListener('DOMContentLoaded', () => {
  // Toggle password visibility
  const togglePasswordBtns = document.querySelectorAll('.password-toggle');

  togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault(); // Prevent form submission if it's a button
      const input = this.parentElement.querySelector('input');
      const icon = this.querySelector('i');

      if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
      } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
      }
    });
  });

  // Basic Form Submission Simulation
  const authForm = document.querySelector('.auth-form');
  if(authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = authForm.querySelector('.btn-primary');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
      submitBtn.disabled = true;
      
      // Simulate network request
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Success!';
        submitBtn.style.backgroundColor = '#10b981'; // green color
        
        // Redirect after success (simulated)
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
          submitBtn.style.backgroundColor = '';
          
          // Extract user data for the dashboard
          const usernameInput = authForm.querySelector('#username, #firstname');
          const emailInput = authForm.querySelector('#email, #workemail');
          
          if (usernameInput && usernameInput.value) {
            localStorage.setItem('dashboard_username', usernameInput.value);
          }
          if (emailInput && emailInput.value) {
            localStorage.setItem('dashboard_email', emailInput.value);
          }

          // Use form action if provided, otherwise default to dashboards
          const formAction = authForm.getAttribute('action');
          if (formAction) {
            window.location.href = formAction;
          } else {
            // Redirect based on role
            const roleSelect = authForm.querySelector('#role, #signup-role');
            if (roleSelect && roleSelect.value === 'admin') {
              window.location.href = 'admin-dashboard.html';
            } else {
              window.location.href = 'user-dashboard.html';
            }
          }
        }, 1500);
      }, 1500);
    });
  }
});
