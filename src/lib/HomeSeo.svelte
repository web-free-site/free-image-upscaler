<script lang="ts">
  import homeSeo from '../home-seo.json'
  import { SITE } from '../site'

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeSeo.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
</script>

<svelte:head>
  <script type="application/ld+json">
    {JSON.stringify(faqJsonLd)}
  </script>
</svelte:head>

<section id="home-seo" class="home-seo" aria-labelledby="home-seo-title">
  <h2 id="home-seo-title">Why use a browser-based AI upscaler?</h2>
  <p>
    <strong>Free Image Upscaler</strong> is a practical enlarger for photographers, shop owners, and
    anyone fixing undersized files before print or web. It applies Real-ESRGAN super-resolution at ×2 or
    ×4 while your image stays on disk: decoding, tiling, and inference run in a Web Worker backed by
    WebGPU or WebAssembly through onnxruntime-web—not on a remote GPU farm.
  </p>
  <p>
    That local-first setup protects client work and personal albums, avoids queue times on busy APIs,
    and keeps pricing simple (free, no sign-up). A built-in compare view lets you check skin texture,
    fabric weave, or screenshot type before you commit to a download.
  </p>

  <h2>Five steps from file to sharper pixels</h2>
  <ol class="home-seo-steps">
    {#each homeSeo.steps as step, i}
      <li><strong>Step {i + 1}.</strong> {step}</li>
    {/each}
  </ol>
  <p>
    New to super-resolution? Start with our
    <a href={homeSeo.guideUrl}>browser upscaling walkthrough on web-free.site</a>
    or the in-app article
    <a href="/how-to-upscale-an-image-in-the-browser">how to upscale an image in the browser</a>. Headed
    to a print shop? Read <a href="/upscale-a-photo-for-print">upscale a photo for print</a>. Soft
    originals may also benefit from
    <a href="/enhance-a-blurry-photo">enhance a blurry photo</a>.
  </p>

  <h2>Your files stay on your hardware</h2>
  <p>
    We do not operate an image-ingest API or retention bucket. ONNX weights load like static files and
    can remain cached for offline sessions within your browser’s storage limits.     Heavy ×4 jobs use your GPU or CPU time; if an input would exceed safe memory, the app can offer to
    shrink it first rather than crash the tab.
  </p>

  <h2>Where people use it</h2>
  <ul class="home-seo-uses">
    {#each homeSeo.useCases as use}
      <li>{use}</li>
    {/each}
  </ul>
  <p>
    Super-resolution reconstructs believable detail—it will not fully reverse severe motion blur—but it
    is a solid finishing step when a catalog shot, scan, or capture is only a little too small for the
    layout you need.
  </p>

  <h2 id="home-seo-faq">Frequently asked questions</h2>
  <div class="home-seo-faq">
    {#each homeSeo.faq as item}
      <div class="home-seo-faq-item">
        <h3>{item.q}</h3>
        <p>{item.a}</p>
      </div>
    {/each}
  </div>

  <p class="home-seo-hub">
    More free browser utilities live on <a href={SITE.hubUrl}>web-free.site</a>. For a longer editorial
    guide, see the hub’s
    <a href={homeSeo.guideUrl}>Free Image Upscaler tutorial</a>.
  </p>
</section>

<style>
  .home-seo {
    max-width: 720px;
    margin: 0 auto;
    padding: 2rem 1rem 3rem;
    font-size: 15px;
    line-height: 1.65;
    color: var(--color-text);
    text-align: left;
    border-top: 1px solid var(--color-line);
  }
  .home-seo h2 {
    font-size: 1.15rem;
    font-weight: 600;
    margin: 1.75rem 0 0.75rem;
    color: var(--color-text);
  }
  .home-seo h2:first-child {
    margin-top: 0;
  }
  .home-seo h3 {
    font-size: 1rem;
    font-weight: 600;
    margin: 0 0 0.35rem;
    color: var(--color-text);
  }
  .home-seo p {
    margin: 0 0 1rem;
    color: var(--color-muted);
  }
  .home-seo ol,
  .home-seo ul {
    margin: 0 0 1rem;
    padding-left: 1.35rem;
    color: var(--color-muted);
  }
  .home-seo li {
    margin-bottom: 0.5rem;
  }
  .home-seo a {
    color: var(--color-accent);
  }
  .home-seo-faq-item {
    margin-bottom: 1.25rem;
  }
  .home-seo-faq-item p {
    margin: 0;
  }
  .home-seo-hub {
    margin-top: 1.5rem;
    font-size: 14px;
  }
</style>