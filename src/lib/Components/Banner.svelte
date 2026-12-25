<script>
  
  
  /**
   * @typedef {Object} Props
   * @property {string} [banner_img]
   * @property {string} [banner_alt]
   */

  /** @type {Props} */
  let { banner_img = "", banner_alt = "" } = $props();
</script>

<img
  class="self-center banner-img"
  width="100%"
  src={banner_img}
  alt={banner_alt} />
