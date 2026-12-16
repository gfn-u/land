
/*
  GFnU — ARTIFACT ORIENTATION

  Two complementary layers of orientation:
  the planar structure of relational axes,
  and the spherical structure of knowledge.

  Orientation informs arrangement,
  without prescribing size or scale.
*/

(function () {

  // PLANAR STRUCTURE

  const plane = {

    axes: {
      horizontal: {
        negative: "contraction",
        positive: "expansion"
      },

      vertical: {
        negative: "differentiation",
        positive: "integration"
      }
    },

    quadrants: {
      I:   { x: 0.25, y: 0.25 },
      IT:  { x: 0.75, y: 0.25 },
      WE:  { x: 0.25, y: 0.75 },
      ITS: { x: 0.75, y: 0.75 }
    }

  };


  // SPHERICAL STRUCTURE

  const spheres = {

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


  // SHARED UTILITIES

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function axisValue(value) {

    const number = Number(value);

    return Number.isFinite(number)
      ? clamp(number, -1, 1)
      : 0;

  }


  // PLANAR ORIENTATION

  function planarPosition(orientation = {}) {

    const horizontal = axisValue(
      orientation.contractionExpansion
    );

    const vertical = axisValue(
      orientation.differentiationIntegration
    );

    return {
      x: (horizontal + 1) / 2,
      y: (vertical + 1) / 2
    };

  }


  // SPHERICAL ORIENTATION

  function sphericalPosition(affinities = {}) {

    let x = 0;
    let y = 0;
    let total = 0;

    for (const [name, anchor] of Object.entries(spheres)) {

      const weight = Number(affinities[name] ?? 0);

      if (!Number.isFinite(weight) || weight <= 0) continue;

      x += anchor.x * weight;
      y += anchor.y * weight;
      total += weight;

    }

    if (total === 0) {
      return { x: 0.50, y: 0.50 };
    }

    return {
      x: x / total,
      y: y / total
    };

  }


  // READ BOTH LAYERS OF AN OBJECT

function readOrientation(element) {

    const artifact = element.matches("[data-orientation]")
      ? element
      : element.querySelector("[data-orientation]");

    const data = artifact
      ? artifact.dataset
      : element.dataset;
  
    const planar = {

      contractionExpansion:
        data.contractionExpansion,

      differentiationIntegration:
        data.differentiationIntegration

    };

    const spherical = {

      making: data.making,
      relating: data.relating,
      understanding: data.understanding

    };

    return {

      planar: planarPosition(planar),

      spherical: sphericalPosition(spherical)

    };

  }

  // COMBINED ORIENTATION

function combinedPosition(positions, balance = 0.5) {

  const influence = clamp(balance, 0, 1);

  return {

    x:
      positions.planar.x * (1 - influence) +
      positions.spherical.x * influence,

    y:
      positions.planar.y * (1 - influence) +
      positions.spherical.y * influence

  };

}

  // ACCOMMODATE A PREFERRED POSITION
  // WITHIN A SCRAPBOOK GRID

  function gridPlacement(position, span, columns = 12) {

    if (
      !Number.isInteger(columns) ||
      columns < 1 ||
      !Number.isInteger(span) ||
      span < 1 ||
      span > columns
    ) return null;

    const preferredStart = Math.round(
      position.x * columns - span / 2
    ) + 1;

    const start = clamp(
      preferredStart,
      1,
      columns - span + 1
    );

    return {
      start,
      span,
      column: `${start} / span ${span}`
    };

  }


 // MAKE THE SHARED ARCHITECTURE AVAILABLE

  window.GFnUOrientation = {

    plane,
    spheres,

    planarPosition,
    sphericalPosition,
    combinedPosition,

    readOrientation,
    gridPlacement

  };

})();
