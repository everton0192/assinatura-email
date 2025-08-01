const form = document.getElementById('signatureForm');
const preview = document.getElementById('preview');
const photoInput = document.getElementById('photo');

let imageBase64 = "";

photoInput.addEventListener('change', function () {
  const file = photoInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = function () {
      imageBase64 = reader.result;
      updatePreview();
    };
    reader.readAsDataURL(file);
  }
});

form.addEventListener('input', updatePreview);

function updatePreview() {
  const name = document.getElementById('name').value;
  const role = document.getElementById('role').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  const linkedin = document.getElementById('linkedin').value;
  const color = document.getElementById('color').value;

  const imgHTML = imageBase64
    ? `<img src="${imageBase64}" alt="Foto" />`
    : '';

  const html = `
    <div class="signature-content" style="color: ${color};">
      ${imgHTML}
      <div>
        <strong style="font-size:16px;">${name}</strong><br/>
        <span>${role}</span><br/>
        ${phone ? `📞 <a href="tel:${phone}">${phone}</a><br/>` : ""}
        ${email ? `✉️ <a href="mailto:${email}">${email}</a><br/>` : ""}
        ${linkedin ? `🔗 <a href="${linkedin}" target="_blank">LinkedIn</a>` : ""}
      </div>
    </div>
  `;
  preview.innerHTML = html;
}

function copyHTML() {
  const temp = document.createElement('textarea');
  temp.value = preview.innerHTML;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
  alert("Código HTML copiado para a área de transferência!");
}
