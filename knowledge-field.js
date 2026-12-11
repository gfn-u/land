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
 // Inhabit the field through the shared scrapbook.

  const collection = field.querySelector(".scrapbook");

  if (!collection) return;

  const coordinator = createArtifactCoordinator(collection);

   // Orient artifacts without altering their scale.

  function orientCollection(slots) {

    const columns = 12;

    const objects = slots.map(slot => {

      const affinities = {
        making: slot.dataset.making,
        relating: slot.dataset.relating,
        understanding: slot.dataset.understanding
      };

      const position = preferredPosition(affinities);

      const span = Number(
        getComputedStyle(slot)
          .getPropertyValue("--artifact-column-span")
          .trim()
      );

      return {
        slot,
        position,
        span
      };

    });

    // Establish vertical ordering.

    objects.sort((a, b) =>
      a.position.y - b.position.y ||
      a.position.x - b.position.x
    );

    objects.forEach((object, index) => {

      const { slot, position, span } = object;

      slot.style.order = index;

      // Preserve the artifact's allocated scale.

      if (
        !Number.isInteger(span) ||
        span < 1 ||
        span > columns
      ) return;

      // Find the nearest viable horizontal placement.

      const preferredStart = Math.round(
        position.x * columns - span / 2
      ) + 1;

      const start = Math.max(
        1,
        Math.min(
          columns - span + 1,
          preferredStart
        )
      );

      slot.style.setProperty(
        "--artifact-column",
        `${start} / span ${span}`
      );

    });

  }

  // Inhabit the field.

  function inhabitField() {

    const slots = [
      ...collection.querySelectorAll(
        ".scrapbook-slot[data-artifact]"
      )
    ];

    orientCollection(slots);

    slots.forEach(slot => {

      coordinator.register(slot);

    });

  }

  document.addEventListener(
    "artifacts:ready",
    inhabitField,
    { once: true }
  );

})();
