document.addEventListener('DOMContentLoaded', () => {
  const noteForm = document.getElementById('noteForm');
  const outputSection = document.getElementById('outputSection');
  const output = document.getElementById('output');
  const loading = document.getElementById('loading');
  const error = document.getElementById('error');

  // Handle form submission
  noteForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const unitName = document.getElementById('unitName').value.trim();
    const ref = document.getElementById('ref').value.trim();

    if (!title || !unitName || !ref) {
      showError('Please fill in all fields');
      return;
    }

    // Clear previous output and show loading
    output.innerHTML = '';
    outputSection.style.display = 'none';
    error.style.display = 'none';
    loading.style.display = 'block';
    noteForm.style.display = 'none';

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, unitName, ref }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || `Error: ${response.status}`);
      }

      const data = await response.json();
      output.innerHTML = data.html;
      outputSection.style.display = 'block';
      loading.style.display = 'none';
    } catch (err) {
      showError(err.message || 'Failed to generate notes. Please try again.');
      loading.style.display = 'none';
      noteForm.style.display = 'block';
    }
  });

  window.resetForm = () => {
    noteForm.reset();
    outputSection.style.display = 'none';
    noteForm.style.display = 'block';
    output.innerHTML = '';
    error.style.display = 'none';
    window.scrollTo(0, 0);
  };

  function showError(message) {
    error.textContent = message;
    error.style.display = 'block';
    loading.style.display = 'none';
    noteForm.style.display = 'block';
  }
});
