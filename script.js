let selectedLabel = null;

const labels = document.querySelectorAll('.label');
const zones = document.querySelectorAll('.dropzone');
const result = document.getElementById('result');

labels.forEach(label => {
  label.addEventListener('click', () => {
    labels.forEach(l => l.classList.remove('selected'));
    selectedLabel = label;
    label.classList.add('selected');
  });
});

zones.forEach(zone => {
  zone.addEventListener('click', () => {
    if (!selectedLabel) return;

    zone.querySelectorAll('.label').forEach(l => l.remove());
    zone.appendChild(selectedLabel);

    selectedLabel.classList.remove('selected');
    selectedLabel = null;
  });
});

document.getElementById('check').addEventListener('click', () => {
  let correct = 0;

  zones.forEach(zone => {
    const label = zone.querySelector('.label');
    if (label && label.dataset.name === zone.dataset.answer) {
      correct++;
    }
  });

  result.textContent =
    correct === 7
      ? "🎉 ¡Felicidades! Todos los ejes están correctos."
      : `✔️ Tienes ${correct} de 7 aciertos`;
});

document.getElementById('reset').addEventListener('click', () => {
  const labelsContainer = document.querySelector('.labels');
  const result = document.getElementById('result');

  document.querySelectorAll('.dropzone .label').forEach(label => {
    labelsContainer.appendChild(label);
  });

  result.textContent = '';
});

const creditsBtn = document.getElementById('creditsBtn');
const creditsModal = document.getElementById('creditsModal');
const closeCredits = document.getElementById('closeCredits');

creditsBtn.addEventListener('click', () => {
  creditsModal.style.display = 'flex';
});

closeCredits.addEventListener('click', () => {
  creditsModal.style.display = 'none';
});

creditsModal.addEventListener('click', (e) => {
  if (e.target === creditsModal) {
    creditsModal.style.display = 'none';
  }
});
