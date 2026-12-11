
/*
  GFnU — Knowledge Field

  Receives written artifacts and accommodates
  them through the shared scrapbook and
  orientation architectures.
*/

(() => {

  const field = document.querySelector(".knowledge-field");

  if (!field) return;

  const collection = field.querySelector(".scrapbook");

  if (!collection) return;

  const orientation = window.GFnUOrientation;

  if (!orientation) {
    console.error("Shared orientation component unavailable.");
    return;
  }

  const coordinator = createArtifactCoordinator(collection);


  // Orient the collection.

  function orientCollection(slots) {

    const objects = slots.map(slot => {

      const positions = orientation.readOrientation(slot);

      const span = Number(
        getComputedStyle(slot)
          .getPropertyValue("--artifact-column-span")
          .trim()
      );

      return {
        slot,
        positions,
        span
      };

    });

    // For now, retain spherical placement.
    // Planar orientation is available independently.

    objects.sort((a, b) =>
      a.positions.spherical.y - b.positions.spherical.y ||
      a.positions.spherical.x - b.positions.spherical.x
    );

    objects.forEach((object, index) => {

      const { slot, positions, span } = object;

      slot.style.order = index;

      const placement = orientation.gridPlacement(
        positions.spherical,
        span
      );

      if (placement) {

        slot.style.setProperty(
          "--artifact-column",
          placement.column
        );

      }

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
