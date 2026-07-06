const API_URL = 'https://api.adviceslip.com/advice';

const diceBtn = document.getElementById('dice-btn');
const adviceId = document.getElementById('advice-id');
const adviceText = document.getElementById('advice-text');

async function getAdvice() {
  diceBtn.disabled = true;
  adviceText.setAttribute('aria-busy', 'true');

  try {
    // Cache-busting param, since the Advice Slip API is aggressively cached
    // by some browsers/CDNs and can otherwise return the same quote.
    const response = await fetch(`${API_URL}?t=${Date.now()}`);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();

    adviceId.textContent = `ADVICE #${data.slip.id}`;
    adviceText.textContent = `"${data.slip.advice}"`;
  } catch (error) {
    console.error('Failed to fetch advice:', error);
    adviceText.textContent = 'Something went wrong fetching advice. Please try again.';
  } finally {
    diceBtn.disabled = false;
    adviceText.removeAttribute('aria-busy');
  }
}

diceBtn.addEventListener('click', getAdvice);

// Load a fresh piece of advice as soon as the page opens.
getAdvice();
