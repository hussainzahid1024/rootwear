// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');

navToggle.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// Add to cart feedback (no backend — just a friendly confirmation)
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const original = btn.textContent;
    btn.textContent = 'Added ✓';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1500);
  });
});

// Waitlist form — submits to Formspree (see index.html form action).
// Set up your own free endpoint at https://formspree.io and swap in
// YOUR_FORM_ID in index.html before this will actually collect emails.
const waitlistForm = document.getElementById('waitlistForm');
const formNote = document.getElementById('formNote');
const defaultNote = formNote.textContent;

waitlistForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('waitlistEmail').value;
  const submitBtn = waitlistForm.querySelector('button');
  const originalBtnText = submitBtn.textContent;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Joining...';

  try {
    const response = await fetch(waitlistForm.action, {
      method: 'POST',
      body: new FormData(waitlistForm),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      formNote.textContent = `Thanks! We'll email ${email} as soon as we launch.`;
      waitlistForm.reset();
    } else {
      formNote.textContent = "Something went wrong — please try again in a moment.";
    }
  } catch (err) {
    formNote.textContent = "Something went wrong — please try again in a moment.";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
    setTimeout(() => { formNote.textContent = defaultNote; }, 6000);
  }
});
