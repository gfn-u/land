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

  function inhabitField() {

    const slots = collection.querySelectorAll(
      ".scrapbook-slot[data-artifact]"
    );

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
