<script>
  import logo from "#lib/assets/logo.png";
  import { page } from "$app/state";

  let pathname = $derived(page.url.pathname);
  let open = $state(false);
</script>

<header class="flex lg:flex-row lg:justify-between lg:items-center flex-col gap-y-4 sticky top-0 z-1000 bg-surface-50/80 backdrop-blur-xs p-4 border-b-primary-500 border-b-8">
  <div class="flex justify-between items-center lg:contents">
    <img
      class="self-center"
      width="280px"
      src={logo}
      alt="Dogs By Nature Logo"
      data-name="logo-el" />
    <button
      type="button"
      class="lg:hidden p-2 bg-transparent shadow-none text-black"
      aria-label="Menu"
      aria-expanded={open}
      aria-controls="site-menu"
      onclick={() => (open = !open)}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        aria-hidden="true">
        <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
      </svg>
    </button>
  </div>

  <div
    id="site-menu"
    class="{open ? 'flex' : 'hidden'} flex-col gap-4 lg:contents">
    <nav
      class="lg:w-1/3 lg:min-w-100"
      data-name="nav-el">
      <ul class="font-ostrich_med dbn-ul-list lg:justify-between justify-evenly md:text-3xl text-2xl">
        <li class={pathname === "/" ? "active" : ""}>
          <a
            onclick={() => (open = false)}
            href="/">
            HOME
          </a>
        </li>
        <li class={pathname === "/classes" ? "active" : ""}>
          <a
            onclick={() => (open = false)}
            href="/classes">
            OUR CLASSES
          </a>
        </li>
        <li class={pathname === "/faqs" ? "active" : ""}>
          <a
            onclick={() => (open = false)}
            href="/faqs">
            FAQS
          </a>
        </li>
        <li class={pathname === "/blogs" ? "active" : ""}>
          <a
            onclick={() => (open = false)}
            href="/blogs">
            BLOG
          </a>
        </li>
        <li class={pathname === "/about" ? "active" : ""}>
          <a
            onclick={() => (open = false)}
            href="/about">
            YOUR TRAINER
          </a>
        </li>
      </ul>
    </nav>
    <div
      class="flex lg:flex-row lg:justify-end justify-between items-center"
      data-name="contact-el">
      <a
        class="lg:mr-4 text-lg px-7 py-3 min-w-fit rounded-[999px] bg-primary-500 hover:bg-tertiary-500 text-primary-contrast-500 font-neonoir"
        href="#contact-us-form">
        Contact Us
      </a>
      <a
        class="font-ostrich_black text-secondary-500 text-2xl whitespace-nowrap"
        href="tel:937-272-7697">
        937-272-7697
      </a>
    </div>
  </div>
</header>
