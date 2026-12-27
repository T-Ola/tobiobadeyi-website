// Email signup. Posts to the "Newsletter site" form in Kit (form 10387782).
const SIGNUP_ENDPOINT = "https://app.kit.com/forms/10387782/subscriptions";

const form = document.getElementById("signup");
const statusLine = document.getElementById("signup-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.disabled = true;
  statusLine.textContent = "Signing you up...";
  try {
    const body = new FormData();
    body.append("email_address", form.elements.email.value.trim());
    const response = await fetch(SIGNUP_ENDPOINT, {
      method: "POST",
      body,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Signup failed: ${response.status}`);
    const result = await response.json();
    // Kit sends signups it isn't sure about to a page that checks they're human.
    if (result.status === "quarantined" && /^https:\/\//.test(result.url)) {
      window.location.assign(result.url);
      return;
    }
    // Kit can reject a signup and still answer 200.
    if (result.status !== "success") throw new Error(`Signup failed: ${result.status}`);
    form.reset();
    statusLine.textContent =
      "Thanks for signing up. If you get a confirmation email, click the link in it to finish.";
  } catch (error) {
    console.error(error);
    statusLine.textContent = "That didn't go through. Please try again in a minute.";
  } finally {
    button.disabled = false;
  }
});
