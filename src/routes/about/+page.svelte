<script>
  import Louie from "#lib/assets/about/About_Louie.png?w=801;540;400&enhanced";
  import Ari from "#lib/assets/about/About_Ari.png?w=801;540;400&enhanced";
  import banner_img from "#lib/assets/banners/About_Header.png?w=1921;1536;1080;768;540&enhanced";
  import Banner from "#lib/Components/Banner.svelte";
  import { site_content as page_content } from "#lib/content/content.js";

  const banner_alt = "Sami Clark with her dog Ari.";
  const about = page_content.About;
</script>

<svelte:head>
  <title>Meet Your Trainer, Sami Clark | Dogs By Nature</title>
  <meta
    name="description"
    content="Sami Clark is a certified dog trainer with over 20 years of experience, specializing in confidence building, aggression and resource guarding." />
</svelte:head>

<main>
  <Banner
    {banner_img}
    {banner_alt} />
  <div class="w-full flex flex-col content">
    <section
      id="Trainer-Details"
      class="w-full px-16 flex flex-col gap-12 bg-white py-8">
      <h1 class="font-ostrich_black text-xl hero">{about.Hero}</h1>
      <div class="space-y-4 font-sans about">
        {#each about["Your Trainer"] as p (p)}
          <p>{p}</p>
        {/each}
      </div>
      <div class="grid lg:grid-rows-1 lg:grid-cols-2 grid-cols-1 grid-rows-2 gap-x-12 py-8 ari-louie">
        {#each about.Dogs as item, index (index)}
          <div class="flex flex-col gap-y-4">
            <enhanced:img
              class="shadow-sm w-full h-auto {index == 0 ? 'louie' : 'ari'}"
              src={index == 0 ? Louie : Ari}
              alt={item.alt}
              sizes="(min-width: 1024px) 50vw, 100vw"
              loading="lazy" />
            <h1 class="h1 font-neonoir">{index == 0 ? "Louie" : "Ari"}</h1>
            {#each item.text as text (text)}
              <p>{text}</p>
            {/each}
          </div>
        {/each}
      </div>
    </section>
  </div>
</main>
