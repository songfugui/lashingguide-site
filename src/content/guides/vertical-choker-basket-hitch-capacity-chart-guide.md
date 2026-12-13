---
entryId: "G-10"
publishedAt: "2026-12-14"
updatedAt: "2026-12-14"
publishAt: "2026-12-14 23:00 +08:00"
title: "Vertical, Choker & Basket Hitch Capacity Chart: Rigging Mode Factor Rules"
shortTitle: "Vertical, Choker & Basket Hitch Chart"
description: "Complete rigging hitch capacity chart and EN 1492 / ASME B30.9 mode factor rules for vertical (1.0x), choker (0.8x), and basket (2.0x to 1.0x) sling lifts."
category: "Rigging & Lifting"
standardChecked: "EN 1492-1 / EN 1492-2 / ASME B30.9"
readTime: "9 min"
cardSummary: "Reference guide to vertical, choker, and basket hitch capacity multipliers under EN 1492 and ASME B30.9, including choke-angle derating, basket leg inclinations, and worked examples."
cardMeta: "Hitch Chart · Mode Factors · 5 FAQs"
searchKeywords: "vertical choker basket hitch capacity chart sling hitch mode factors choker hitch reduction factor basket hitch angle derating"
directAnswers:
  - "<strong>Straight Vertical Hitch (M = 1.0):</strong> A single sling leg pulling vertically from crane hook to cargo attachment carries 100% of its stamped Working Load Limit (WLL) with zero geometric reduction."
  - "<strong>Choker Hitch Derating (M = 0.8):</strong> Wrapping a sling around cargo and passing one eye through the other creates localized bending stress at the choke point, reducing effective WLL to 80% (M = 0.8) when the choke angle is 120° or less."
  - "<strong>Basket Hitch Capacity (M = 2.0 to 1.0):</strong> Cradling cargo in a U-basket doubles capacity (M = 2.0) ONLY when both legs hang vertically (0°–7° from plumb). Spreading legs outward reduces the mode factor to 1.4 (up to 45° vertical) and 1.0 (45°–60° vertical)."
  - "<strong>Multi-Leg Bridle Mode Caps:</strong> Under EN 1492 and ASME B30.9, 3-leg and 4-leg bridles do not scale linearly to 3× or 4× single-leg WLL; standard tables cap 3- and 4-leg mode factors at M = 2.1 (0°–45° vertical) and M = 1.5 (45°–60° vertical)."
toc:
  - id: "why-hitch-geometry-alters-wll"
    label: "1. Rigging Physics: Why Hitch Geometry Alters Working Load Limit"
  - id: "master-hitch-capacity-chart"
    label: "2. Master Vertical, Choker & Basket Hitch Capacity Chart (1 t to 10 t)"
  - id: "choker-hitch-mechanics-and-choke-angle"
    label: "3. Choker Hitch Mechanics & Choke-Angle Derating (> 120°)"
  - id: "basket-hitch-vertical-vs-angled-rules"
    label: "4. Basket Hitch Rules: Parallel Legs (2.0×) vs. Inclined Legs (1.4× / 1.0×)"
  - id: "multi-leg-bridle-mode-factors"
    label: "5. Multi-Leg Bridle Mode Factors (2-Leg, 3-Leg & 4-Leg Caps)"
  - id: "worked-rigging-selection-examples"
    label: "6. Worked Rigging Selection Examples: Pipes, Tanks & Steel Frames"
faqs:
  - question: "What is the capacity reduction factor for a choker hitch?"
    answer: "Under both European standard EN 1492-1/2 and North American standard ASME B30.9, a standard choker hitch reduces a sling's straight vertical Working Load Limit (WLL) by 20%, yielding a Mode Factor of M = 0.8 (80% of vertical WLL), provided the choke angle is 120° or less."
  - question: "When does a basket hitch double the Working Load Limit of a sling?"
    answer: "A basket hitch (U-hitch) doubles a sling's vertical Working Load Limit (Mode Factor M = 2.0) only when both sling legs hang essentially parallel and vertical (0° to 7° from the vertical plumb line) and the load's diameter or corner radius prevents sharp webbing kinking."
  - question: "What happens if a choker hitch angle opens wider than 120°?"
    answer: "When a choker hitch is pulled tight on a wide load so that the angle formed at the choke bight exceeds 120°, localized bending and friction spike sharply. Under ASME B30.9 and WSTDA guidelines, WLL must be further reduced below 80% (typically down to 65% at 121°–135° and 50% at 136°–160°)."
  - question: "Can a single basket hitch be used to lift a smooth cylindrical pipe or tank?"
    answer: "No. Because a basket hitch relies purely on cradle friction without gripping the cargo circumference, a single basket hitch allows smooth cylindrical loads to tilt and slide out. Always use two spaced basket hitches (or double-wrapped chokers) on long cylinders."
  - question: "Why are 3-leg and 4-leg slings rated at 2.1× instead of 4.0× single-leg WLL?"
    answer: "Rigid loads cannot flex enough to compensate for minor length tolerances across three or four sling legs, meaning two legs typically carry almost the entire weight while the remaining legs stabilize balance. Consequently, EN 1492 limits 3- and 4-leg mode factors to M = 2.1 (up to 45° vertical) and M = 1.5 (45°–60° vertical)."
related:
  - category: "Calculator"
    title: "Sling Capacity & Angle Calculator"
    href: "/calculators/sling/"
  - category: "Guide"
    title: "Sling Angle Tension Chart & Formula"
    href: "/guides/sling-angle-tension-chart-formula/"
  - category: "Glossary"
    title: "Hitch Mode Factor (M)"
    href: "/glossary/mode-factor/"
draft: false
---

## 1. Rigging Physics: Why Hitch Geometry Alters Working Load Limit {#why-hitch-geometry-alters-wll}

Every certified lifting sling—whether a flat woven polyester sling ([EN 1492-1](/guides/en-1492-1-color-code-wll-chart/)), endless polyester round sling, wire rope sling, or [Grade 80 / Grade 100 alloy chain sling](/guides/grade-80-vs-grade-100-chain-slings/)—is rated primarily by its **straight vertical Working Load Limit ($\text{WLL}_{\text{vertical}}$)**. That baseline rating assumes a pure, unbent axial pull directly between the crane hook and a single cargo attachment point.

In real industrial rigging, however, slings are frequently wrapped around loads in **choker hitches**, cradled underneath in **basket hitches**, or combined into **multi-leg bridles**. Each configuration alters internal stress distribution in one of two ways:

1. **Localized Bending & Friction Concentration (Choker Hitch):** Folding a sling tightly through its own eye forces outer fibers to stretch while inner fibers compress, reducing net tensile efficiency before the load even leaves the floor.
2. **Load Sharing & Trigonometric Vector Splitting (Basket & Multi-Leg Hitches):** Splitting cargo weight across two or more legs reduces vertical load per leg, *unless* outward leg inclination introduces horizontal tension multiplication ($1 / \sin\alpha$).

To standardize these geometric adjustments, **EN 1492-1/2** and **ASME B30.9** define a dimensionless **Hitch Mode Factor ($M$)**:

$$
\text{WLL}_{\text{effective}} = \text{WLL}_{\text{vertical}} \times M
$$

> **Verify Your Exact Lift Configuration:** Use our [Sling Capacity & Angle Calculator](/calculators/sling/) to calculate effective WLL across vertical, choker, parallel basket, angled basket, and multi-leg bridle setups.

## 2. Master Vertical, Choker & Basket Hitch Capacity Chart (1 t to 10 t) {#master-hitch-capacity-chart}

The master reference chart below applies standard **EN 1492-1 / EN 1492-2** mode factors across standard metric sling capacities from $1,000\text{ kg}$ (Violet) to $10,000\text{ kg}$ (Orange). Notice how a single $3,000\text{ kg}$ (Yellow) sling spans effective lifting capacities from $2,400\text{ kg}$ up to $6,000\text{ kg}$ purely depending on hitch geometry.

| Sling Color & Nominal Rating | Straight Vertical ($M = 1.0$) | Choker Hitch ($M = 0.8$, $\le 120^\circ$) | Parallel Basket ($M = 2.0$, $\beta \le 7^\circ$) | Angled Basket ($M = 1.4$, $7^\circ < \beta \le 45^\circ$) | Steep-Angle Basket ($M = 1.0$, $45^\circ < \beta \le 60^\circ$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Violet (1 t)** | **1,000 kg** | 800 kg | 2,000 kg | 1,400 kg | 1,000 kg |
| **Green (2 t)** | **2,000 kg** | 1,600 kg | 4,000 kg | 2,800 kg | 2,000 kg |
| **Yellow (3 t)** | **3,000 kg** | 2,400 kg | 6,000 kg | 4,200 kg | 3,000 kg |
| **Grey (4 t)** | **4,000 kg** | 3,200 kg | 8,000 kg | 5,600 kg | 4,000 kg |
| **Red (5 t)** | **5,000 kg** | 4,000 kg | 10,000 kg | 7,000 kg | 5,000 kg |
| **Brown (6 t)** | **6,000 kg** | 4,800 kg | 12,000 kg | 8,400 kg | 6,000 kg |
| **Blue (8 t)** | **8,000 kg** | 6,400 kg | 16,000 kg | 11,200 kg | 8,000 kg |
| **Orange (10 t)** | **10,000 kg** | 8,000 kg | 20,000 kg | 14,000 kg | 10,000 kg |

## 3. Choker Hitch Mechanics & Choke-Angle Derating (> 120°) {#choker-hitch-mechanics-and-choke-angle}

In a [choker hitch](/glossary/choker-hitch/), one eye or bight of the sling passes around the cargo and threads through the opposite eye (or a sliding metal choker hook), cinching tightly around the load as upward tension is applied. Because the sling grips the circumference, choker hitches prevent cylindrical pipes, steel bar bundles, and timber poles from sliding horizontally.

However, two strict geometric rules govern choker hitch capacity:

1. **Standard Choker Reduction ($M = 0.80$):** When the natural angle formed at the choke bight is **$120^\circ$ or less**, effective Working Load Limit is reduced by $20\%$ ($\text{WLL}_{\text{choker}} = 0.80 \times \text{WLL}_{\text{vertical}}$). Never allow the choke bight to bear onto a sewn eye splice or metal end fitting; the choke must always tighten against the flexible webbing or round-sling body.
2. **Wide Choke-Angle Derating ($> 120^\circ$):** When choking a large-diameter drum or wide bundle with a short sling, the angle at the choke point opens wider than $120^\circ$. Under **ASME B30.9** and **WSTDA** rigging standards, opening the choke angle beyond $120^\circ$ compounds bending stress and requires severe additional derating:

| Angle of Choke (Measured at Bight) | Choker Capacity Retention (% of Vertical WLL) | Effective Mode Factor ($M$) | Rigging Engineering Recommendation |
| :--- | :--- | :--- | :--- |
| **$120^\circ$ or less** (Normal Choke) | **80%** | **0.80** | Standard choker rating; inspect choke contact zone |
| **$121^\circ$ to $135^\circ$** | **65%** | **0.65** | Switch to a longer sling to tighten choke angle $\le 120^\circ$ |
| **$136^\circ$ to $160^\circ$** | **50%** | **0.50** | High slip and tearing risk; use longer sling or double-wrap |
| **Above $160^\circ$** | **Prohibited (0%)** | **0.00** | Unsafe geometry; sling will fail or slip off load |

**Double-Wrap Choker Tip:** For loose bundles of tubing, rebar, or smooth coated pipe, wrap the sling twice completely around the bundle before passing the eye through (a **double-wrap choker**). Double-wrapping provides $360^\circ$ friction contact around the bundle while maintaining the standard $0.80 \times \text{WLL}$ choker rating.

## 4. Basket Hitch Rules: Parallel Legs (2.0×) vs. Inclined Legs (1.4× / 1.0×) {#basket-hitch-vertical-vs-angled-rules}

In a [basket hitch (U-hitch)](/glossary/basket-hitch/), the sling passes underneath the cargo with both eyes placed onto the crane hook or spreader beam shackles. Because two vertical legs support the load from underneath, a basket hitch doubles straight-pull capacity—**subject to three mandatory geometric conditions**:

* **Parallel Leg Requirement ($\beta \le 7^\circ$):** Both legs rising from the cargo to the crane hook must hang parallel within $0^\circ\text{–}7^\circ$ of the vertical plumb line (horizontal angle $\alpha \ge 83^\circ$) to earn the full **$M = 2.0$** multiplier.
* **Inclined Basket Derating:** When both eyes of a single basket sling attach to one central crane hook above a wide load, the legs spread outward into an inclined V-shape. Under **EN 1492-1/2**, if the vertical leg angle $\beta$ falls between $7^\circ$ and $45^\circ$ (horizontal angle $45^\circ \le \alpha < 83^\circ$), the mode factor drops from $2.0$ to **$1.4$**. If the vertical leg angle reaches $45^\circ < \beta \le 60^\circ$ (horizontal angle $30^\circ \le \alpha < 45^\circ$), the mode factor drops all the way back to **$1.0$**—erasing the entire two-leg advantage.
* **Minimum Bend Radius ($D/d$ Ratio):** Cradling a sling around sharp square corners kinks outer load-bearing fibers and invalidates the $2.0\times$ rating. Always install corner protectors whenever edge radius is smaller than webbing thickness.

## 5. Multi-Leg Bridle Mode Factors (2-Leg, 3-Leg & 4-Leg Caps) {#multi-leg-bridle-mode-factors}

When assembling multi-leg bridles from master links and individual sling legs, riggers must apply standardized **EN 1492** and **ASME B30.9** multi-leg mode factors rather than multiplying single-leg WLL by the total number of legs:

| Hitch / Bridle Configuration | Vertical Angle $\beta = 0^\circ$ (Horizontal $\alpha = 90^\circ$) | Vertical Angle $0^\circ < \beta \le 45^\circ$ (Horizontal $45^\circ \le \alpha < 90^\circ$) | Vertical Angle $45^\circ < \beta \le 60^\circ$ (Horizontal $30^\circ \le \alpha < 45^\circ$) | Vertical Angle $\beta > 60^\circ$ (Horizontal $\alpha < 30^\circ$) |
| :--- | :--- | :--- | :--- | :--- |
| **Single Leg (Straight)** | $M = 1.0$ | — | — | — |
| **Single Choker ($\le 120^\circ$)** | $M = 0.8$ | — | — | — |
| **Basket Hitch (U-Hitch)** | $M = 2.0$ ($\beta \le 7^\circ$) | $M = 1.4$ | $M = 1.0$ | Prohibited |
| **2-Leg Bridle** | — | $M = 1.4$ | $M = 1.0$ | Prohibited |
| **3-Leg & 4-Leg Bridle** | — | **$M = 2.1$** | **$M = 1.5$** | Prohibited |

**Why 4-Leg Bridles Are Capped at $M = 2.1$:** On a rigid four-point steel frame or transformer, slight manufacturing tolerances in sling length leave three—or often just two—diagonal legs carrying nearly $100\%$ of the suspended weight while the remaining legs merely stabilize balance. Both EN 1492 and ASME B30.9 account for this statically indeterminate load sharing by capping 3- and 4-leg bridles at $M = 2.1$ (for $\beta \le 45^\circ$) and $M = 1.5$ (for $45^\circ < \beta \le 60^\circ$).

## 6. Worked Rigging Selection Examples: Pipes, Tanks & Steel Frames {#worked-rigging-selection-examples}

### Example 1: Lifting a 3,200 kg Steel Pipe Bundle Using Two Choker Hitches

A rigging crew must lift a $3,200\text{ kg}$ bundle of $6\text{ m}$ steel pipes using two spaced **double-wrap choker hitches** (choke angle verified $\le 120^\circ$, mode factor $M = 0.80$). Assume balanced weight distribution of $1,600\text{ kg}$ per choke sling:

* **Required Vertical Sling WLL per Leg:** $\text{WLL}_{\text{vertical}} \ge \frac{1,600\text{ kg}}{0.80} = 2,000\text{ kg}$.
* **Sling Selection:** Select two **Green (2,000 kg / 2 t)** EN 1492-2 round slings (effective choker capacity $= 2,000 \times 0.80 = 1,600\text{ kg}$ each; combined capacity $= 3,200\text{ kg}$). If the bundle center of gravity is offset, upgrade to **Yellow (3,000 kg / 3 t)** slings ($2,400\text{ kg}$ choker rating each) for dynamic margin.

### Example 2: Lifting a 7,000 kg Cylindrical Pressure Vessel Using Two Basket Hitches

A $7,000\text{ kg}$ cylindrical tank ($2.2\text{ m}$ diameter) is lifted using two **basket hitches** hung from a [spreader beam](/glossary/spreader-beam/) so that all four vertical basket legs hang parallel at $\beta = 0^\circ$ ($M = 2.0$). Each basket sling supports $3,500\text{ kg}$:

* **Required Vertical Sling WLL per Basket:** $\text{WLL}_{\text{vertical}} \ge \frac{3,500\text{ kg}}{2.00} = 1,750\text{ kg}$.
* **Sling Selection:** Two **Green (2,000 kg / 2 t)** EN 1492-1 webbing slings in parallel basket hitches provide $2 \times (2,000 \times 2.0) = 8,000\text{ kg}$ combined capacity (**PASS**).
* **What If No Spreader Beam Is Used?** If both basket hitches attach directly to a single crane hook and spread to a vertical leg angle of $\beta = 40^\circ$, the mode factor drops from $2.0$ to $1.4$. Each Green ($2,000\text{ kg}$) sling then provides only $2,000 \times 1.4 = 2,800\text{ kg}$ ($5,600\text{ kg}$ total—**FAIL** for a $7,000\text{ kg}$ tank), requiring an upgrade to **Yellow (3,000 kg / 3 t)** slings ($3,000 \times 1.4 \times 2 = 8,400\text{ kg}$).