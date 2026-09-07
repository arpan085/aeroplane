# Airplane Experience Redesign Prompt

Redesign the airplane lesson for a very young learner without making the science false.

The first screen must answer one question: "What makes the airplane go up?"

Rules:

- Put one large, clearly illustrated airplane in the first viewport.
- Make the airplane the primary button. Tapping it opens the lesson, not a hidden menu.
- Start with very short words: air, wing, push, up, go.
- Teach one idea at a time with a visible animation and a short sentence.
- Use progressive disclosure: child mode first, then a deeper explanation, then optional engineering detail.
- Show the causal chain visually: engine pushes air back -> airplane moves forward -> wing pushes air down -> airplane moves up.
- Use friendly labels and large touch targets. Never depend on hover.
- When a user changes a variable, show a visible before/after result and explain what changed.
- Every failure state must be educational: too little speed, too much angle, lost thrust, or extra weight should show what the airplane does and why.
- Use original SVG, CSS, and HTML animations. External sources may support fact checking, but copied diagrams, text, logos, and aircraft images are not allowed.
- Respect reduced motion, keyboard access, readable contrast, and mobile layouts.
- Keep the adult learning path available through a "Look closer" control.

## First-screen script

1. The child sees an airplane and the words "Tap the airplane."
2. Tapping opens a friendly flight story panel.
3. The story advances through four steps: air, wings, engine, balance.
4. Each step has one animation, one sentence, and one optional soundless interaction.
5. The last step leads to the full airplane explorer.

## Science guardrails

- Explain lift as a force made by the wing's interaction with moving air.
- Do not claim that air simply travels faster over the top because it has farther to go.
- Explain pressure and downward airflow as complementary views of the same interaction.
- Mark illustrative numbers as illustrative.
- Use NASA and FAA material for verification and list sources without copying their words.