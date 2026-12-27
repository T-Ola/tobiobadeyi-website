// Email signup. Paste the form's POST URL from your email platform between the
// quotes (Kit, Mailchimp, Beehiiv...). The address is sent as the field named below.
const SIGNUP_ENDPOINT = "";
const SIGNUP_FIELD = "email_address";

const form = document.getElementById("signup");
const statusLine = document.getElementById("signup-status");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!SIGNUP_ENDPOINT) {
    statusLine.textContent =
      "Email signup isn't open yet, so your address wasn't saved. Connect with me on LinkedIn for now.";
    return;
  }
  const button = form.querySelector("button");
  button.disabled = true;
  statusLine.textContent = "Signing you up...";
  try {
    const body = new FormData();
    body.append(SIGNUP_FIELD, form.elements.email.value.trim());
    const response = await fetch(SIGNUP_ENDPOINT, {
      method: "POST",
      body,
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error(`Signup failed: ${response.status}`);
    form.reset();
    statusLine.textContent = "You're in. Check your inbox.";
  } catch (error) {
    console.error(error);
    statusLine.textContent = "That didn't go through. Please try again in a minute.";
  } finally {
    button.disabled = false;
  }
});
