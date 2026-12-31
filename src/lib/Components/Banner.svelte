<script>
  /**
   * @typedef {Object} Props
   * @property {import("@sveltejs/enhanced-img").Picture | string} [banner_img]
   * @property {string} [banner_alt]
   */

  /** @type {Props} */
  let { banner_img = "", banner_alt = "" } = $props();
</script>

<enhanced:img
  class="self-center banner-img w-full h-auto"
  src={banner_img}
  alt={banner_alt}
  sizes="100vw"
  fetchpriority="high" />
