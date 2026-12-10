BANELLA --- Design Guidelines
Product: BANELLA customer website + owner web app
Brand descriptor: Sourdough bread and more
Reference direction: Calm, natural, artisanal, elegant, minimal
Brand establishment: 2026
1. Brand essence
BANELLA should feel like a small-batch bakery with a thoughtful, premium
point of view: warm, grounded, handmade, and quietly confident.

The supplied identity uses muted sage greens, soft ivory lettering, fine
botanical line art, circular framing, and refined high-contrast serif
typography. The menu reference adds a subtle striped background and
delicate dividers.
Design principles
1. Artisanal, not rustic-heavy. Use natural colors and botanical
   details, but keep layouts clean and contemporary.
2. Elegant, not formal. Pair expressive serif display typography
   with a friendly, highly readable sans-serif for everyday
   information.
3. Food comes first. Product photography should be appetizing,
   natural, and honest. Decorative elements must never compete with
   bread photography or menu details.
4. Calm, not cluttered. Give content room to breathe. Prefer clear
   hierarchy and restrained decoration.
5. Practical when it matters. The owner app should retain the same
   brand character while prioritizing clarity, speed, and efficient
   workflows.
2. Color palette
The colors below are sampled or visually approximated from the supplied
logo and menu references. Treat the primary sage as the anchor color;
use the lighter greens as supporting surfaces.
  Token                   Hex                     Role
  sage-700              #697A58               Main brand green;
primary brand
backgrounds

  sage-600              #829276               Secondary green;
buttons and emphasized
UI

  sage-500              #99AA8A               Menu stripes, soft
accents

  sage-300              #C0CBB4               Borders, muted
decorative details

  sage-100              #E9EDE4               Soft tinted surfaces

  ivory                 #F7F6EF               Main light background
and text on dark sage

  paper                 #FCFBF7               Clean content surfaces

  ink                   #30352D               Main text on light
backgrounds

  muted-ink             #6D7467               Secondary text

  line                  #D9DED2               Dividers and subtle
borders
warm-accent           #B58B62               Very limited warm
accent for seasonal or
editorial moments
Color usage
- Use sage-700 for the brand hero, footer, selected navigation, and
  occasional large feature panels.
- Use paper or ivory for most reading surfaces so product names,
  prices, forms, and order details remain easy to scan.
- Use sage-100 and sage-500 for secondary panels, category
  backgrounds, and the menu's subtle striped treatment.
- Use ink for body text on light surfaces. Use ivory for text on
  dark sage.
- Reserve warm-accent for small highlights only. It should not
  become a second primary brand color.
- Avoid using pale sage text on white. Keep text contrast strong and
  use pale greens mainly for backgrounds, borders, and decoration.
- Do not place long paragraphs over striped backgrounds or botanical
  illustrations.
Suggested CSS variables
:root {
  --color-sage-700: #697A58;
  --color-sage-600: #829276;
  --color-sage-500: #99AA8A;
  --color-sage-300: #C0CBB4;
  --color-sage-100: #E9EDE4;
  --color-ivory: #F7F6EF;
  --color-paper: #FCFBF7;
  --color-ink: #30352D;
  --color-muted-ink: #6D7467;
  --color-line: #D9DED2;
  --color-warm-accent: #B58B62;

  --color-background: var(--color-paper);
  --color-surface: #FFFFFF;
  --color-primary: var(--color-sage-700);
  --color-primary-hover: #59694A;
  --color-text: var(--color-ink);
  --color-text-muted: var(--color-muted-ink);
  --color-border: var(--color-line);
}
3. Typography
The logo's wordmark is a refined, high-contrast serif with generous
letter spacing. The supporting line is a widely tracked sans-serif.
Recreate that contrast throughout the product.
Recommended font pairing
- Display / headings: Cormorant Garamond --- elegant, editorial,
  close to the logo's delicate serif character.
- Body / interface: DM Sans --- clear, approachable, and
  readable at small sizes.
- Fallbacks: Georgia, serif for display; Arial, sans-serif for
  interface text.
:root {
  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-body: "DM Sans", Arial, sans-serif;
}
Load the fonts from a trusted font provider or bundle them with the
project where licensing and performance requirements allow.
Type scale
  Style                      Suggested size   Weight Usage
  Display          clamp(3rem, 7vw, 6rem)      400 Homepage brand statement
H1             clamp(2.5rem, 5vw, 4rem)      400 Page hero
H2                              2.25rem      400 Major sections
H3                               1.5rem      500 Product and card titles
Body large                     1.125rem      400 Introductory copy
Body                               1rem      400 Paragraphs and descriptions
UI label                       0.875rem      600 Forms, metadata, buttons
Eyebrow                      0.7–0.8rem      600 Small uppercase labels
Typography rules
- Use the display serif for brand moments, page titles, product names,
  and editorial headings.
- Use the sans-serif for navigation, body copy, forms, prices,
  buttons, tables, and dashboard data.
- Use uppercase with generous tracking for short eyebrow labels such
  as SOURDOUGH BREAD AND MORE.
- Avoid long all-caps sentences.
- Keep body copy comfortably readable; do not imitate the logo's thin
  lettering for small interface text.
- Use tabular numerals for prices, order totals, quantities, and
  dashboard metrics where supported.
4. Logo and brand assets
- Use the supplied circular BANELLA logo as the primary brand mark.
- Preserve its proportions, clear space, line work, and original color
  treatment.
- Do not stretch, rotate, recolor arbitrarily, add effects, or
  recreate the wordmark with a different font.
- On light backgrounds, use an approved dark-sage logo treatment. On
  dark-sage backgrounds, use the ivory version.
- Keep the logo large enough to read, especially the small
  SOURDOUGH BREAD AND MORE line.
- The botanical sprig may be used independently as a small decorative
  accent, but never as a substitute for the logo.
- Use the logo sparingly in the customer website: header, footer, and
  selected brand moments. In the owner app, use a compact mark in the
  navigation/sidebar.
5. Graphic language and layout
Shapes and borders
- Prefer circles, soft rounded rectangles, and fine rules.
- Use thin borders rather than heavy outlines.
- Suggested corner radii: 4px for compact controls, 8px for cards,
  and 14px for larger panels. Keep the overall look restrained.
- Circular framing can be used for brand-led sections, category seals,
  or small badges, not every component.
Botanical details
- Use delicate line-art leaves or wheat/sourdough-inspired
  illustrations as low-contrast decoration.
- Keep botanical details at the edges or corners of a composition.
- Do not place decorative line art behind important text, controls, or
  product images.
Stripes and patterns
- The menu reference uses alternating sage vertical bands. This can
  appear in a hero or special menu section.
- Use very subtle contrast between stripe colors. Avoid applying
  stripes to every page or dense data views.
- Keep content areas on a solid ivory or paper surface for
  readability.
Spacing system
Use a consistent 4px base spacing scale:

4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 80 / 96px
- Use generous vertical spacing on the customer-facing site.
- Use tighter, consistent spacing in owner workflows, without making
  forms feel crowded.
- Center content within a readable maximum width (approximately
  1200px on wide screens).
- Keep paragraph line length around 60--75 characters.
6. Customer-facing website
The customer experience should feel like browsing a beautiful bakery
menu: visual, welcoming, simple, and trustworthy.
Suggested information architecture
1. Home --- brand introduction, featured breads, short bakery
   story, and a clear menu/order action.
2. Menu --- product categories, descriptions, prices, availability,
   and dietary/allergen information where provided by the business.
3. Product detail --- larger product image, description, price,
   options, and availability.
4. Our story --- the bakery's approach to sourdough and its
   identity.
5. Order / pickup information --- ordering steps, pickup details,
   policies, and contact information.
6. Contact --- location and contact channels supplied by the owner.
Homepage direction
- Start with a calm hero using the sage brand color, the official
  logo, and one strong bakery photograph.
- Use a concise headline and one primary action, such as Explore the
  menu or Order now.
- Follow with a small selection of featured products.
- Add a short brand/story section with generous whitespace and subtle
  botanical art.
- Finish with practical details: ordering, pickup, contact, and social
  links.
Product cards
- Use consistent, high-quality product photography.
- Show product name, short description, price, and availability
  clearly.
- Keep product titles in the display serif and supporting details in
  the body font.
- Make the whole card easy to understand, but keep the action button
  visually distinct.
- Do not invent ingredients, allergens, dietary claims, or
  availability. Display only business-approved information.
Navigation and actions
- Keep navigation short and predictable.
- Use one clear primary button per section.
- Primary buttons: sage background with ivory text.
- Secondary buttons: transparent or paper background with sage
  border/text.
- Provide visible hover, focus, pressed, disabled, and loading states.
- On mobile, make ordering and menu access easy to reach without
  overwhelming the screen.
7. Owner web app
The owner app is an operational tool, not a marketing page. It should
use BANELLA's colors and typography while prioritizing clarity,
efficiency, and confidence.
Suggested modules
- Dashboard: today's orders, upcoming pickups, sales summary, and
  items requiring attention.
- Orders: order list, order details, status, pickup date/time, and
  customer-provided notes.
- Products / menu management: create and edit products,
  descriptions, prices, categories, images, and availability.
- Inventory: ingredient or product stock tracking if the business
  chooses to use it.
- Schedule / pickup management: pickup windows, capacity, and
  closures.
- Store settings: business details, contact information, ordering
  rules, and notification preferences.
Owner-app visual direction
- Use a light paper background for the main workspace.
- Use a compact dark-sage sidebar or top navigation.
- Use white cards with subtle borders; avoid heavy shadows and
  decorative patterns in data-heavy screens.
- Use serif typography for page titles only. Use sans-serif typography
  for tables, labels, inputs, metrics, and actions.
- Keep key actions close to the data they affect.
- Use clear status labels with both text and color; never rely on
  color alone.
- Support search, filtering, sorting, and empty states where relevant.
- Use confirmation for destructive or irreversible actions.
- Make order status and pickup time easy to scan at a glance.
Dashboard hierarchy
1. A short greeting and current date.
2. The most important operational metric or alert.
3. Today's orders and pickup schedule.
4. Quick actions such as adding a product or reviewing new orders.
5. Secondary summaries, such as recent activity.
Avoid turning the dashboard into a decorative marketing page.
Operational information must remain the visual priority.
8. Components and interaction states
Buttons
- Primary: sage-700 background, ivory text.
- Secondary: transparent/paper background, sage border and text.
- Tertiary: text-only, used for low-emphasis actions.
- Use concise action labels: Add product, Save changes,
  View order.
- Provide hover, focus-visible, active, disabled, and loading states.
Forms
- Use persistent labels above fields; do not rely on placeholder text
  as the only label.
- Group related fields and explain validation errors in plain
  language.
- Preserve entered values when validation fails.
- Make required fields clear.
- Use clear save/cancel actions and confirm successful saves.
Tables and lists
- Use compact sans-serif typography and generous row spacing.
- Align prices and quantities consistently.
- Keep column labels clear and allow responsive alternatives on
  smaller screens.
- Provide useful empty states that explain what the owner can do next.
Feedback
- Success: concise confirmation with a subtle sage treatment.
- Warning: clear wording and an amber/warm accent.
- Error: direct explanation and a recovery action.
- Statuses must include text labels or icons in addition to color.
9. Photography and imagery
- Prefer natural light, warm neutral surfaces, close-up bread texture,
  crust, crumb, and simple serving scenes.
- Use real BANELLA products whenever possible.
- Keep image editing natural; avoid oversaturation, artificial
  filters, or excessive props.
- Maintain consistent crop ratios within product grids.
- Use high-resolution images with optimized delivery and appropriate
  alt text.
- Do not use generic stock food imagery when actual product
  photography is available.
10. Responsive behavior
- Design mobile-first for the customer website; many customers will
  browse the menu on a phone.
- Use a single-column product layout on small screens and expand to
  two or more columns as space allows.
- Keep text and buttons comfortably readable and tappable.
- On the owner app, use a collapsible sidebar or compact navigation on
  smaller screens.
- Convert wide tables into stacked cards or horizontally scrollable
  data regions where appropriate.
- Avoid fixed-width layouts and avoid hiding essential order or
  product information on mobile.
11. Accessibility and usability
- Meet WCAG 2.2 AA contrast targets wherever possible: at least
  4.5:1 for normal text and 3:1 for large text and meaningful UI
  graphics.
- Verify contrast for every foreground/background pairing; the palette
  alone does not guarantee accessible combinations.
- Use visible keyboard focus indicators.
- Ensure all actions work with a keyboard and have meaningful
  accessible names.
- Use semantic headings in a logical order.
- Provide alt text for meaningful images and empty alt text for purely
  decorative imagery.
- Do not communicate availability, order status, or errors through
  color alone.
- Respect reduced-motion preferences and keep animation subtle.
12. Motion
- Keep transitions subtle and purposeful: approximately 150–250ms
  for hover and interface state changes.
- Use gentle fades or small positional transitions for page sections.
- Avoid bouncing, exaggerated scaling, parallax-heavy effects, or
  motion that delays essential tasks.
- Respect prefers-reduced-motion.
13. Voice and microcopy
BANELLA's writing should be warm, simple, and confident.
- Prefer clear, human language over marketing jargon.
- Keep product descriptions sensory but factual.
- Use short labels and action-oriented buttons.
- Avoid excessive exclamation marks and overly playful language.
- Keep operational messages especially direct: tell the owner what
  happened and what action is available.
Example tone - Customer: "Slow-fermented sourdough, made with
care." - Menu action: "Explore the menu" - Owner action: "Mark as
ready" - Empty state: "No orders for this date yet."
14. Design tokens and implementation checklist
Before shipping a page or component, check:
- [ ] The interface uses the BANELLA sage-and-ivory palette
  consistently.
- [ ] Display serif and interface sans-serif have distinct roles.
- [ ] The official logo is not distorted or recreated.
- [ ] Whitespace and fine dividers create hierarchy without clutter.
- [ ] Product photography is authentic and consistently presented.
- [ ] Customer pages feel welcoming and editorial.
- [ ] Owner pages prioritize operational clarity over decoration.
- [ ] Mobile layouts preserve essential content and actions.
- [ ] Focus, hover, disabled, loading, success, and error states are
  designed.
- [ ] Text and controls meet accessibility requirements.
- [ ] Product details, prices, allergens, stock, and order information
  come from owner-managed data rather than invented placeholder
  claims.
15. Overall visual target
BANELLA should look like an elegant neighborhood sourdough bakery
translated into a modern digital experience: muted sage, soft ivory,
refined serif headlines, clean sans-serif interface text, delicate
botanical details, beautiful real bread photography, and generous
whitespace.

The customer website expresses the feeling of the brand. The owner app
expresses the reliability of the business. Both should unmistakably
belong to BANELLA.
