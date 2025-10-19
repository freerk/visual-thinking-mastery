# Visual Thinking Mastery - Astro Site Project Plan

**Status:** Foundation Complete - Content Migration In Progress
**Last Updated:** 2025-10-19
**Dev Server:** `npm run dev` → http://localhost:4321/

---

## Project Overview

Converting the Visual Thinking Mastery course from markdown documents into a fully interactive Astro-based course platform with:
- 7 core lessons (35+ pages total)
- 2 advanced topics (12+ pages)
- Toolkit pages (5 pages)
- Reference materials (4+ pages)
- Interactive practice forms with localStorage
- Progress tracking
- Mobile-responsive design

---

## ✅ Phase 1: Foundation (COMPLETED)

### What's Built

#### 1. Project Setup ✅
- Astro 5.14.6 with TypeScript (strict mode)
- Tailwind CSS v4 with custom theme
- MDX for content with React components
- React 19 for interactive islands

#### 2. Design System ✅
**Location:** `src/styles/global.css`, `tailwind.config.js`

**Colors:**
- Primary: Blue (#0ea5e9 variants)
- Neutral: Gray scale
- Custom component classes: `.card`, `.btn-primary`, `.btn-secondary`, `.badge`

**Typography:**
- Custom heading styles
- Prose typography plugin configured

#### 3. Content Collections Schema ✅
**Location:** `src/content/config.ts`

**Collections:**
- `lessons` - Core 7-step lessons
- `advanced` - Advanced topics
- `toolkit` - Toolkits & resources
- `reference` - Reference materials

**Lesson Schema:**
```typescript
{
  title: string
  lessonNumber: number
  step: string
  pageNumber: number
  totalPages: number
  pageType: 'overview' | 'theory' | 'practice' | 'ai-tools' | 'checklist' | 'reference'
  timeEstimate: number
  description: string
  learningObjectives?: string[]
  prerequisites?: string[]
}
```

#### 4. Layouts ✅
**Location:** `src/layouts/`

- `MainLayout.astro` - Base layout with sidebar (all pages)
- `LessonLayout.astro` - Extends MainLayout, adds lesson header + navigation

#### 5. Components ✅

**Navigation:** `src/components/Navigation/`
- `Sidebar.astro` - Full course structure with progress (desktop/mobile)
- `LessonNav.astro` - Previous/Next navigation with progress bar

**Layout:** `src/components/Layout/`
- `Header.astro` - Top header with mobile menu button

**Interactive (React):** `src/components/Interactive/`
- `CopyButton.tsx` - Copy-to-clipboard with confirmation
- `PracticeForm.tsx` - Form with auto-save to localStorage, export functionality

#### 6. Homepage ✅
**Location:** `src/pages/index.astro`

Features:
- Hero section with CTAs
- "What You'll Learn" grid
- Course structure with all 7 lessons
- Time estimates and page counts
- CTA to start Lesson 1

---

## 🚧 Phase 2: Content Migration (IN PROGRESS)

### Source Files
**Location:** `../visual-thinking-mastery-course/`

All lesson markdown files are in the sibling directory.

### Migration Strategy

Each lesson will be split into separate MDX files for better navigation:

#### Lesson 1: Orient (4 pages)
- [ ] `01-overview.mdx` - Overview + Why It Matters (15 min)
- [ ] `02-coordinates.mdx` - The Three Coordinates (15 min)
- [ ] `03-practice.mdx` - Practice Exercises with forms (20 min)
- [ ] `04-ai-tools.mdx` - AI Prompts with copy buttons (5 min)

#### Lesson 2: Extract (5 pages)
- [ ] `01-overview.mdx` - Overview + Essence Definition
- [ ] `02-questions.mdx` - Three Extraction Questions
- [ ] `03-patterns.mdx` - Five Essence Patterns
- [ ] `04-practice.mdx` - Practice Exercises
- [ ] `05-examples.mdx` - Examples Library & AI Tools

#### Lesson 3: Translate (6 pages)
- [ ] `01-overview.mdx` - Overview + Why Translation
- [ ] `02-lens-metaphor.mdx` - Lens 1: Metaphor Deep Dive
- [ ] `03-lens-form.mdx` - Lens 2: Form & Composition
- [ ] `04-lens-emotion.mdx` - Lens 3: Emotion & Mood
- [ ] `05-metaphor-families.mdx` - Metaphor Families Reference
- [ ] `06-practice.mdx` - Practice & Vocabulary Building

#### Lesson 4: Compose (5 pages)
- [ ] `01-overview.mdx` - Overview + Why Composition
- [ ] `02-grayscale.mdx` - The Grayscale Test
- [ ] `03-elements.mdx` - Five Compositional Elements
- [ ] `04-practice.mdx` - Practice Exercises
- [ ] `05-ai-tools.mdx` - AI Application

#### Lesson 5: Amplify (6 pages)
- [ ] `01-overview.mdx` - Overview + Why After Composition
- [ ] `02-color.mdx` - Element 1: Color Palette
- [ ] `03-lighting.mdx` - Element 2: Lighting & Contrast
- [ ] `04-texture.mdx` - Element 3: Texture & Medium
- [ ] `05-consistency.mdx` - Element 4: Style Consistency
- [ ] `06-practice.mdx` - Practice + AI Tools

#### Lesson 6: Reduce (5 pages)
- [ ] `01-overview.mdx` - Overview + Why Reduction
- [ ] `02-mindset.mdx` - The Subtraction Mindset
- [ ] `03-categories.mdx` - What to Remove (5 Categories)
- [ ] `04-tests.mdx` - The Three Reduction Tests
- [ ] `05-practice.mdx` - Practice + AI Tools

#### Lesson 7: Align (4 pages)
- [ ] `01-overview.mdx` - Overview + Alignment Test
- [ ] `02-diagnosis.mdx` - Diagnosing Misalignment
- [ ] `03-practice.mdx` - Practice Exercises
- [ ] `04-ai-tools.mdx` - AI Refinement Prompts

### Advanced Topics

#### Bait + Hook Design (5 pages)
- [ ] `01-overview.mdx` - Concept & Balance
- [ ] `02-bait.mdx` - Bait Strategies
- [ ] `03-hook.mdx` - Hook Strategies
- [ ] `04-testing.mdx` - Testing Framework
- [ ] `05-practice.mdx` - Practice + Integration

#### Visual Prompt Engineering (7 pages)
- [ ] `01-overview.mdx` - Prompt Anatomy
- [ ] `02-platforms.mdx` - Platform-Specific Techniques
- [ ] `03-midjourney.mdx` - Midjourney Deep Dive
- [ ] `04-dalle.mdx` - DALL·E Deep Dive
- [ ] `05-claude.mdx` - Claude Artifacts
- [ ] `06-troubleshooting.mdx` - Iteration & Fixes
- [ ] `07-practice.mdx` - Advanced Practice

### Toolkit Pages
- [ ] `metaphor-vocabulary.mdx` - Interactive vocabulary builder
- [ ] `prompt-library.mdx` - Organized by lesson with copy buttons
- [ ] `templates.mdx` - Downloadable worksheets
- [ ] `speed-workflow.mdx` - 10-minute process guide
- [ ] `progress-tracker.mdx` - Learning dashboard

### Reference Pages
- [ ] `metaphor-discovery.mdx` - 8 techniques (collapsible)
- [ ] `visual-taxonomy.mdx` - Visual type reference
- [ ] `brand-guidelines.mdx` - Brand integration guide
- [ ] `research-reading.mdx` - Research & reading list

---

## 📋 Content Migration Process

### For Each Lesson Page:

1. **Read source markdown**
   ```bash
   # Source files in:
   ../visual-thinking-mastery-course/1. orient_the-foundation.md
   ```

2. **Create MDX file with frontmatter**
   ```mdx
   ---
   title: "Overview & Why It Matters"
   lessonNumber: 1
   step: "Orient"
   pageNumber: 1
   totalPages: 4
   pageType: "overview"
   timeEstimate: 15
   description: "Understanding orientation before design"
   ---

   # Content starts here
   ```

3. **Add interactive components where needed**
   - Practice sections → `<PracticeForm>`
   - AI prompts → `<CopyButton>`
   - Code blocks remain markdown

4. **Create dynamic route**
   ```typescript
   // src/pages/lessons/[...slug].astro
   // Handles all lesson URLs
   ```

5. **Define navigation links**
   - Previous/next page URLs
   - Pass to LessonLayout

### Example Migration

**Source:** `../visual-thinking-mastery-course/1. orient_the-foundation.md` (lines 1-100)

**Target:** `src/content/lessons/01-orient/01-overview.mdx`

**Frontmatter:**
```yaml
---
title: "Overview & Why It Matters"
lessonNumber: 1
step: "Orient"
pageNumber: 1
totalPages: 4
pageType: "overview"
timeEstimate: 15
description: "Understanding orientation before design"
---
```

**Content:** Copy from source, convert to MDX, add components

---

## 🎯 Phase 3: Dynamic Routing (TODO)

### Create Route Handlers

#### Lessons Route
**File:** `src/pages/lessons/[...slug].astro`

```typescript
export async function getStaticPaths() {
  const lessons = await getCollection('lessons');
  return lessons.map(lesson => ({
    params: { slug: lesson.slug },
    props: { lesson }
  }));
}
```

**Handles:**
- `/lessons/01-orient/01-overview`
- `/lessons/01-orient/02-coordinates`
- etc.

#### Advanced Route
**File:** `src/pages/advanced/[...slug].astro`

Similar structure for advanced topics.

#### Toolkit Route
**File:** `src/pages/toolkit/[slug].astro`

Single-level routes for toolkit pages.

#### Reference Route
**File:** `src/pages/reference/[slug].astro`

Single-level routes for reference pages.

---

## 🔧 Phase 4: Enhancement (TODO)

### Progress Tracking
- [ ] Implement localStorage progress utilities
- [ ] Track completed pages per user
- [ ] Update sidebar with completion status
- [ ] Update overall progress bar
- [ ] "Continue where you left off" on homepage

### Polish
- [ ] Add breadcrumbs to all pages
- [ ] Mobile menu improvements
- [ ] Print styles for worksheets
- [ ] Loading states
- [ ] Error boundaries for React components

### Testing
- [ ] All navigation links work
- [ ] Practice forms save/load correctly
- [ ] Copy buttons work
- [ ] Mobile responsive on all pages
- [ ] Cross-browser testing

---

## 📁 Directory Structure

```
visual-thinking-mastery-site/
├── src/
│   ├── content/
│   │   ├── config.ts ✅
│   │   ├── lessons/
│   │   │   ├── 01-orient/ ⏳
│   │   │   ├── 02-extract/ ⏳
│   │   │   ├── 03-translate/ ⏳
│   │   │   ├── 04-compose/ ⏳
│   │   │   ├── 05-amplify/ ⏳
│   │   │   ├── 06-reduce/ ⏳
│   │   │   └── 07-align/ ⏳
│   │   ├── advanced/ ⏳
│   │   ├── toolkit/ ⏳
│   │   └── reference/ ⏳
│   ├── components/
│   │   ├── Navigation/ ✅
│   │   ├── Interactive/ ✅
│   │   ├── Course/ (empty)
│   │   └── Layout/ ✅
│   ├── layouts/
│   │   ├── MainLayout.astro ✅
│   │   └── LessonLayout.astro ✅
│   ├── pages/
│   │   ├── index.astro ✅
│   │   ├── lessons/
│   │   │   └── [...slug].astro ⏳
│   │   ├── advanced/
│   │   │   └── [...slug].astro ⏳
│   │   ├── toolkit/
│   │   │   └── [slug].astro ⏳
│   │   └── reference/
│   │       └── [slug].astro ⏳
│   ├── styles/
│   │   └── global.css ✅
│   └── utils/
│       └── (empty - progress tracking later)
├── public/
├── tailwind.config.js ✅
├── astro.config.mjs ✅
├── package.json ✅
└── PROJECT_PLAN.md ✅ (this file)
```

---

## 🚀 Commands

### Development
```bash
npm run dev           # Start dev server (http://localhost:4321)
npm run build         # Build for production
npm run preview       # Preview production build
```

### Testing
```bash
# Dev server runs at http://localhost:4321
# Check console for errors
# Test interactive forms (localStorage)
# Test copy buttons
# Test navigation flows
```

---

## 💡 Implementation Notes

### Interactive Components

**PracticeForm Usage:**
```mdx
import PracticeForm from '@components/Interactive/PracticeForm';

<PracticeForm
  client:load
  exerciseId="orient-ex-1"
  title="Exercise 1: Orient Your Post"
  fields={[
    { name: 'purpose', label: 'Purpose', type: 'text', placeholder: 'What must this visual achieve?' },
    { name: 'audience', label: 'Audience', type: 'textarea', placeholder: 'Who will see it?' }
  ]}
/>
```

**CopyButton Usage:**
```mdx
import CopyButton from '@components/Interactive/CopyButton';

<div class="bg-neutral-100 p-4 rounded-lg">
  <pre>Your prompt text here...</pre>
  <CopyButton client:load text="Your prompt text here..." label="Copy Prompt" />
</div>
```

### Navigation Structure

**Sidebar automatically shows:**
- 7 Core Lessons (numbered)
- Advanced Topics
- Toolkits & Resources
- Reference

**Current page highlighted automatically** based on URL path.

**Progress bar** at bottom (currently 0% - needs progress tracking implementation).

### Styling Guidelines

**Use Tailwind classes:**
- Headings: Already styled globally
- Cards: Use `.card` class
- Buttons: Use `.btn-primary` or `.btn-secondary`
- Badges: Use `.badge-success` or `.badge-info`

**Prose content:**
- Wrap main content in `<div class="prose prose-lg max-w-none">`
- Tables, lists, blockquotes styled automatically

---

## 📝 Next Session Checklist

When resuming work:

1. **Check status**
   ```bash
   cd visual-thinking-mastery-site
   npm run dev
   # Visit http://localhost:4321
   ```

2. **Review this document**
   - Check Phase 2 checkboxes
   - See what's completed
   - Identify next lesson to migrate

3. **Continue migration**
   - Pick next unchecked lesson
   - Follow "Content Migration Process" above
   - Update checkboxes as you go

4. **Test frequently**
   - Check homepage works
   - Check lesson navigation
   - Check interactive components
   - Check mobile view

---

## 🎯 Current Priority

**NEXT TASK:** Create Lesson 1 pages (4 MDX files) as pilot

This will:
- Establish the pattern for all other lessons
- Test the complete flow (navigation, forms, copy buttons)
- Validate the design and user experience
- Provide a working example for remaining lessons

**Start with:** `src/content/lessons/01-orient/01-overview.mdx`

---

## 📞 Quick Reference

**Source Content:** `../visual-thinking-mastery-course/`
**Project Root:** `visual-thinking-mastery-site/`
**Dev Server:** `npm run dev` → http://localhost:4321/
**Build:** `npm run build`
**Preview:** `npm run preview`

**Key Files:**
- Content schema: `src/content/config.ts`
- Tailwind config: `tailwind.config.js`
- Global styles: `src/styles/global.css`
- Homepage: `src/pages/index.astro`
- Lesson layout: `src/layouts/LessonLayout.astro`

**Component Imports:**
```typescript
import PracticeForm from '@components/Interactive/PracticeForm';
import CopyButton from '@components/Interactive/CopyButton';
```

---

**Last Updated:** 2025-10-19
**Status:** Foundation Complete ✅ | Content Migration In Progress ⏳
