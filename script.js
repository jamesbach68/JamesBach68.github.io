document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navbar scroll effect
    const header = document.getElementById('header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 100) {
            header.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.7)';
            header.style.height = 'var(--nav-scroll-height)';
        } else {
            header.style.boxShadow = 'none';
            header.style.height = 'var(--nav-height)';
        }

        lastScrollTop = scrollTop;
    });

    // Mobile Menu Toggle (Simple implementation)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Toggle mobile menu visibility
            // For now, we'll just alert or log, but in a real app we'd toggle a class
            // Let's implement a basic toggle
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.right = '0';
                navLinks.style.width = '100%';
                navLinks.style.backgroundColor = 'var(--light-navy)';
                navLinks.style.flexDirection = 'column';
                navLinks.style.padding = '20px';
                navLinks.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.7)';
            }
        });
    }

    // Timezone Population
    const timezoneSelect = document.getElementById('timezone');
    if (timezoneSelect) {
        const timezones = Intl.supportedValuesOf ? Intl.supportedValuesOf('timeZone') : [
            'UTC', 'America/New_York', 'America/Los_Angeles', 'Europe/London', 'Asia/Tokyo'
        ];

        const userTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

        timezones.forEach(tz => {
            const option = document.createElement('option');
            option.value = tz;
            option.textContent = tz.replace(/_/g, ' ');
            if (tz === userTimezone) {
                option.selected = true;
            }
            timezoneSelect.appendChild(option);
        });
    }

    // Booking Form Submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, this would send data to a backend
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData);
            console.log('Booking Request:', data);

            alert(`Thanks ${data.name}! Your meeting request for ${data.date} at ${data.time} (${data.timezone}) has been noted. (This is a demo)`);
            bookingForm.reset();
        });
    }
});
