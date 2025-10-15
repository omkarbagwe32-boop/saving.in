let totalSaved = 0;
const target = 20000;

document.getElementById('saveForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const amount = parseInt(document.getElementById('amount').value);
  const note = document.getElementById('note').value.trim();

  if (!name || isNaN(amount) || amount <= 0 || !note) {
    alert("Please fill in all fields correctly.");
    return;
  }

  totalSaved += amount;
  const percent = Math.min((totalSaved / target) * 100, 100);
  const progressBar = document.getElementById('progress');
  progressBar.style.width = percent + '%';
  progressBar.textContent = Math.floor(percent) + '%';

  const entry = document.createElement('li');
  entry.textContent = `${name} saved ₹${amount} — "${note}"`;
  document.getElementById('logList').appendChild(entry);

  document.getElementById('saveForm').reset();
});

