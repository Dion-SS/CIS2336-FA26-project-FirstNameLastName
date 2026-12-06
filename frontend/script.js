const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
        const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', !isOpen);
        nav.classList.toggle('open', !isOpen);
    });
  }

const bookingForm = document.querySelector('#booking-form');
if (bookingForm) {
    const dateInput = bookingForm.elements.date;
    const today = new Date();
    dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    bookingForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const result = document.querySelector('#booking-result');
      result.textContent = '';
      result.className = 'form-result';
      if (!bookingForm.reportValidity()) return;
      const data = Object.fromEntries(new FormData(bookingForm).entries());
      if (data.date < dateInput.min){
        result.textContent = 'Choose today or a future date.';
        result.classList.add('error');
        return;
      }
      if (data.startTime >= data.endTime) {
        result.textContent = 'End time must be after start time.';
        result.classList.add('error');
        return;
      }
      const duration = (new Date(`1970-01-01T${data.endTime}`) - new Date(`1970-01-01T${data.startTime}`)) / 60000;
      if (duration < 30) {
        result.textContent = 'Booking must be at least 30 minutes.';
        result.classList.add('error');
        return;
      }
      try {
        const response = await fetch('api/bookings', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)});
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.message || 'Booking failed.');
        result.textContent = payload.message;
        result.classList.add('success');
        bookingForm.reset();
        dateInput.min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
      } catch (error) {
        result.textContent = error.message || 'Could not reach the booking service. Start the node.js server again.';
        result.classList.add('error');
      }
    });
}