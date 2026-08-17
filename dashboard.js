document.addEventListener('DOMContentLoaded', () => {
  // Mobile Sidebar Toggle Logic
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.querySelector('.sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');

  if (mobileMenuBtn && sidebar && sidebarOverlay) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('active');
      sidebarOverlay.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    });

    const closeSidebar = () => {
      sidebar.classList.remove('active');
      sidebarOverlay.classList.remove('active');
      document.body.classList.remove('no-scroll');
    };

    sidebarOverlay.addEventListener('click', closeSidebar);
    
    const closeBtn = document.querySelector('.close-sidebar-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeSidebar);
    }
  }

  // 1. Dynamic User Data Injection
  const userName = localStorage.getItem('dashboard_username') || 'Guest';
  const userEmail = localStorage.getItem('dashboard_email') || 'user@example.com';
  
  const titleElem = document.getElementById('dashboard-title');
  const avatarElem = document.getElementById('user-avatar');
  const dropdownName = document.getElementById('dropdown-name');
  const dropdownEmail = document.getElementById('dropdown-email');
  const profileBtn = document.getElementById('profileDropdownBtn');
  const profileDropdown = document.getElementById('profileDropdown');

  if (titleElem) {
    // If it's the user dashboard
    if (titleElem.innerHTML.includes('Welcome back')) {
      titleElem.innerHTML = `Welcome back, ${userName}! ✨`;
    } 
  }
  
  if (avatarElem) {
    avatarElem.textContent = userName.charAt(0).toUpperCase();
  }

  if (dropdownName) dropdownName.textContent = userName;
  if (dropdownEmail) dropdownEmail.textContent = userEmail;

  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isVisible = profileDropdown.style.display === 'block';
      profileDropdown.style.display = isVisible ? 'none' : 'block';
      profileBtn.setAttribute('aria-expanded', !isVisible);
    });

    document.addEventListener('click', (e) => {
      if (!profileDropdown.contains(e.target) && e.target !== profileBtn) {
        profileDropdown.style.display = 'none';
        profileBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Tab Switching Logic
  const navLinks = document.querySelectorAll('.nav-link[data-target]');
  const sections = document.querySelectorAll('.dashboard-section-content');

  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      if (!this.hasAttribute('data-target')) return;
      e.preventDefault();

      // Close mobile menu if it is open
      const sidebar = document.querySelector('.sidebar');
      const sidebarOverlay = document.getElementById('sidebarOverlay');
      if (sidebar && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
      }

      // Remove active class from all links
      document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));
      // Add active class to clicked link
      this.classList.add('active');

      const targetId = this.getAttribute('data-target');

      // Hide all sections, remove animation class so it can re-trigger
      sections.forEach(section => {
        section.classList.add('d-none');
        section.classList.remove('fade-in');
      });

      // Show target section and add animation class
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.remove('d-none');
        // Force reflow to restart animation
        void targetSection.offsetWidth;
        targetSection.classList.add('fade-in');
        
        // Trigger specific animations if needed
        triggerSectionAnimations(targetId);
      }
    });
  });

  // 3. Trigger Specific Animations function
  function triggerSectionAnimations(targetId) {
    if (targetId === 'section-overview' || targetId === 'section-admin-dashboard') {
      runCounters();
      runProgressBar();
    }
    if (targetId === 'section-admin-analytics') {
      runCharts();
    }
  }

  // 4. Counter Up Logic
  function runCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      counter.innerText = '0';
      const target = +counter.getAttribute('data-target');
      const prefix = counter.getAttribute('data-prefix') || '';
      
      const updateCounter = () => {
        const c = +counter.innerText.replace(/,/g, '');
        const increment = target / 30; // Adjust speed
        
        if (c < target) {
          counter.innerText = prefix + Math.ceil(c + increment).toLocaleString();
          setTimeout(updateCounter, 30);
        } else {
          counter.innerText = prefix + target.toLocaleString();
        }
      };
      
      updateCounter();
    });
  }

  // 5. Progress Bar Logic
  function runProgressBar() {
    const fill = document.getElementById('reward-fill');
    if (fill) {
      fill.style.width = '0%';
      setTimeout(() => {
        fill.style.width = fill.getAttribute('data-width');
      }, 300);
    }
  }

  // 6. CSS Chart Logic
  function runCharts() {
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
      bar.style.height = '0%';
      setTimeout(() => {
        bar.style.height = bar.getAttribute('data-height');
      }, 300);
    });
  }

  // Initial trigger for default open sections
  setTimeout(() => {
    runCounters();
    runProgressBar();
    runCharts();
  }, 500);

});
