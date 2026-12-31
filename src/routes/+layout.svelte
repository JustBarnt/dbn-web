<script>
  import Footer from "#lib/Components/Footer.svelte";
  import Header from "#lib/Components/Header.svelte";
  import ContactUs from "#lib/Components/ContactUs.svelte";
  import "../app.css";

  /**
   * @typedef {Object} Props
   * @property {import('svelte').Snippet} [children]
   */

  /** @type {Props} */
  let { children } = $props();
</script>

<div class="grid w-full grid-rows-[auto_1fr_auto]">
  <Header />
  <div class="bg-surface-50 space-y-4">
    {@render children?.()}
  </div>
  <Footer>
    <ContactUs />
  </Footer>
</div>
