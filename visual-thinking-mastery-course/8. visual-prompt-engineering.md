# Lesson 8: Visual Prompt Engineering (Advanced)

**Mastering AI Image Generation Through Expert Prompting**

---

## Lesson Overview

**Learning Objective:** Master the art of translating your 7-step visual thinking process into prompts that AI image generators can execute accurately.

**Core Principle:** AI is a powerful tool, but only when you communicate precisely what you want.

**Time Required:** 60 minutes

- Part 1: Prompt Anatomy (15 min)
- Part 2: Platform-Specific Techniques (15 min)
- Part 3: Iteration & Troubleshooting (10 min)
- Part 4: Advanced Techniques (10 min)
- Part 5: Practice & Mastery (10 min)

**What You'll Create:**

- Master prompt template for your workflow
- Platform-specific prompt variations
- Troubleshooting playbook
- Iteration strategies

**Prerequisites:**

- Completed all 7 core lessons
- Have visual translations ready from Lesson 3
- Access to at least one AI image generator

---

## Part 1: Prompt Anatomy (15 minutes)

### How AI Image Generators Work (Simplified)

**What happens when you prompt:**

1. **Text → Tokens:** Your prompt is broken into meaning units
2. **Tokens → Concepts:** AI maps tokens to visual concepts it knows
3. **Concepts → Composition:** AI arranges elements spatially
4. **Composition → Render:** AI generates pixels matching the arrangement

**Key Insight:** AI doesn't "understand" your intent. It pattern-matches your words to visual patterns in its training data.

**This means:**

- ✅ Descriptive, specific language works
- ✅ Visual details AI can "see" in its training work
- ❌ Abstract concepts without visual grounding fail
- ❌ Vague or ambiguous language gives random results

---

### The 5 Components of Effective Prompts

Every strong prompt contains these elements (though not always in this order):

#### 1. Subject/Main Element

**What it is:** The primary thing in the image

**How to write it:**

- Specific noun (not vague)
- Physical description (what does it look like?)
- Quantity if relevant (one, three, many)

**Examples:**

- ❌ Weak: "some layers"
- ✅ Strong: "three horizontal translucent layers suspended in space"

**Why it matters:** This is your focal point. AI needs to know what's most important.

---

#### 2. Composition & Spatial Arrangement

**What it is:** How elements are arranged in space

**How to write it:**

- Position (top, bottom, center, left, right)
- Relationship (above, below, between, surrounding)
- Perspective (overhead, side view, aerial, eye-level)
- Format (vertical, horizontal, square)

**Examples:**

- ❌ Weak: "layers arranged nicely"
- ✅ Strong: "three horizontal layers stacked vertically with equal spacing between them, side view perspective, vertical format"

**Why it matters:** This is your Lesson 4 (Compose) instructions to AI.

---

#### 3. Lighting & Atmosphere

**What it is:** Light behavior and environmental mood

**How to write it:**

- Light type (soft, diffused, directional, ambient glow)
- Light source (from above, behind, within, no visible source)
- Quality (gentle, dramatic, mysterious, clear)
- Atmosphere (foggy, clear, ethereal, crisp)

**Examples:**

- ❌ Weak: "good lighting"
- ✅ Strong: "soft ambient light passing vertically through layers from top to bottom, gentle glow in middle layer, diffused atmospheric lighting"

**Why it matters:** This is your Lesson 5 (Amplify - lighting) instructions.

---

#### 4. Style & Aesthetic

**What it is:** Visual treatment and artistic approach

**How to write it:**

- Color palette (cool blues and grays, warm oranges, monochromatic)
- Texture (smooth glass, organic, atmospheric, geometric)
- Style references (minimal, modern, abstract, photographic)
- Mood descriptors (calm, professional, sophisticated, contemplative)

**Examples:**

- ❌ Weak: "modern style"
- ✅ Strong: "cool color palette with soft blues (#4A90A4) and grays (#95A5A6), smooth glass-like texture, minimal modern aesthetic, calm and professional mood"

**Why it matters:** This is your Lesson 5 (Amplify - color/texture) instructions.

---

#### 5. Technical Quality & Constraints

**What it is:** Output specifications and what to avoid

**How to write it:**

- Quality (high quality, detailed, clean, 4k)
- Format specifics (vertical 16:9, square 1:1)
- Constraints (must work at small size, simple, not busy)
- Negative prompts (avoid X, no Y)

**Examples:**

- ❌ Weak: "make it good"
- ✅ Strong: "high quality, clean composition, works at thumbnail size, avoid: clutter, multiple focal points, warm colors, literal data visualizations"

**Why it matters:** This prevents AI from adding unwanted elements.

---

### Prompt Structure Template

**The formula that works:**

```
[SUBJECT] | [COMPOSITION] | [LIGHTING] | [STYLE] | [TECHNICAL]

Detailed version:

[Main element with specific description],
[spatial arrangement and composition details],
[lighting type, source, and quality],
[color palette, texture, style references, mood],
[format, quality specs, things to avoid]
```

**Example (Post 1 - EAOS):**

```
Three horizontal translucent layers suspended in space with visible
spacing between them, bottom layer denser and darker, middle layer
with subtle texture and gentle internal glow, top layer lighter and
more refined, side view perspective showing all three layers clearly,

soft ambient light passing vertically through layers from top to bottom
creating gradual transformation, diffused atmospheric lighting, gentle
glow emanating from middle layer where interpretation happens,

cool color palette with soft blues (#4A90A4) and light grays (#E8EFF1),
smooth modern aesthetic with subtle atmospheric texture, minimal and
clean composition, calm professional mood,

vertical format 16:9, high quality, significant negative space around
layers, works clearly at thumbnail size,
avoid: complexity, multiple elements, warm colors, literal charts
```

**This covers all 5 components.**

---

### Natural Language vs. Structured Prompts

**Different platforms prefer different styles:**

#### Natural Language (DALL·E, Claude)

Reads more like description:

```
"Create an image showing three translucent horizontal layers floating
in space. The layers are stacked vertically with clear space between
them. Soft ambient light passes through from top to bottom, with the
middle layer having a gentle glow. Use a cool color palette of soft
blues and grays. The style should be minimal, modern, and clean.
Vertical format."
```

**Pros:** Easier to write, feels conversational  
**Cons:** AI might miss details, less control

---

#### Structured/Keyword (Midjourney v5+)

More comma-separated descriptors:

```
three horizontal translucent layers, suspended in space, vertical
arrangement, soft ambient light passing through, gentle glow in middle
layer, cool blue and gray palette, minimal modern aesthetic, smooth
texture, clean composition, vertical format, high quality --ar 9:16
--style raw --s 250
```

**Pros:** Precise control, consistent results  
**Cons:** Steeper learning curve, less natural

---

### The Order Matters

**AI pays more attention to:**

1. **Beginning of prompt** (weighted higher)
2. **Repeated concepts** (mentioned multiple times)
3. **Specific details** (over vague descriptions)

**Strategy:**

- Put most important element first
- Mention critical aspects multiple times in different ways
- Be specific about what matters most

**Example:**

```
Three horizontal translucent layers [SUBJECT - first, important],
stacked vertically with spacing [COMPOSITION],
soft ambient light through layers [LIGHTING - key to concept],
layers showing gradual transformation [reinforcing key concept],
middle layer with gentle glow [focal point emphasis],
cool blues and grays [STYLE],
minimal clean aesthetic [STYLE],
translucent layers with defined separation [reinforcing structure]
```

**Notice:** "Layers" mentioned 4 times, "translucent" twice, "spacing/separation" twice. AI gets that this is critical.

---

## Part 2: Platform-Specific Techniques (15 minutes)

### Major Platforms Comparison

| Platform               | Strengths                               | Best For                                | Prompt Style              | Speed     |
| ---------------------- | --------------------------------------- | --------------------------------------- | ------------------------- | --------- |
| **Midjourney**         | Artistic, atmospheric, consistent style | Conceptual visuals, professional polish | Keyword-based, parameters | Medium    |
| **DALL·E 3**           | Follows prompts closely, text rendering | Precise compositions, literal concepts  | Natural language          | Fast      |
| **Claude (Artifacts)** | Integrated with conversation, iterative | Quick iterations, SVG/code-based        | Natural language          | Very Fast |
| **Stable Diffusion**   | Open source, highly customizable        | Advanced users, specific models         | Keyword-based             | Varies    |

---

### Midjourney-Specific Techniques

**Version:** Midjourney v6 (current as of knowledge cutoff)

#### Key Parameters

```
--ar [ratio]         Aspect ratio (e.g., --ar 16:9 for vertical)
--s [0-1000]         Stylization (lower = more literal, higher = more artistic)
--style raw          More photographic, less "Midjourney aesthetic"
--chaos [0-100]      Variation in results (0 = consistent, 100 = wild)
--quality [.25-2]    Render quality (higher = better but slower)
--no [element]       Negative prompt (things to avoid)
```

#### Midjourney Prompt Structure

```
[subject and composition], [style and aesthetic], [lighting and mood],
[technical quality] --ar 9:16 --s 250 --style raw --no [avoid these]
```

#### Example for Post 1 (EAOS):

```
three horizontal translucent layers suspended in space, equal spacing
between layers, soft ambient light passing vertically through, middle
layer with gentle glow, cool blue and gray color palette, minimal
modern aesthetic, smooth glass texture, clean composition, professional
mood, generous negative space --ar 9:16 --s 250 --style raw
--no complexity, warm colors, clutter, multiple objects
```

#### Midjourney Tips:

**Stylization Sweet Spots:**

- `--s 100-250`: Clean, professional, controlled
- `--s 500-750`: Balanced artistic interpretation
- `--s 850-1000`: Very artistic, may drift from prompt

**For Your Work:** Use `--s 150-300` for professional conceptual visuals

**Using `--style raw`:**

- More literal interpretation
- Less "Midjourney look"
- Better for business/professional content

**Multi-prompting (Advanced):**

```
three horizontal layers::2 translucent glass::1.5 soft ambient lighting::2
minimal composition::1
```

Numbers = weight of that concept (higher = more important)

---

### DALL·E 3 Specific Techniques

**Strengths:** Very literal prompt following, good with text, specific compositions

#### DALL·E Prompt Structure

Natural language works best:

```
Create [type of image] showing [detailed subject description].
[Composition details]. [Lighting description].
Style: [aesthetic, mood, colors].
Format: [dimensions/ratio].
Avoid: [things not wanted].
```

#### Example for Post 1 (EAOS):

```
Create a minimal conceptual image showing three horizontal translucent
layers floating in space, arranged vertically with clear spacing between
them. The bottom layer is slightly denser and darker, the middle layer
has a subtle texture with a gentle internal glow, and the top layer is
lighter and more refined. Soft ambient light passes vertically through
all three layers from top to bottom. Side view perspective.

Style: Minimal and modern, cool color palette with soft blues and light
grays, smooth aesthetic with subtle atmospheric quality, calm and
professional mood. Generous negative space surrounding the layers.

Format: Vertical (9:16 ratio).

Avoid: Complexity, clutter, warm colors, multiple objects, literal
data visualizations, busy backgrounds.
```

#### DALL·E Tips:

**Prompt Length:**

- DALL·E handles longer, more detailed prompts well
- Break complex visuals into multiple sentences
- Use "Format:" and "Avoid:" labels clearly

**Consistency:**

- Less consistent than Midjourney across generations
- Save prompts that work for reuse
- Use similar phrasing for visual series

**Iterations:**

- Generate 2-4 variations
- Pick best, then refine with adjusted prompt
- "Same as previous but with [one change]"

---

### Claude (Artifacts) Specific Techniques

**Strengths:** Conversational iteration, integrated thinking, quick SVG generation

#### Claude Approach

More conversational, integrated with your thinking process:

```
I need a visual for my LinkedIn post about [concept].

Essence: [your essence statement]
Emotional temperature: [cool/warm, calm/dynamic]

Visual translation:
- Metaphor: [your metaphor]
- Form: [composition structure]
- Emotion: [lighting, texture, mood]

Create [type: HTML/SVG/React component] that:
[Detailed requirements]

Style constants:
- Colors: [your brand/style palette]
- Lighting: [approach]
- Aesthetic: [minimal/modern/etc.]
```

#### Example for Post 1 (EAOS):

```
I need a visual for my LinkedIn post about organizational sensing.

Essence: "Translation that reveals what numbers hide"
Emotional temperature: Cool and calm, reflective

Visual translation:
- Metaphor: Light passing through translucent layers
- Form: Three horizontal layers, stacked vertically, side view
- Emotion: Soft ambient light, gentle revelation

Create an HTML/SVG image that shows:
- Three distinct horizontal translucent layers
- Clear spacing between layers (showing separation)
- Soft light passing vertically through from top to bottom
- Middle layer with subtle glow (interpretive layer)
- Bottom layer slightly denser, top layer more refined

Style:
- Cool blues (#4A90A4) and light grays (#E8EFF1)
- Smooth, modern aesthetic
- Minimal composition with generous negative space
- Calm, professional mood
- Must work at small thumbnail size

Avoid: Complexity, warm colors, literal data viz, clutter
```

#### Claude Tips:

**Iteration Advantage:**

- Can discuss what's not working
- "This is close but the middle layer needs more glow"
- "Make it simpler, remove X element"

**Use Your 7-Step Process:**

- Share orientation, essence, translation
- Claude understands the framework
- Faster alignment

**SVG Benefits:**

- Infinitely scalable (no pixelation)
- Small file size
- Easy to adjust colors/elements
- Perfect for geometric/minimal styles

---

### Platform Selection Guide

**For Your LinkedIn Visuals:**

| Need                               | Use                |
| ---------------------------------- | ------------------ |
| **Quick iteration with feedback**  | Claude (Artifacts) |
| **Professional polish**            | Midjourney         |
| **Precise literal composition**    | DALL·E 3           |
| **Consistent style across series** | Midjourney         |
| **SVG/vector graphics**            | Claude (Artifacts) |
| **Complex atmospheric effects**    | Midjourney         |

**Recommended Workflow:**

1. **Concept development:** Claude (fast iteration)
2. **Final polish:** Midjourney (if photographic/artistic) or Claude (if geometric/minimal)

---

## Part 3: Iteration & Troubleshooting (10 minutes)

### When Output Doesn't Match Intent

**Common issues and fixes:**

---

#### Issue 1: AI Adds Unwanted Elements

**Problem:** Random objects, extra details, things you didn't ask for

**Why it happens:** AI fills space with "plausible" content

**Solutions:**

**1. Explicit Negative Prompts:**

```
Avoid: [list everything you DON'T want]

Midjourney: --no objects, clutter, text, symbols, patterns
DALL·E: "Avoid: additional objects, decorative elements, text"
Claude: "IMPORTANT: No other elements besides the three layers"
```

**2. Emphasize Simplicity:**

```
Add to prompt:
"minimal composition"
"only three layers, nothing else"
"clean and simple"
"generous negative space"
"empty background"
```

**3. Repeat Key Structure:**
Mention "three layers" multiple times so AI prioritizes this structure

---

#### Issue 2: Wrong Composition/Arrangement

**Problem:** Elements in wrong position, unexpected layout

**Why it happens:** Spatial descriptions are ambiguous

**Solutions:**

**1. Use Precise Spatial Language:**

```
Instead of: "layers arranged"
Use: "three horizontal layers stacked vertically,
      bottom layer at bottom, top layer at top,
      equal spacing between each layer"
```

**2. Specify Perspective:**

```
Add: "side view showing all three layers clearly"
OR: "front view, looking directly at layers"
OR: "aerial view from above"
```

**3. Reference Format Early:**

```
Start prompt with:
"Vertical format, side view composition showing..."
```

---

#### Issue 3: Wrong Style/Aesthetic

**Problem:** Looks too artistic, too realistic, wrong mood

**Why it happens:** AI defaults to common patterns in training

**Solutions:**

**1. Platform-Specific Style Control:**

```
Midjourney: --style raw --s 200 (more controlled)
DALL·E: "Photographic style" or "Illustrated style" or "Abstract minimal style"
Claude: "Modern minimal SVG aesthetic"
```

**2. Multiple Style Descriptors:**

```
Don't just say: "minimal"
Say: "minimal, modern, clean, professional, sophisticated,
     smooth aesthetic, not decorative, not ornate"
```

**3. Reference What to Avoid:**

```
"Not: photorealistic, not hand-drawn, not textured,
 not ornamental, not complex"
```

---

#### Issue 4: Wrong Colors

**Problem:** Colors don't match your palette or temperature

**Why it happens:** AI interprets color words loosely

**Solutions:**

**1. Use Specific Colors:**

```
Instead of: "blue and gray"
Use: "soft blue (#4A90A4) and light gray (#E8EFF1)"
     OR "cool teal blue and warm gray"
     OR "muted blue similar to corporate blue"
```

**2. Specify Temperature:**

```
"Cool color palette only, no warm tones"
"Desaturated colors, not vibrant"
"Muted professional palette"
```

**3. Mention Multiple Times:**

```
Reference colors in multiple contexts:
"...with soft blue layers..."
"...cool blue and gray palette..."
"...blue ambient lighting..."
```

---

#### Issue 5: Too Complex or Too Simple

**Problem:** AI overcomplicates or oversimplifies

**Why it happens:** Imbalance in descriptive detail

**Solutions:**

**If Too Complex:**

```
1. Add to prompt: "extremely simple", "only [X element]", "minimal"
2. Use negative prompts: --no details, patterns, textures, ornaments
3. Reduce description length (less detail = simpler output)
4. Emphasize negative space
```

**If Too Simple/Boring:**

```
1. Add subtle details: "subtle texture", "gentle variation", "atmospheric depth"
2. Specify focal point treatment: "middle layer with gentle glow"
3. Add atmospheric elements: "soft ambient atmosphere", "ethereal quality"
4. Increase stylization slightly (Midjourney: --s 400 instead of 200)
```

---

### Iteration Strategy

**The 3-Step Refinement Process:**

#### Step 1: Generate Base (First Attempt)

Use your complete prompt from 7-step process

**Evaluate:**

- ✓ What's working?
- ✗ What's wrong?
- 🔧 What needs adjustment?

---

#### Step 2: Targeted Refinement

Pick ONE issue to fix (not everything at once)

**Adjustment prompts:**

```
"Same composition but make middle layer more prominent"
"Keep everything the same but remove [unwanted element]"
"Exactly as before but with cooler color temperature"
```

**Test:** Does this fix the ONE issue?

- If YES: Generate again, evaluate next issue
- If NO: Try different solution for same issue

---

#### Step 3: Final Polish

Once structure and major elements work:

```
"Final version with these refinements:
- Slightly [lighter/darker/more contrast]
- [Specific small adjustment]
- [Technical improvement]"
```

**Don't:** Keep iterating forever  
**Do:** Know when "good enough" serves essence (Lesson 7 - Align)

---

## Part 4: Advanced Techniques (10 minutes)

### Technique 1: Seed & Consistency (Midjourney)

**Problem:** Want variations that stay similar

**Solution:** Use image seeds

```
/imagine [your prompt] --seed 12345

Creates consistent starting point. Variations will be related.

To reuse seed: Copy seed number from image info,
               use in next prompt
```

**Use case:** Creating visual series with consistent style

---

### Technique 2: Image References (All Platforms)

**Problem:** Hard to describe style you want

**Solution:** Reference images

**Midjourney:**

```
Upload image as reference, then:
[image URL] [your prompt] --iw [0.5-2]
(--iw = image weight, how much to match reference)
```

**DALL·E:**

```
"Create an image with similar style to [description of reference],
but showing [your concept]"
```

**Claude:**

```
Upload image: "Create something similar to this style but [changes]"
```

**Use case:** Matching existing brand aesthetics, creating consistent series

---

### Technique 3: Weighted Multi-Prompting (Midjourney)

**Problem:** Want certain concepts more emphasized

**Solution:** Weight syntax

```
three layers::2 translucent::1.5 minimal::2 soft lighting::1

[concept]::[weight]

Higher number = more important to AI
```

**Use case:** When AI keeps missing your main concept

---

### Technique 4: Negative Prompting (Advanced)

**Beyond simple avoidance:**

**Midjourney:**

```
--no [comprehensive list]

Example: --no text, letters, words, symbols, logos, patterns,
decorations, ornaments, frames, borders, multiple objects,
complexity, warm colors, realistic, photographic
```

**DALL·E:**

```
"Explicitly avoid and do not include: [detailed list]
Must not have: [critical exclusions]"
```

**Technique:** List EVERYTHING you don't want, be exhaustive

---

### Technique 5: Prompt Chaining (Claude)

**Problem:** Complex visuals need multiple attempts

**Solution:** Build iteratively in conversation

```
Step 1: "Create basic structure: three layers"
[Evaluate]

Step 2: "Add lighting to current design"
[Evaluate]

Step 3: "Now add color palette"
[Evaluate]

Step 4: "Final refinement: [specific adjustments]"
```

**Benefit:** Claude remembers context, each step builds on previous

---

### Technique 6: Style Mixing (Careful)

**Problem:** Want unique aesthetic blend

**Solution:** Combine style descriptors carefully

```
"blend of [style A] and [style B]"

Example: "blend of minimal geometric design and
          organic atmospheric effects"
```

**Warning:** Can create inconsistent results. Test thoroughly.

**Better approach:** Pick ONE primary style, add subtle elements of another

```
"minimal geometric design with subtle atmospheric lighting"
(Primary: geometric, Secondary: atmospheric)
```

---

### Technique 7: Aspect Ratio Optimization

**LinkedIn-specific ratios:**

```
Midjourney:
--ar 9:16  (Vertical, best for feed)
--ar 1:1   (Square, works well)
--ar 4:5   (Instagram-style vertical)

DALL·E: Request "vertical format 9:16" or "square 1:1"

Claude: Specify in initial request
```

**Test:** Always check thumbnail appearance at target size

---

## Part 5: Practice & Mastery (10 minutes)

### Exercise 1: Build Complete Prompt for Post 1

Using everything learned, create your master prompt:

**Your Post 1 Visual:**

**From Lesson 2 - Essence:**

```

```

**From Lesson 3 - Translation:**

```
Metaphor:
Form:
Emotion:
```

**From Lesson 5 - Amplification:**

```
Colors:
Lighting:
Texture:
```

**From Brand (if applicable):**

```
Brand constraints:
```

---

**Now build complete prompt using 5-component structure:**

**SUBJECT/MAIN ELEMENT:**

```


```

**COMPOSITION & SPATIAL:**

```


```

**LIGHTING & ATMOSPHERE:**

```


```

**STYLE & AESTHETIC:**

```


```

**TECHNICAL & CONSTRAINTS:**

```


```

---

**Combined Master Prompt:**

```
Platform: [ Midjourney / DALL·E / Claude ]

Full prompt:








```

---

### Exercise 2: Platform Variations

**Take your master prompt and adapt for each platform:**

**Midjourney Version:**

```
[Keyword-based, with parameters]






--ar 9:16 --s 250 --style raw --no [list]
```

**DALL·E Version:**

```
[Natural language, clear sections]






Format: Vertical 9:16
Avoid: [list]
```

**Claude Version:**

```
[Conversational, with context]

I need a visual for: [concept]
Essence: [essence]

Create [HTML/SVG/React] showing:
[requirements]

Style constants:
[your constants]

Avoid: [list]
```

---

### Exercise 3: Anticipate Issues

**For your visual, predict potential problems:**

```
MOST LIKELY ISSUE 1:
Problem: [what might go wrong]
Solution: [how to fix in prompt]

MOST LIKELY ISSUE 2:
Problem:
Solution:

MOST LIKELY ISSUE 3:
Problem:
Solution:
```

**Preemptive fixes:** Add these solutions to your initial prompt

---

### Exercise 4: Create Iteration Plan

**If first generation isn't perfect:**

```
ITERATION 1 - STRUCTURE:
Focus: [composition, arrangement, main elements]
If wrong: [specific adjustment]

ITERATION 2 - STYLE:
Focus: [lighting, colors, texture]
If wrong: [specific adjustment]

ITERATION 3 - REFINEMENT:
Focus: [small details, polish]
If wrong: [specific adjustment]

ITERATION 4 - FINAL:
Focus: [alignment check, thumbnail test]
If wrong: [start over or accept "good enough"]
```

**Rule:** Max 4 iterations. After that, reassess prompt or concept.

---

## Master Prompt Template

**Save this template for all future visuals:**

```
VISUAL PROMPT TEMPLATE
======================

PROJECT: [Post title]
ESSENCE: [one sentence]
PLATFORM: [ Midjourney / DALL·E / Claude ]

--- VISUAL TRANSLATION ---
Metaphor:
Form:
Emotion:

--- PROMPT COMPONENTS ---

1. SUBJECT:


2. COMPOSITION:


3. LIGHTING:


4. STYLE:
   Colors:
   Texture:
   Mood:

5. TECHNICAL:
   Format:
   Quality:
   Avoid:

--- COMPLETE PROMPT ---





--- PLATFORM-SPECIFIC PARAMETERS ---
Midjourney: --ar ___ --s ___ --style raw --no ___
DALL·E: Format: ___ | Avoid: ___
Claude: Create [HTML/SVG/React]

--- ANTICIPATED ISSUES ---
Issue 1:
Solution:

Issue 2:
Solution:

--- ITERATION NOTES ---
Attempt 1:
Attempt 2:
Final:
```

---

## Success Checklist

Verify you've mastered prompt engineering:

### Knowledge Check

- [ ] I understand the 5 components of effective prompts
- [ ] I know how different platforms interpret prompts
- [ ] I can troubleshoot common issues
- [ ] I understand advanced techniques
- [ ] I know when to iterate vs. start over

### Application Check

- [ ] I've built complete prompts for my visuals
- [ ] I've created platform-specific variations
- [ ] I have iteration strategies ready
- [ ] I've anticipated likely issues
- [ ] I have master template saved

### Practical Check

- [ ] My prompts generate visuals close to intent on first try
- [ ] I can iterate efficiently (2-3 attempts max)
- [ ] I know which platform to use for different needs
- [ ] I can troubleshoot when outputs are wrong
- [ ] I can integrate 7-step process into prompts seamlessly

---

## Common Mistakes to Avoid

❌ **Vague, ambiguous language**
→ Be specific, descriptive, detailed

❌ **Too short or too long**
→ 3-5 sentences for core concept is ideal

❌ **Assuming AI "understands" your intent**
→ AI pattern-matches; be explicit

❌ **Changing multiple things at once in iterations**
→ Change ONE thing per iteration

❌ **Not using negative prompts**
→ Tell AI what to avoid, not just what to include

❌ **Ignoring platform strengths**
→ Use right tool for the job

❌ **Endless iteration without alignment check**
→ Test against essence (Lesson 7), know when done

---

## Advanced Prompt Engineering Principles

**The Core Principles:**

1. **Specificity beats vagueness**

   - "Three horizontal layers" > "some layers"

2. **Show don't tell**

   - "Soft ambient light passing through" > "looks peaceful"

3. **Repetition reinforces**

   - Mention critical concepts 2-3 times

4. **Order matters**

   - Most important elements first

5. **Negatives prevent surprises**

   - Always include "avoid" list

6. **Platform awareness**

   - Adapt to how each AI interprets prompts

7. **Iterate with purpose**

   - One issue at a time, max 4 attempts

8. **Test at thumbnail**
   - Visual must work small (LinkedIn context)

---

## Lesson 8 Complete! 🎉

**What you learned:**

- Anatomy of effective prompts (5 components)
- Platform-specific techniques (Midjourney, DALL·E, Claude)
- Iteration and troubleshooting strategies
- Advanced techniques (seeds, weights, references)
- Integration of 7-step process into prompts

**What you created:**

- Master prompt template
- Platform-specific variations
- Iteration strategies
- Troubleshooting playbook

**What you can now do:**

- Generate visuals that match intent on first try (or close)
- Iterate efficiently when needed
- Choose right platform for each need
- Troubleshoot and fix common issues
- Translate your visual thinking into AI-executable prompts

---

## Final Integration: The Complete Workflow

**From idea to visual in 10-20 minutes:**

```
1. ORIENT (2 min)
   → Purpose, audience, context
   → Fill quick template

2. EXTRACT (2 min)
   → One-sentence essence
   → Use AI if needed

3. TRANSLATE (3 min)
   → Check metaphor vocabulary
   → Quick form + emotion decisions

4. PROMPT (3 min)
   → Use master template
   → Build complete prompt with 5 components
   → Add negative prompts

5. GENERATE (2 min)
   → Submit to AI
   → Generate 2-3 variations

6. EVALUATE (2 min)
   → Bait + hook check
   → Thumbnail test
   → Alignment check

7. ITERATE (5 min if needed)
   → One targeted refinement
   → Regenerate
   → Final check

8. PUBLISH (1 min)
   → Export
   → Upload to LinkedIn

TOTAL: 10-20 minutes per visual
```

**You've mastered the complete system.**

---

## What's Next?

**Your next steps:**

1. **Practice the full workflow** with 5-10 posts
2. **Build your metaphor vocabulary** (Bonus Module)
3. **Track what works** (Success log from Bonus Module)
4. **Refine your constants** (Update every 10 visuals)
5. **Share your results** (LinkedIn, of course!)

**Remember:**

- Speed comes with practice
- Essence drives everything
- Constraints focus creativity
- AI amplifies your thinking (doesn't replace it)

**You're now equipped to create meaningful visuals at scale.**

---

_"AI is a powerful tool, but only when you communicate precisely what you want."_
