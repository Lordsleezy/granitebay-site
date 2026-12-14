import { site } from "../data/site.js";
import { escapeHtml, faqSchema, renderLayout, riverContactSection, gbpSection } from "./layout.js";

const homeFaqs = [
  {
    question: "Does Granite Bay have its own building department for fences?",
    answer:
      "No. Granite Bay is an unincorporated community in Placer County, so the county is the permit desk. An HOA in Los Lagos, Treelake, or a similar village is an additional approval, not a substitute for the county.",
  },
  {
    question: "How are Granite Bay fence lines different from Roseville?",
    answer:
      "Perimeters are longer, grades are rougher, and native oaks often sit on the property line. A Roseville tract detail underprices that work. We measure the acreage before we quote it.",
  },
  {
    question: "Are you a fence company in Granite Bay?",
    answer:
      "Granite Bay fencing by Twin Rivers Fence is this site. One licensed company, CSLB #1089233, phone (916) 906-2254. Granite Bay permits go through Placer County. Call for estate lots, ranch lines, pool fencing, and gates.",
  },
  {
    question: "Do you install and repair fences in Granite Bay?",
    answer:
      "Yes. Twin Rivers Fence serves Granite Bay with fence installation, repair, custom gates, wood, vinyl, chain link, ornamental iron, pool fencing, and commercial projects across Placer County.",
  },
  {
    question: "What neighborhoods in Granite Bay do you work in?",
    answer:
      "We work throughout Granite Bay including Hidden Lakes, Los Lagos, Treelake Village, Douglas Boulevard corridors, Auburn Folsom Road estates, Eureka Road properties, and the Granite Bay High School area. We also fence Loomis acreage lots from the same licensed crew.",
  },
  {
    question: "Are you licensed and insured in Placer County?",
    answer: `Yes. Twin Rivers Fence is a California licensed contractor (#${site.license}) and carries insurance for residential and commercial fence work in Granite Bay and surrounding communities.`,
  },
  {
    question: "Is Granite Bay Fence Company part of Twin Rivers Fence?",
    answer:
      "Yes. granitebayfencing.com is Twin Rivers Fence's dedicated Granite Bay site — same licensed crew, same phone, focused on estate lots, ranch lines, ornamental iron, pool fencing, and custom driveway gates in Granite Bay.",
  },
];

export function renderHomePage() {
  const body = `
  <section id="hero">
    <canvas id="hero-canvas" aria-hidden="true"></canvas>
    <div class="hero-inner">
      <p class="eyebrow">Granite Bay, California · Licensed #${site.license}</p>
      <h1>Granite Bay <em>Fence Company</em></h1>
      <p class="sub">Estate, ranch & pool fencing with custom gates. Placer County permits handled. Free estimates.</p>
      <div class="hero-cta-row">
        <a href="tel:${site.phoneTel}" class="btn-gold">Call ${site.phoneDisplay}</a>
        <a href="#contact" class="btn-ghost">Get a Free Estimate</a>
      </div>
      <div class="google-trust-bar" aria-label="Twin Rivers Fence Google review summary">
        <a class="google-review-link" href="${site.googleReviewsUrl}" target="_blank" rel="noopener noreferrer">Google reviews</a>
        <span>Licensed &amp; Insured — #${site.license}</span>
      </div>
    </div>
    <div class="scroll-cue" aria-hidden="true"><span>Scroll</span><div class="scroll-line"></div></div>
  </section>

  <section class="fence-flair" aria-label="Fence services in motion">
    <div class="fence-flair-track">
      <div class="fence-flair-item">Wood privacy<span>Backyard lines that look finished</span></div>
      <div class="fence-flair-item">Vinyl installs<span>Low-maintenance curb appeal</span></div>
      <div class="fence-flair-item">Custom gates<span>Side-yard &amp; driveway access</span></div>
      <div class="fence-flair-item">HOA packets<span>Submittals that get approved</span></div>
      <div class="fence-flair-item">Fence repair<span>Leaning posts reset right</span></div>
      <div class="fence-flair-item">Pool fencing<span>Code-minded barriers</span></div>
      <div class="fence-flair-item">Wood privacy<span>Backyard lines that look finished</span></div>
      <div class="fence-flair-item">Vinyl installs<span>Low-maintenance curb appeal</span></div>
      <div class="fence-flair-item">Custom gates<span>Side-yard &amp; driveway access</span></div>
      <div class="fence-flair-item">HOA packets<span>Submittals that get approved</span></div>
      <div class="fence-flair-item">Fence repair<span>Leaning posts reset right</span></div>
      <div class="fence-flair-item">Pool fencing<span>Code-minded barriers</span></div>
    </div>
  </section>

  <section class="photo-section" id="cedar">
    <img class="photo-bg" src="https://images.unsplash.com/photo-1604015641586-6fa03629f976?auto=format&fit=crop&w=1280&q=65" alt="Stock photo of a wood privacy fence along a residential property line" width="1920" height="1080" loading="eager" decoding="async" fetchpriority="high">
    <div class="photo-content left"><span class="section-tag">Wood Fence Granite Bay</span><h2>Crafted for estate lots.<br>Built to last.</h2><p>Wood fencing in Granite Bay planned for sloped lots, shared property lines, and HOA-approved styles — from redwood privacy screens near Folsom Lake to cedar lines along Auburn Folsom Road.</p></div>
  </section>

  <section class="dark-section who">
    <div class="who-grid">
      <div class="who-copy"><h2>A fence contractor that understands Granite Bay properties.</h2><p>Twin Rivers Fence is a licensed contractor (#${site.license}) serving Granite Bay, California with fence installation, repair, custom gates, and commercial fencing — backed by real experience with Placer County HOAs, large-lot layouts, and hillside retaining-wall integrations.</p><p>Recent local scopes commonly involve Hidden Lakes and Los Lagos HOA standards, Treelake Village view considerations, and long perimeter runs near Auburn Folsom Road. We plan for decomposed granite, oak roots, retaining-wall transitions, Folsom Lake wind exposure, and mixed-material boundaries before recommending a system.</p><p class="license">Licensed Contractor #${site.license} — Granite Bay, California</p></div>
      <div class="stats" aria-label="Twin Rivers Fence trust signals"><div class="stat-card"><div class="stat-number">✓</div><div class="stat-label">Licensed &amp; insured</div></div><div class="stat-card"><div class="stat-number">✓</div><div class="stat-label">HOA-approval experience</div></div><div class="stat-card"><div class="stat-number">G</div><div class="stat-label"><a href="${site.googleReviewsUrl}" target="_blank" rel="noopener noreferrer">Google Business Profile</a></div></div></div>
    </div>
  </section>

  <section class="dark-section alt legacy-section">
    <div class="legacy-copy">
      <span class="section-tag">Local &amp; Straightforward</span>
      <h2>Straight Answers. Real Craftsmanship.</h2>
      <p class="sub-text">Twin Rivers Fence helps Granite Bay homeowners, HOA boards, and property managers protect and improve their properties — without inflated numbers or invented reviews.</p>
      <p>Our reputation is built through honest work, quality craftsmanship, and customers recommending us to friends, family, and neighbors across Placer County.</p>
      <p>Verify us yourself: check our license, read our Google reviews, and ask for references from recent Granite Bay-area projects.</p>
      <div class="legacy-values" aria-label="Twin Rivers Fence values"><span>Do the job right.</span><span>Treat people fairly.</span><span>Stand behind your work.</span></div>
    </div>
    <div class="legacy-stats"><div class="legacy-stat"><strong>Licensed #${site.license}</strong></div><div class="legacy-stat"><strong>Fully Insured</strong></div><div class="legacy-stat"><strong>Residential &amp; Commercial</strong></div><div class="legacy-stat"><strong>HOA-Fluent Crew</strong></div></div>
  </section>

  <section class="dark-section services">
  <h2 class="section-heading">Fence services in Granite Bay</h2>
  <div class="services-grid">
    <article class="service-card"><h3><a href="/services/fence-installation/">Fence Installation Granite Bay</a></h3><p>New fence lines planned for hillside lots, HOA specs, and how your estate is actually used.</p></article>
    <article class="service-card"><h3><a href="/fence-repair/">Fence Repair Granite Bay</a></h3><p>Leaning posts on sloped terrain, storm damage, broken panels, and driveway gates that stopped closing right.</p></article>
    <article class="service-card"><h3><a href="/custom-gates/">Gate Installation Granite Bay</a></h3><p>Driveway entries, motorized iron gates, and side-yard access built for daily use on larger properties.</p></article>
    <article class="service-card"><h3><a href="/gates/automatic-gates/">Motorized Gates</a></h3><p>Automatic swing and slide operators, keypads, remotes, and opener repair.</p></article>
    <article class="service-card"><h3><a href="/gates/gate-repair/">Gate Repair</a></h3><p>Sagging driveway leaves, broken latches, and motorized opener service.</p></article>
    <article class="service-card"><h3><a href="/fence-types/hoa-fence/">HOA Fencing</a></h3><p>Spec sheets and submittal support for Hidden Lakes, Los Lagos, and Treelake Village communities.</p></article>
    <article class="service-card"><h3><a href="/fence-types/pool-fence/">Pool Fencing</a></h3><p>Code-compliant barriers with self-latching gates for backyard pools near Folsom Lake.</p></article>
    <article class="service-card"><h3><a href="/vinyl-fencing/">Vinyl Fence Granite Bay</a></h3><p>Low-maintenance privacy and HOA-friendly lines for side yards and pool decks.</p></article>
  </div>
  </section>

  <section class="photo-section overlay-right" id="vinyl">
    <img class="photo-bg" src="https://images.unsplash.com/photo-1593285247650-cd7bb44adcfd?auto=format&fit=crop&w=1280&q=65" alt="Stock photo of a vinyl privacy fence in a residential yard" width="1920" height="1080" loading="lazy" decoding="async">
    <div class="photo-content right"><span class="section-tag">Vinyl Fence Granite Bay</span><h2>Low upkeep.<br>HOA-approved.</h2><p>Vinyl fencing for clean privacy, pool areas, and street-facing yards that need a polished look without a recurring stain cycle.</p></div>
  </section>

  <section class="dark-section alt hub-preview">
    <h2 class="section-heading">Explore the Granite Bay fence resource</h2>
    <div class="hub-grid">
      <article class="hub-card"><h3><a href="/fence-types/">Fence Types</a></h3><p>Wood, vinyl, privacy, pool, HOA, ornamental iron, and ranch fencing — with Granite Bay-specific guidance.</p></article>
      <article class="hub-card"><h3><a href="/blog/">Fence Blog</a></h3><p>Local cost, HOA, and repair guides written for Granite Bay searchers.</p></article>
      <article class="hub-card"><h3><a href="/resources/">Resource Center</a></h3><p>Cost guides, HOA rules, Placer County permits, and maintenance advice written for Granite Bay homeowners.</p></article>
            <article class="hub-card"><h3><a href="/service-areas/">Service Areas</a></h3><p>Granite Bay plus Folsom, Roseville, Loomis, Rocklin, Lincoln, and El Dorado Hills.</p></article>
    </div>
  </section>

  <section class="dark-section commercial-section">
  <div class="commercial-intro">
    <span class="section-tag">Commercial</span>
    <h2>Commercial Fencing Granite Bay</h2>
    <p class="sub-text">Trusted by property owners, contractors, HOAs, and businesses throughout Granite Bay and Placer County.</p>
    <p>Whether you are securing a construction site along Douglas Boulevard, upgrading a retail center, or improving access control on a commercial parcel, our licensed crew handles commercial fence projects throughout Granite Bay and surrounding areas.</p>
  </div>
  <div class="commercial-cta"><a href="/commercial-fencing/" class="btn-gold">Commercial Fencing Details</a></div>
  </section>

  <section class="photo-section" id="chain-link">
    <img class="photo-bg" src="https://images.unsplash.com/photo-1586574208875-cd77c2bfb851?auto=format&fit=crop&w=1280&q=65" alt="Stock photo of a chain-link fence along a property boundary" width="1920" height="1080" loading="lazy" decoding="async">
    <div class="photo-content left"><span class="section-tag">Chain Link Fence Granite Bay</span><h2>Built to work.<br>Not just look good.</h2><p>Chain link for practical security, dog runs, commercial yards, horse paddocks, and long property lines across Granite Bay.</p></div>
  </section>

  <section class="dark-section alt areas"><h2>Granite Bay neighborhoods we serve</h2><p class="sub-text">Local expertise — not generic city swaps</p><div class="tag-cloud" aria-label="Granite Bay neighborhoods">
    <a class="city-tag" href="/">Granite Bay</a>
    <a class="city-tag" href="/">Hidden Lakes</a>
    <a class="city-tag" href="/">Los Lagos</a>
    <a class="city-tag" href="/">Treelake Village</a>
    <a class="city-tag" href="https://folsomfencing.com/">Folsom</a>
    <a class="city-tag" href="https://rosevillefencingca.com/">Roseville</a>
    <a class="city-tag" href="/service-areas/loomis/">Loomis</a>
    <a class="city-tag" href="https://rocklinfencing.com/">Rocklin</a>
    <a class="city-tag" href="/service-areas/lincoln/">Lincoln</a>
    <a class="city-tag" href="/service-areas/el-dorado-hills/">El Dorado Hills</a>
  </div></section>

  <section class="dark-section expanded-areas"><span class="section-tag">Fence Services</span><h2>Fence contractor Granite Bay</h2><div class="expanded-area-grid" aria-label="Granite Bay fence services">
    <a class="expanded-area-tag" href="/">Granite Bay Fence Company</a>
    <a class="expanded-area-tag" href="/services/fence-installation/">Fence Installation Granite Bay</a>
    <a class="expanded-area-tag" href="/commercial-fencing/">Commercial Fencing Granite Bay</a>
    <a class="expanded-area-tag" href="/fence-repair/">Fence Repair Granite Bay</a>
    <a class="expanded-area-tag" href="/custom-gates/">Gate Installation Granite Bay</a>
    <a class="expanded-area-tag" href="/gates/automatic-gates/">Motorized Gates Granite Bay</a>
    <a class="expanded-area-tag" href="/gates/gate-repair/">Gate Repair Granite Bay</a>
    <a class="expanded-area-tag" href="/wood-fencing/">Wood Fence Granite Bay</a>
    <a class="expanded-area-tag" href="/vinyl-fencing/">Vinyl Fence Granite Bay</a>
    <a class="expanded-area-tag" href="/chain-link-fencing/">Chain Link Fence Granite Bay</a>
    <a class="expanded-area-tag" href="/fence-types/ornamental-iron-fence/">Ornamental Iron Fence Granite Bay</a>
    <a class="expanded-area-tag" href="/fence-types/privacy-fence/">Privacy Fence Granite Bay</a>
    <a class="expanded-area-tag" href="/fence-types/ranch-fence/">Ranch Fence Granite Bay</a>
    <a class="expanded-area-tag" href="/fence-types/pool-fence/">Pool Fencing Granite Bay</a>
    <a class="expanded-area-tag" href="/gates/driveway-gates/">Gate Installation Granite Bay</a>
    <a class="expanded-area-tag" href="/services/residential-fencing/">Residential Fencing Granite Bay</a>
    <a class="expanded-area-tag" href="/resources/fence-cost-guide/">Fence Cost Guide</a>
    <a class="expanded-area-tag" href="/faq/">FAQ Center</a>
  </div></section>

  <section class="dark-section alt local-seo">
    <span class="section-tag">Local Expertise</span>
    <h2>Fencing built for Granite Bay conditions</h2>
    <div class="prose" style="max-width:48rem;margin:0 auto">
      <p>Granite Bay sits between Folsom Lake and the Sierra foothills — a community defined by larger residential estates, hillside lots, and some of the strictest HOA standards in Placer County. Properties along Douglas Boulevard, Auburn Folsom Road, and Eureka Road often combine long perimeter runs with slope transitions, retaining-wall integrations, and view-preservation rules that favor ornamental iron over solid wood on lake-facing lots.</p>
      <p>We plan every project around the specifics of your address: whether you are in Hidden Lakes with its golf-course adjacency, Los Lagos with estate-scale driveway entries, Treelake Village near Granite Bay High School, or a horse property on the outskirts where ranch fence and residential privacy fencing meet on the same parcel.</p>
      <p>Placer County permitting, fire-hardening spacing near wildland interfaces, wildlife-resistant designs, and storm-durable post footings on sloped terrain are all part of a typical Granite Bay fence conversation — not afterthoughts.</p>
      <p>Granite Bay fencing by Twin Rivers Fence is this site for that market. We still work neighboring cities, but this homepage is written for Granite Bay lots: longer perimeters, ornamental entries, HOA view corridors, and ranch-to-residential transitions — not a city-name swap of a tract-home page.</p>
    </div>
  </section>

  <section class="photo-section short overlay-soft"><img class="photo-bg" src="https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=1280&q=65" alt="Stock photo of a suburban neighborhood street" width="1920" height="1080" loading="lazy" decoding="async"><h2 class="panorama-title">Granite Bay fence work you can count on.</h2></section>

  ${gbpSection({ heading: "Twin Rivers Fence on Google Maps" })}

  <section class="dark-section alt google-reviews-section" data-google-reviews-section>
    <div class="google-review-intro">
      <span class="section-tag">Google Reviews</span>
      <h2>Twin Rivers Fence reviews on Google</h2>
      <p class="sub-text">Company-wide reviews for Twin Rivers Fence. They are not tagged to this city, so we link to Google instead of copying them here.</p>
      <p class="google-review-status" data-google-reviews-status>Loading verified Google profile...</p>
    </div>
    <div class="google-review-cards" data-google-review-cards>
      <article class="google-review-card"><p>Loading verified Google profile...</p></article>
    </div>
    <div class="google-review-actions">
      <a class="btn-gold google-review-link" href="${site.googleReviewsUrl}" target="_blank" rel="noopener noreferrer">Read Reviews On Google</a>
    </div>
  </section>

    <section class="dark-section" id="common-jobs">
    <h2 class="section-heading">Common fence jobs</h2>
    <p>Most quotes start with one of these: <a href="/fence-repair/">fence repair</a>, <a href="/fence-types/privacy-fence/">privacy fence</a>, <a href="/fence-types/pool-fence/">pool fence</a>, <a href="/custom-gates/">driveway gates</a>, or the <a href="/resources/fence-permit-guide/">permit guide</a>.</p>
  </section>

  <section class="dark-section alt" id="local-notes">
    <h2 class="section-heading">Fencing notes for Granite Bay</h2>
    <p>Granite Bay fencing by Twin Rivers Fence is a location page for one contractor, CSLB #1089233, (916) 906-2254. Granite Bay is not an incorporated city. Fence permits go through Placer County.</p>
    <p>Lots along Douglas Boulevard, Barton Road, and Auburn Folsom Road are longer than Roseville tract yards, with oaks, slope, and sometimes a horse edge. Los Lagos, Treelake, and Glenbrook add association rules on top of the county permit. We lay out posts around protected oaks instead of drawing a straight line through them. Loomis acreage is the neighboring job we can schedule with the same crew.</p>
  </section>

  <section class="dark-section alt faq-section" id="faq">
    <h2 class="section-heading">Frequently asked questions</h2>
    <div class="faq-list">
      ${homeFaqs
        .map(
          (f) => `<details class="faq-item"><summary>${escapeHtml(f.question)}</summary><p>${escapeHtml(f.answer)}</p></details>`
        )
        .join("")}
    </div>
    <p class="seo-service-copy" style="margin-top:2rem;text-align:center"><a href="/faq/">Visit the full FAQ Center</a></p>
  </section>

  
  <section class="dark-section" id="blog-preview">
    <h2 class="section-heading">Granite Bay Fence Blog</h2>
    <p class="sub-text" style="text-align:center;max-width:640px;margin:0 auto 1.5rem">Fresh guides that help Granite Bay homeowners decide — costs, HOA approvals, wood vs vinyl, and repair vs replace.</p>
    <div class="blog-grid">
      <article class="blog-card"><span class="blog-date">Guides</span><h3><a href="/blog/">Read the Granite Bay fence blog</a></h3><p>SEO-friendly posts written for local search — not generic filler.</p><a class="btn-ghost" href="/blog/">Browse posts</a></article>
      <article class="blog-card"><span class="blog-date">Resources</span><h3><a href="/resources/">Resource center</a></h3><p>Cost, permit, and material guides tied to Granite Bay neighborhoods.</p><a class="btn-ghost" href="/resources/">Open resources</a></article>
      <article class="blog-card"><span class="blog-date">Google</span><h3><a href="${site.googleReviewsUrl}" target="_blank" rel="noopener noreferrer">Google Business Profile</a></h3><p>Reviews, photos, hours — verify Twin Rivers Fence before you hire.</p><a class="btn-ghost" href="${site.googleReviewsUrl}" target="_blank" rel="noopener noreferrer">Open profile</a></article>
    </div>
  </section>

  ${riverContactSection({
    heading: "Get a free estimate",
    note: "Tell us about your Granite Bay fence project — we will give you a straight answer and a real quote.",
  })}`;

  return renderLayout({
    title: "Granite Bay Fence Company | Free Estimates · Licensed #1089233",
    description:
      "Granite Bay's licensed fence company (CSLB #1089233). Free estimates for estate, ranch, pool fences & gates. Call (916) 906-2254 today.",
    path: "/",
    body,
    schemas: [faqSchema(homeFaqs)],
    includeHeroCanvas: true,
  });
}
