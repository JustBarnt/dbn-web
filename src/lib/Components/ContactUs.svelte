<script>
  import Facebook from "#lib/icons/facebook.svelte";
  import Instagram from "#lib/icons/instagram.svelte";
  import Messenger from "#lib/icons/messenger.svelte";

  let isSending = $state(false);
  let status = $state("");
  let didSend = $state(false);

  /** @param {SubmitEvent & { currentTarget: HTMLFormElement }} event */
  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    isSending = true;
    status = "Sending...";
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form)
      });

      const data = await response.json();
      if (data.success) {
        status = "Form Submitted Successfully"
        didSend = true;
        form.reset();
      } else {
        status = data.message;
      }
    } finally {
      isSending = false;
    }
  }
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
    <!-- TODO: Update web3form to use  -->
    <form
      onsubmit={handleSubmit}
      class="flex flex-col justify-evenly h-full [&>label>input]:p-2 [&>label>textarea]:p-2 gap-2"
      action="https://api.web3forms.com/submit"
      method="POST">
      <input type="hidden" name="access_key" value="d9b3c274-9dd2-4aed-9f1d-7a311820d43b" />
      <p class="text-primary-contrast-600-400 p-2 bg-primary-600-400 {didSend ? '' : 'hidden'}" aria-live="polite">{status}</p>
      <label for="name">
        <input
          id="name"
          class=""
          type="text"
          name="name"
          placeholder="Full Name"
          required />
      </label>
      <label for="email">
        <input
          id="email"
          class=""
          type="email"
          name="email"
          placeholder="address@mail.com"
          required />
      </label>
      <label for="phone">
        <input
          id="phone"
          class=""
          type="tel"
          name="phone"
          placeholder="Ex: 123-456-7890 or 1234567890"
          required />
      </label>
      <label for="message">
        <textarea
          id="message"
          required
          class="resize-none w-full min-h-64"
          placeholder="Message"
          name="message"></textarea>
      </label>
      <label for="send">
        <button
          disabled={isSending}
          id="send"
          name="send"
          type="submit"
          class="self-center text-primary-contrast-500 font-ostrich_black ">Send</button>
      </label>
      <input type="checkbox" name="botcheck" class="hidden" />
    </form>
  </div>
</section>
