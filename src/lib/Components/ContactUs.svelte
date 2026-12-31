<script>
  import Facebook from "#lib/icons/facebook.svelte";
  import Instagram from "#lib/icons/instagram.svelte";
  import Messenger from "#lib/icons/messenger.svelte";

  const STATE = { idle: 0, sending: 1, sent: 2, failed: 3 };

  let currentState = $state(STATE.idle);
  let status = $state("");

  /** @param {SubmitEvent & { currentTarget: HTMLFormElement }} event */
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    currentState = STATE.sending;
    status = "Sending...";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form)
      });

      const data = await response.json();
      if (data.success) {
        currentState = STATE.sent;
        status = "Form Submitted Successfully";
        form.reset();
      } else {
        currentState = STATE.failed;
        status = "An unexpected error has occurred please reach out to (937) 272-7697 for your inquiry and about the " + "site issue.";
      }
    } catch (error) {
      currentState = STATE.failed;
      status = "An unexpected error has occurred please reach out to (937) 272-7697 for your inquiry and about the site issue.";
      console.error(error);
    }
  }

  let statusClasses = $derived.by(() => {
    return currentState !== STATE.failed ? "text-primary-contrast-600-400 bg-primary-600-400" : "text-error-contrast-600-400 bg-error-600-400";
  });
</script>

<section
  id="Contact-Us"
  class="flex flex-col items-center py-4">
  <div
    class="space-y-4"
    data-name="hero-el">
    <h2 class="font-ostrich_med text-5xl text-center">
      READY TO GET STARTED OR HAVE QUESTIONS?
      <br />
      CONTACT US TO SCHEDULE A CONSULTATION!
    </h2>
    <div class="flex justify-center items-center gap-8">
      <Facebook width="32" />
      <Messenger width="32" />
      <Instagram width="28" />
    </div>
  </div>
  <div
    id="contact-us-form"
    class="w-full h-full p-4"
    data-name="form-el">
    <form
      onsubmit={handleSubmit}
      class="flex flex-col justify-evenly h-full [&>label>input]:p-2 [&>label>textarea]:p-2 gap-2"
      action="https://api.web3forms.com/submit"
      method="POST">
      <input
        type="hidden"
        name="access_key"
        value="d9b3c274-9dd2-4aed-9f1d-7a311820d43b" />
      <input
        type="hidden"
        name="subject"
        value="New inquiry from dogsbynature.dog" />
      <p
        class="p-2 {currentState === STATE.sent || currentState === STATE.failed ? statusClasses : 'sr-only'}"
        aria-live="polite">
        {status}
      </p>
      <label for="name">
        <span class="sr-only">Full name</span>
        <input
          id="name"
          class=""
          type="text"
          name="name"
          placeholder="Full Name"
          required />
      </label>
      <label for="email">
        <span class="sr-only">Email Address</span>
        <input
          id="email"
          class=""
          type="email"
          name="email"
          placeholder="Email Address"
          required />
      </label>
      <label for="phone">
        <span class="sr-only">Phone Number</span>
        <input
          id="phone"
          class=""
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required />
      </label>
      <label for="message">
        <span class="sr-only">Message</span>
        <textarea
          id="message"
          required
          class="resize-none w-full min-h-64"
          placeholder="Message"
          name="message"></textarea>
      </label>
      <button
        disabled={currentState == STATE.sending}
        type="submit"
        class="self-center text-primary-contrast-500 font-ostrich_black">
        {currentState === STATE.sending ? "Sending..." : "Send"}
      </button>
      <input
        type="checkbox"
        name="botcheck"
        class="hidden" />
    </form>
  </div>
</section>
