/** City blog posts — SEO content for Twin Rivers Fence */
export const blogPosts = [
  {
    slug: "granite-bay-fence-cost-guide-2026",
    path: "/blog/granite-bay-fence-cost-guide-2026/",
    title: "Granite Bay Fence Cost Guide 2026: What Homeowners Actually Pay",
    description: "Real-world Granite Bay fence pricing ranges for wood, vinyl, privacy, and gates from licensed Twin Rivers Fence (CSLB #1089233).",
    date: "2026-12-01",
    tags: ["cost", "wood", "vinyl"],
    excerpt: "Ballpark numbers for Granite Bay yards \u2014 and what pushes a quote up or down before you call.",
    sections: [
    { heading: "What drives fence price in Granite Bay", paragraphs: ["Line length, material, gates, and access matter more than a per-foot internet average. In Granite Bay, estate privacy fencing often changes the material and labor mix."] },
    { heading: "Wood vs vinyl ballparks", paragraphs: ["Wood still wins on curb appeal for many Granite Bay HOAs; vinyl wins when maintenance time is the enemy. Ask for both options on the same layout so you can compare apples to apples."] },
    { heading: "How to get a useful estimate", paragraphs: ["Send a rough gate count, photos of the line, and your HOA rules if you have them. Twin Rivers Fence (CSLB #1089233) will confirm on-site before any deposit."] }
    ],
  },
  {
    slug: "granite-bay-hoa-fence-approval-checklist",
    path: "/blog/granite-bay-hoa-fence-approval-checklist/",
    title: "Granite Bay HOA Fence Approval Checklist",
    description: "Step-by-step HOA submittal tips for Granite Bay fencing \u2014 heights, colors, neighbor notices, and what Twin Rivers Fence includes.",
    date: "2026-11-18",
    tags: ["hoa", "permits"],
    excerpt: "Avoid a rejected architectural packet. Here\u2019s the Granite Bay checklist we use before posts go in the ground.",
    sections: [
    { heading: "City permit vs HOA approval", paragraphs: ["They are not the same desk. Granite Bay may not need a building permit for a typical 6-foot rear fence, but your association still reviews look and height. ranch rail on larger lots is a common gotcha."] },
    { heading: "What to include in the packet", paragraphs: ["Plot sketch, material cut sheet, color, height, and gate swing. Photos of neighboring fences help reviewers say yes faster."] },
    { heading: "How we help", paragraphs: ["Twin Rivers Fence prepares HOA-ready submittals for Granite Bay homeowners and can revise if the committee asks for a different cap or stain."] }
    ],
  },
  {
    slug: "granite-bay-wood-vs-vinyl-fence",
    path: "/blog/granite-bay-wood-vs-vinyl-fence/",
    title: "Wood vs Vinyl Fences in Granite Bay: Which Lasts Longer Here?",
    description: "Compare wood and vinyl fencing for Granite Bay heat, clay soil, and HOA rules with guidance from Twin Rivers Fence.",
    date: "2026-10-22",
    tags: ["wood", "vinyl"],
    excerpt: "Northern California summers are hard on fences. Here\u2019s how wood and vinyl behave in Granite Bay yards.",
    sections: [
    { heading: "Heat, sun, and expansion", paragraphs: ["Dark vinyl and tight board spacing need room to move. Granite Bay summers cook west-facing lines \u2014 we leave expansion gaps on purpose."] },
    { heading: "Soil and posts", paragraphs: ["Placer county permits is why post depth and concrete mix matter as much as the pretty face boards."] },
    { heading: "Pick for the yard you have", paragraphs: ["Privacy, pets, pool code, and HOA color rules should decide the material \u2014 not a national average. Call Twin Rivers Fence for a Granite Bay walkthrough."] }
    ],
  },
  {
    slug: "granite-bay-fence-repair-vs-replace",
    path: "/blog/granite-bay-fence-repair-vs-replace/",
    title: "Repair or Replace? A Granite Bay Fence Decision Guide",
    description: "When to repair leaning posts vs replace a full fence run in Granite Bay. Licensed Twin Rivers Fence advice.",
    date: "2026-09-30",
    tags: ["repair", "replacement"],
    excerpt: "Not every leaning panel needs a full tear-out. Use this Granite Bay decision guide before you spend.",
    sections: [
    { heading: "Repair when\u2026", paragraphs: ["A few posts moved, rails are sound, and neighboring panels are still true. Targeted post resets save money and keep HOA colors matched."] },
    { heading: "Replace when\u2026", paragraphs: ["Rot is through the rails, the line waves for more than a section or two, or you\u2019re changing height/material for a remodel. estate privacy fencing jobs often pair replacement with a gate upgrade."] },
    { heading: "Get a straight answer", paragraphs: ["Twin Rivers Fence will tell you if a repair is throwing good money after bad. Free estimates in Granite Bay: (916) 906-2254."] }
    ],
  },
];

export function getBlogPost(slug) {
  return blogPosts.find((p) => p.slug === slug) || null;
}

