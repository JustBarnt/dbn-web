<script>
  import banner_img from "#lib/assets/banners/Blog_Header.png?w=1921;1536;1080;768;540&enhanced";
  import Banner from "#lib/Components/Banner.svelte";

  const banner_alt = "A photo of three dogs laying in the grass.";
</script>

<svelte:head>
  <title>Dog Training Blog | Dogs By Nature</title>
  <meta
    name="description"
    content="Dog training tips and articles from Dogs By Nature. Coming Soon." />
</svelte:head>

<main>
  <Banner
    {banner_img}
    {banner_alt} />

  <section
    id="Blogs"
    class="w-full lg:px-16 lg:py-8 p-8 flex flex-col gap-8">
    <h1 class="font-ostrich_med text-5xl text-center">Coming Soon!</h1>
  </section>
</main>
