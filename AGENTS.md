# Project Rules & Guidelines

## Approved Baseline Principle
- Treat the current portfolio state as the approved baseline.
- **DO NOT** rebuild, replace, reset, import, or redesign the entire project.
- **DO NOT** modify working sections unless the current task explicitly requests changes to that specific section.

## Data & Asset Preservation
Strictly preserve all existing data and assets in `lib/portfolio-data.ts` and throughout the application:
- Name: Abhishek H.S
- Role, bio, and full bio descriptions
- Education records (Kuvempu University BCA, PUC Science, Carmel Garden Public School SSLC 84%)
- Technical skills & categorized competencies
- Project titles, descriptions, and tags (Personal Portfolio Website, Smart Farmer Hub, InAmigos Foundation NGO Website)
- Internship information & AI Web Development Internship certificate (InAmigos Foundation)
- Verified profile links:
  - GitHub: `https://github.com/Abhishekhs794`
  - LinkedIn: `https://www.linkedin.com/in/abhishek-hs-798505258`
- Direct contact details & email (`ssomashekhar794@gmail.com`, Bengaluru, India)
- Actual portrait image (`public/abhishek-portrait.jpg`) — never replace with AI-generated faces or placeholders
- Navigation structure, anchor IDs, and section order
- Responsive behavior & existing visual identity

## Modification Protocol
1. Inspect existing code and component structure before editing.
2. Identify strictly the files required for the requested change.
3. Modify only those specific files.
4. Never create duplicate components or duplicate data structures.
5. Never replace functional code with stubs or placeholders.

## Performance & Rendering Rules
- Achieve 3D depth, perspective, lighting, and material elegance using lightweight CSS transforms, layered composition, and `requestAnimationFrame` with lerp interpolation.
- Avoid heavy WebGL, excess particle systems, continuous unthrottled render loops, or performance-degrading physics simulations.
- Ensure strict `prefers-reduced-motion` accessibility support.
- Always verify zero layout overflow and seamless responsiveness across desktop, laptop, tablet, and mobile viewports.

## Post-Change Verification Checklist
- Run full application build and verify zero TypeScript, import, or runtime errors.
- Verify target section and all surrounding portfolio sections render properly.
- Verify the real portrait asset loads with status 200.
- Verify GitHub & LinkedIn external connections work.
- Automatically fix any introduced errors prior to reporting task completion.
