



async function translate(text, language) {
  const prompt = `Translate to ${language}: ${text}` 
  document.getElementById('txt-area').value = "Working..."

  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({prompt: prompt})
    });
    const data = await response.json();
    
    document.getElementById('txt-area').value = data.text
  } catch (err) {
    console.error("API Error:", err.message);
  }
}
function whichLanguage() {
  const radios = document.getElementsByName('lang');
  let language = "french"; // default

  for (const radio of radios) {
    if (radio.checked) {
      language = radio.value;
      break;
    }
  }
  return language;
}

document.getElementById('translateBtn').onclick = async function(event) {
    event.preventDefault(); // Stops the page from reloading!
    const input = document.getElementById('txt-area');
    const textToTranslate = input.value;
    const language = whichLanguage();
    await translate(textToTranslate, language);
};
