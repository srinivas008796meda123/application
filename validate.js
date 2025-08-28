document.getElementById('studentForm').addEventListener('submit', function (event) {
  event.preventDefault();

  // Remove previous errors
  const errors = this.querySelectorAll('.error');
  errors.forEach(e => e.remove());

  let hasError = false;

  function showError(input, message) {
    const error = document.createElement('div');
    error.className = 'error';
    error.textContent = message;
    input.insertAdjacentElement('afterend', error);
    hasError = true;
  }

  const fullName = this.fullName.value.trim();
  const email = this.email.value.trim();
  const dob = this.dob.value;
  const gender = this.gender.value;
  const phone = this.phone.value.trim();
  const course = Array.from(this.course.selectedOptions).map(opt => opt.value);
  const grade = this.grade.value;
  const agree = this.agree.checked;

  if (!fullName) showError(this.fullName, 'Full Name is required.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) showError(this.email, 'Valid email is required.');
  if (!dob) showError(this.dob, 'Date of Birth is required.');
  if (!gender) showError(this.gender, 'Please select your gender.');
  if (!phone || !/^\d{3}[- ]?\d{3}[- ]?\d{4}$/.test(phone)) showError(this.phone, 'Valid phone number is required (e.g., 123-456-7890).');
  if (course.length === 0) showError(this.course, 'Select at least one course.');
  if (!grade || isNaN(grade) || grade < 0 || grade > 10) showError(this.grade, 'GPA must be between 0 and 10.');
  if (!agree) showError(this.agree, 'You must agree to the terms.');

  if (!hasError) {
    this.submit();
  }
});
