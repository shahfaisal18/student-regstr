const form = document.getElementById('registrationForm');
const cnicInput = document.getElementById('cnic');
const fcnicInput = document.getElementById('fcnic');
const phoneInput = document.getElementById('phone');
const photoInput = document.getElementById('photo');

function formatCnic(value) {
  const digits = value.replace(/\D/g, '').slice(0, 13);
  const part1 = digits.slice(0, 5);
  const part2 = digits.slice(5, 12);
  const part3 = digits.slice(12);
  let formatted = part1;
  if (part2) formatted += '-' + part2;
  if (part3) formatted += '-' + part3;
  return formatted;
}

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  const part1 = digits.slice(0, 4);
  const part2 = digits.slice(4);
  return part2 ? part1 + ' ' + part2 : part1;
}

cnicInput.addEventListener('input', e => {
  e.target.value = formatCnic(e.target.value);
});
fcnicInput.addEventListener('input', e => {
  e.target.value = formatCnic(e.target.value);
});
phoneInput.addEventListener('input', e => {
  e.target.value = formatPhone(e.target.value);
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const file = photoInput.files[0];
  if (file) {
    const okType = /image\/(jpeg|jpg|png)/.test(file.type);
    const okSize = file.size <= 500 * 1024;
    if (!okType || !okSize) {
      alert('Please upload JPG/PNG image under 500KB.');
      return;
    }
  }
  if (!form.reportValidity()) return;
  alert('Form submitted! (Demo)');
});


