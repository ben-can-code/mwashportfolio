<!-- # Component File Locations

## Home Components
- ✅ `src/components/home/featured-projects.tsx` - Exports: `FeaturedProjects`
- ✅ `src/components/home/skills-showcase.tsx` - Exports: `SkillsShowcase`
- ✅ `src/components/home/achievements.tsx` - Exports: `Achievements`
- ✅ `src/components/home/index.ts` - Re-exports all home components

## Section Components
- ✅ `src/components/sections/about.tsx` - Exports: `About`
- ✅ `src/components/sections/achievements.tsx` - Exports: `Achievements`
- ✅ `src/components/sections/experience.tsx` - Exports: `Experience`
- ✅ `src/components/sections/projects.tsx` - Exports: `Projects`
- ✅ `src/components/sections/hero.tsx` - Exports: `Hero`
- ✅ `src/components/sections/skills.tsx` - Exports: `SkillsShowcase`
- ✅ `src/components/sections/index.ts` - Re-exports all section components

## Import Paths (using @ alias)
All imports should use the `@/` prefix:
- `@/components/home/featured-projects`
- `@/components/home/skills-showcase`
- `@/components/home/achievements`
- `@/components/sections/about`
- `@/components/sections/achievements`
- `@/components/sections/experience`
- `@/components/sections/projects`

## Configuration
- ✅ `tsconfig.json` - Path alias configured: `"@/*": ["./src/*"]`
- ✅ `next.config.ts` - Webpack alias configured for `@` pointing to `src` directory
 -->
