const btn = document.getElementById('generate');
const output = document.getElementById('output');

btn.addEventListener('click', async () => {
  output.innerHTML = '<p>Generating...</p>';
  const topic = document.getElementById('topic').value.trim();

  try {
    const response = await fetch('http://localhost:5000/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    });

    const data = await response.json();

    if (data.error) {
      output.innerHTML = `<pre style="color:red">${JSON.stringify(data, null, 2)}</pre>`;
      return;
    }

    output.innerHTML = `<pre>${data.idea}</pre>`;
  } catch (err) {
    output.innerHTML = `<pre style="color:red">${err.message}</pre>`;
  }
});
