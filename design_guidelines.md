# Design Guidelines: Minimalist Portfolio Website

## Design Approach

**Reference-Based Approach**: Debarghya Das's portfolio website serves as the primary design inspiration. This site exemplifies professional minimalism with strong typography hierarchy, generous whitespace, and content-first presentation. The design prioritizes readability and scanability while maintaining visual interest through structured sections and company/university branding.

**Key Design Principles**:
- Content-first minimalism with ample breathing room
- Professional credibility through company/university logos
- Clean, structured information hierarchy
- Single-page layout with smooth section transitions

## Typography System

**Font Selection**:
- Primary: System font stack (San Francisco/Segoe UI/Roboto) for body text
- Headings: Clean sans-serif with strong weight contrast
- Code/Technical: Monospace for technical details

**Type Scale**:
- Hero Name: text-5xl to text-6xl, font-bold
- Section Headings: text-3xl to text-4xl, font-bold with SVG icons
- Subsection/Company Names: text-xl to text-2xl, font-semibold
- Job Titles/Roles: text-lg, font-medium
- Body Text: text-base, leading-relaxed
- Supporting Details: text-sm

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, and 24 consistently throughout.

**Container Structure**:
- Max width: max-w-4xl to max-w-5xl for optimal reading
- Centered layout: mx-auto
- Horizontal padding: px-6 on mobile, px-8 on desktop
- Vertical section spacing: py-16 to py-24 between major sections

**Grid System**:
- Single column layout for content (matches reference site)
- Company/university logo cards: flex layout with logos on left, content on right
- Skills: Multi-column grid on desktop (grid-cols-2 or grid-cols-3), single column on mobile

## Component Library

### Header Section
- Centered profile photo (rounded-full, w-32 h-32 to w-40 h-40)
- Name in large, bold typography below photo
- Contact information (email, phone) in smaller text
- GitHub and LinkedIn links as text or small icons
- Minimal spacing, clean presentation

### Section Headers
- Flexbox layout: section title on left, custom SVG icon on right (or integrated inline)
- SVG icons: 24x24 to 32x32, simple line-based designs matching minimalist aesthetic
- Icons for: Experience (briefcase), Education (graduation cap), Projects (code brackets), Skills (tool/wrench)
- Bottom border or subtle divider below section headers
- Margin-top: mt-16 to mt-24 between sections

### Experience Cards
- Company logo: w-12 h-12 to w-16 h-16, positioned on left
- Flex layout: logo + content area
- Company name: bold, larger text
- Role/title: medium weight
- Date range and location: smaller, muted styling
- Bullet points: pl-6, list-disc, leading-relaxed
- Spacing between cards: mb-8 to mb-12

### Education Cards
- University logo: w-16 h-16 to w-20 h-20
- Similar structure to experience cards
- Degree name and specialization prominently displayed
- Date range below

### Project Cards
- GitHub icon/link in heading area (inline with project name)
- Project name: font-semibold, text-lg to text-xl
- Technology stack in smaller text or badges
- Bullet points for project details
- Spacing: mb-6 to mb-8 between projects

### Skills Section
- Category headers: font-semibold, mb-3
- Skills as inline text with separator (• or |) or as simple tags
- Grid layout: 2-3 columns on desktop
- Clean, scannable presentation

### Footer (Optional)
- Simple text footer with copyright or additional links
- Minimal padding: py-8

## Images

**Profile Photo**:
- Placement: Top of page, centered above name
- Size: 128px to 160px (circular)
- Professional headshot

**Company Logos**:
- Golden, Santa Monica Studios, Bungie, BMTC
- Size: 48px to 64px square
- Positioned left of each experience entry
- Use placeholder images with proper company name alt text

**University Logos**:
- UTD Dallas, GITAM Bengaluru
- Size: 64px to 80px square
- Positioned left of each education entry

**No Hero Image**: This portfolio follows the reference site's approach with no large hero background image, focusing instead on clean typography and structured content.

## Interactive Elements

**Navigation**:
- Sticky header with section anchor links (Experience, Education, Projects, Skills, Contact)
- Smooth scroll behavior to sections
- Minimal styling: text links with hover underline effect

**Links**:
- GitHub links: Small icon next to project headings
- Underline on hover for text links
- Company/university names may link to their websites

**Buttons**: Not heavily featured; if needed, simple outlined or text-style buttons

## Accessibility

- Proper heading hierarchy (h1 for name, h2 for sections, h3 for subsections)
- Alt text for all logos and images
- Sufficient color contrast for all text
- Focus states on interactive elements
- Semantic HTML structure

## Responsive Behavior

**Mobile (< 768px)**:
- Single column layout throughout
- Smaller logo sizes (w-10 h-10 to w-12 h-12)
- Reduced text sizes (scale down by one step)
- Stack logo and content vertically if needed
- Padding: px-4

**Desktop (≥ 768px)**:
- Optimal reading width maintained
- Side-by-side logo and content layouts
- Multi-column skills grid
- Larger section spacing