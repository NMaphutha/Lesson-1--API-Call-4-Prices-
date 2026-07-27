/*This code simulates loading pricing data from a server, 
updates a webpage with that data, handles errors gracefully, 
and adds click tracking for pricing buttons. */
const SIMULATE_NETWORK_ERROR = false; // true- the “network request” will fail on purpose
 
//This function simulates fetching pricing data from a server. API Call
function fetchPricing() {
  return new Promise((resolve, reject) => {  //A Promise in JavaScript is a placeholder for a value that will come later.
    //The parameters resolve and reject are special functions provided by JavaScript that let you report success or failure of an asynchronous operation.
    setTimeout(() => {
      if (SIMULATE_NETWORK_ERROR) {
        reject(new Error("Network request failed"));
        return;
      }
 
      resolve({
        basic: 9,
        pro: 19,
        enterprise: 49,
        Org:81
      });
    }, 600); // simulated network delay
  });

}
//update the UI
function renderPricing(prices) {
  const cards = document.querySelectorAll("[data-plan]");
 
  cards.forEach((card) => {
    const plan = card.dataset.plan;// Get the plan type
    const amountEl = card.querySelector("[data-price-target]");
 
    if (prices[plan] !== undefined) { //e.g. prices["pro"] → 19
      amountEl.textContent = prices[plan];
    }
  });
}
//what happens if API fails, This runs when pricing cannot be loaded.
function renderFallback() {
  const fallbackDefaults = { basic: 9, pro: 19, enterprise: 49, Org:80 }; //So the UI still shows something instead of being blank.
  renderPricing(fallbackDefaults);
 
  const fallbackMessage = document.querySelector("[data-fallback]");
  fallbackMessage.hidden = false;
}
//This is the main function that runs everything.
// the async - says This function deals with something that happens in the future (not immediately).”
async function loadPricing() {
  try {
    const prices = await fetchPricing(); //Wait for fetchPricing(), if succesfull -update UI with real prices
    renderPricing(prices);
  } catch (error) {
    console.error("Failed to load pricing:", error);
    renderFallback();
  }
}
 
document.querySelectorAll(".card__button").forEach((button) => {
  button.addEventListener("click", (event) => {
    const plan = event.target.closest("[data-plan]").dataset.plan;
    console.log(`Selected plan: ${plan}`);
  });
});

 
// Kick things off once the DOM is ready
document.addEventListener("DOMContentLoaded", loadPricing);

/*notes: 
-ASYNC Operation:
A task that takes time to finish, 
so JavaScript doesn’t wait for it — it continues running other code while the task finishes in the background.
An async function always returns a Promise.

-A Promise is a container you use to manage the result of an async operation.

-data-plan is a custom HTML attribute used to store the type of plan (basic, pro, etc.)
 so JavaScript can easily identify and work with each card.*/
 
