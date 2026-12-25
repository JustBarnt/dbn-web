<script>
  import blog_img from "/assets/banners/Blog_Header.png"
  import Banner from "$lib/Components/Banner.svelte";

  const banner_img = blog_img;
  const banner_alt =  "A photo of three dogs laying in the grass.";
</script>

<content>
  <Banner {banner_img} {banner_alt} />
</content>
