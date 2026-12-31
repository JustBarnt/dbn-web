<script>
  import IconBanner from "#lib/assets/our-classes/OurClasses_Icons.png";
  import banner_img from "#lib/assets/banners/OurClasses_Header.png?w=1921;1536;1080;768;540&enhanced";
  import Banner from "#lib/Components/Banner.svelte";
  import { site_content } from "#lib/content/content.js";
  import ClassesCard from "./ClassesCard.svelte";

  const banner_alt = "An image of a dog being walked.";

  const page_content = site_content["Our Classes"];
  const pkgs = page_content.Packages;
  const { Lessons, Walks, Classes } = pkgs;
</script>

<svelte:head>
  <title>Dog Training Classes in Dayton | Dogs By Nature</title>
  <meta
    name="description"
    content="Private lessons, group classes and dog walks, from puppy socialization and CGC prep to confidence building and sport dog work." />
</svelte:head>

<main>
  <Banner
    {banner_img}
    {banner_alt} />
  <section
    id="PrivateLessons"
    class="flex flex-col lg:px-24 lg:py-16 px-12 py-8 bg-white gap-y-12">
    <div class="lg:w-3/4 w-full self-center">
      <img
        src={IconBanner}
        alt="Banner of Icons Illustrating Classes Offered" />
    </div>
    <div class="flex flex-col gap-8">
      <div>
        <h1 class="font-ostrich_med text-5xl lg:text-center sm:text-left">
          {Lessons.Title}
        </h1>
        <p class="text-sm">{Lessons.Desc}</p>
      </div>
      <div class="flex lg:flex-row flex-col lg:items-stretch lg:justify-start items-center justify-center lg:gap-x-8 gap-y-8">
        {#each Lessons.Levels as Level (Level)}
          <ClassesCard
            card_points={Level.Details}
            card_title={Level.Title}
            price={Level.Price}
            additional_info={Level.Additional}>
            {#snippet image()}
              <div>
                <img
                  class="mx-auto"
                  width="75%"
                  src={Level.Image}
                  alt=""
                  loading="lazy" />
              </div>
            {/snippet}
          </ClassesCard>
        {/each}
      </div>
    </div>
  </section>
  <section
    id="DogWalking"
    class="flex flex-col lg:px-24 lg:py-16 px-12 py-8 bg-surface-50
    gap-y-12">
    <div class="flex flex-col gap-8">
      <div class="flex flex-col items-center">
        <h1 class="font-ostrich_med text-5xl text-center">
          {Walks.Title}
        </h1>
        <p class="text-sm">{Walks.Desc}</p>
      </div>
      <div class="grid lg:grid-cols-3 md:grid-cols-1 lg:gap-8 gap-y-8">
        {#each Walks.Levels as Level (Level)}
          <ClassesCard
            card_points={Level.Details}
            card_title={Level.Title}
            price={Level.Price}
            additional_info={Level.Additional}>
            {#snippet image()}
              <div>
                <img
                  class="mx-auto"
                  width="75%"
                  src={Level.Image}
                  alt=""
                  loading="lazy" />
              </div>
            {/snippet}
          </ClassesCard>
        {/each}
      </div>
    </div>
  </section>
  <section
    id="GroupTraining"
    class="flex flex-col lg:px-24 lg:py-16 px-12 py-8 bg-white gap-y-12">
    <div class="flex flex-col gap-8">
      <div>
        <h1 class="font-ostrich_med text-5xl text-center">
          {Classes.Title}
        </h1>
        <p class="text-sm">{Classes.Desc}</p>
      </div>
      <div class="grid lg:grid-cols-3 md:grid-cols-1 lg:gap-8 gap-y-8">
        {#each Classes.Levels as Level (Level)}
          <ClassesCard
            width="w-full"
            additional_info={Level.Additional}
            card_title={Level.Title}
            price={Level.Heading}>
            {#snippet image()}
              <div>
                <img
                  class="mx-auto"
                  width="75%"
                  src={Level.Image}
                  alt=""
                  loading="lazy" />
              </div>
            {/snippet}
          </ClassesCard>
        {/each}
      </div>
    </div>
  </section>
</main>
