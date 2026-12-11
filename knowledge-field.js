/* GFnU — Knowledge Field */

(() => {

  const field = document.querySelector(".knowledge-field");

  if (!field) return;

  // Underlying relational anchors.

  const anchors = {
    making: {
      x: 0.50,
      y: 0.28
    },

    relating: {
      x: 0.30,
      y: 0.65
    },

    understanding: {
      x: 0.70,
      y: 0.65
    }
  };

  // Determine a preferred position
  // through proportional affinities.

  function preferredPosition(affinities = {}) {

    let x = 0;
    let y = 0;
    let total = 0;

    for (const [name, anchor] of Object.entries(anchors)) {

      const weight = Number(affinities[name] ?? 0);

      if (!Number.isFinite(weight) || weight <= 0) continue;

      x += anchor.x * weight;
      y += anchor.y * weight;

      total += weight;
    }

    if (total === 0) {
      return {
        x: 0.50,
        y: 0.50
      };
    }

    return {
      x: x / total,
      y: y / total
    };
  }

  // Translate relational coordinates
  // into the dimensions of the current field.

  function spatialPosition(affinities) {

    const position = preferredPosition(affinities);

    return {
      x: position.x * field.clientWidth,
      y: position.y * field.clientHeight
    };
  }

  // Make the relational architecture available
  // to future knowledge objects.

  window.GFnUKnowledgeField = {
    anchors,
    preferredPosition,
    spatialPosition
  };
// Inhabit the field.

const coordinator = createArtifactCoordinator(field);

function inhabitField() {

  const slots = field.querySelectorAll(
    ".knowledge-slot[data-artifact]"
  );

  slots.forEach(slot => {

    const affinities = {
      making: slot.dataset.making,
      relating: slot.dataset.relating,
      understanding: slot.dataset.understanding
    };

    const position = preferredPosition(affinities);

    slot.style.setProperty(
      "--object-x",
      `${position.x * 100}%`
    );

    slot.style.setProperty(
      "--object-y",
      `${position.y * 100}%`
    );

    coordinator.register(slot);

  });

}

document.addEventListener(
  "artifacts:ready",
  inhabitField,
  { once: true }
);

// Observe changes in the state of the field.

let expandedSlot = null;

const observer = new MutationObserver(() => {

  const current = field.querySelector(
    ".knowledge-slot.is-expanded"
  );

  if (current === expandedSlot) return;

  const previous = expandedSlot;

  expandedSlot = current;

  field.classList.toggle(
    "has-expanded-artifact",
    Boolean(current)
  );

  requestAnimationFrame(() => {

    if (current) {

      current.scrollIntoView({
        behavior: "instant",
        block: "start"
      });

    } else if (previous) {

      previous.scrollIntoView({
        behavior: "instant",
        block: "center"
      });

    }

  });

});

observer.observe(field, {
  subtree: true,
  attributes: true,
  attributeFilter: ["class"]
});
})();
