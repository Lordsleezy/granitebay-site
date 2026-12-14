import { site } from "../data/site.js";
import { blogPosts } from "../data/blog.js";
import { escapeHtml, renderLayout, faqSchema, buildCrumbs, renderBreadcrumbs, breadcrumbSchema } from "./layout.js";

function articleSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name, url: site.domain },
    mainEntityOfPage: `${site.domain}${post.path}`,
    about: { "@type": "Place", name: `${site.address.locality}, CA` },
  };
}

export function renderBlogIndex() {
  const city = site.address.locality;
  const cards = blogPosts
    .map(
      (p) => `<article class="blog-card reveal">
      <span class="blog-date">${escapeHtml(p.date)}</span>
      <h3><a href="${p.path}">${escapeHtml(p.title)}</a></h3>
      <p>${escapeHtml(p.excerpt)}</p>
      <a class="btn-ghost" href="${p.path}">Read post</a>
    </article>`
    )
    .join("");
  const body = `
<section class="blog-index-hero">
  <p class="eyebrow">${escapeHtml(city)} Fence Blog</p>
  <h1>${escapeHtml(city)} fencing tips &amp; guides</h1>
  <p class="sub">Practical posts from Twin Rivers Fence — costs, HOA approvals, repairs, and material choices for ${escapeHtml(city)} homeowners.</p>
</section>
<section class="dark-section">
  <div class="blog-grid js-reveal">${cards}</div>
</section>
<section class="dark-section alt" style="text-align:center;padding:3rem 6vw">
  <h2>Need a quote instead of a guide?</h2>
  <p class="sub">Call <a href="tel:${site.phoneTel}">${site.phoneDisplay}</a> or <a href="/#contact">request a free estimate</a>.</p>
</section>`;
  return renderLayout({
    title: `${city} Fence Blog | Tips, Costs & HOA Guides`,
    description: `Fence guides for ${city}, CA from licensed Twin Rivers Fence (CSLB #${site.license}). Costs, HOA approvals, wood vs vinyl, and repairs.`,
    path: "/blog/",
    body,
  });
}

export function renderBlogPost(post) {
  const city = site.address.locality;
  const crumbs = buildCrumbs({ path: post.path, h1: post.title });
  const sections = post.sections
    .map(
      (s) => `<h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}`
    )
    .join("");
  const related = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3)
    .map((p) => `<a href="${p.path}">${escapeHtml(p.title)}</a>`)
    .join("");
  const body = `
<section class="page-hero">
  ${renderBreadcrumbs(crumbs)}
  <p class="eyebrow">${escapeHtml(post.date)} · ${escapeHtml(city)} Fence Blog</p>
  <h1>${escapeHtml(post.title)}</h1>
  <p class="sub">${escapeHtml(post.excerpt)}</p>
  <div class="hero-cta-row">
    <a href="tel:${site.phoneTel}" class="btn-gold">Call ${site.phoneDisplay}</a>
    <a href="/#contact" class="btn-ghost">Get a Free Estimate</a>
  </div>
</section>
<article class="blog-prose">
  ${sections}
  <h2>Work with a licensed ${escapeHtml(city)} fence company</h2>
  <p>Twin Rivers Fence is CSLB #${site.license}. Read our <a href="${site.googleReviewsUrl}" target="_blank" rel="noopener noreferrer">Google Business Profile reviews</a>, then call <a href="tel:${site.phoneTel}">${site.phoneDisplay}</a> for a free ${escapeHtml(city)} estimate.</p>
  <p>More guides: <a href="/blog/">Fence blog</a> · <a href="/resources/">Resource center</a> · <a href="/services/">Services</a></p>
</article>
<section class="dark-section related-section">
  <h2 class="section-heading">Keep reading</h2>
  <div class="internal-links">${related}</div>
</section>`;
  return renderLayout({
    title: `${post.title} | Twin Rivers Fence`,
    description: post.description,
    path: post.path,
    body,
    schemas: [breadcrumbSchema(crumbs), articleSchema(post)],
    ogType: "article",
  });
}
