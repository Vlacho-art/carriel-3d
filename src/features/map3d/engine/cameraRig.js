/** Cámara orbital propia: un estado actual que se acerca suavemente al estado pedido. */
export const LIMITS = { minDistance: 14, maxZoomOut: 1.35, minTilt: 0.42, maxTilt: 1.48 };
export const HOME_TILT = (52 * Math.PI) / 180;
const SMOOTHING = 90; // ms; cada ~90 ms se recorre el 63 % de lo que falta
const KEYS = ['x', 'z', 'distance', 'azimuth', 'tilt'];

const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

export function createRig({ width, depth, instant = false }) {
  let home = { x: 0, z: 0, distance: width * 2, azimuth: 0, tilt: HOME_TILT };
  const goal = { ...home };
  const current = { ...home };
  let touched = false;

  const apply = (change) => {
    Object.assign(goal, change);
    goal.x = clamp(goal.x, -width / 2, width / 2);
    goal.z = clamp(goal.z, -depth / 2, depth / 2);
    goal.distance = clamp(goal.distance, LIMITS.minDistance, home.distance * LIMITS.maxZoomOut);
    goal.tilt = clamp(goal.tilt, LIMITS.minTilt, LIMITS.maxTilt);
    if (instant) Object.assign(current, goal);
  };
  const move = (change) => {
    touched = true;
    apply(change);
  };

  return {
    current,
    goal,
    /** La vista inicial cambia con el tamaño; no mueve a quien ya navegó. */
    setHome(distance, z) {
      home = { ...home, distance, z };
      if (touched) return;
      apply(home);
      Object.assign(current, goal);
    },
    rotate: (azimuth, tilt = 0) =>
      move({ azimuth: goal.azimuth + azimuth, tilt: goal.tilt + tilt }),
    zoom: (factor) => move({ distance: goal.distance * factor }),
    /** Desplaza el suelo según hacia dónde mira la cámara. */
    pan(right, forward) {
      const sin = Math.sin(goal.azimuth);
      const cos = Math.cos(goal.azimuth);
      move({ x: goal.x + right * cos - forward * sin, z: goal.z - right * sin - forward * cos });
    },
    flyTo: (x, z, distance = goal.distance) => move({ x, z, distance }),
    reset() {
      touched = false;
      // Vuelve por el giro más corto.
      const turns = Math.round(current.azimuth / (2 * Math.PI));
      current.azimuth -= turns * 2 * Math.PI;
      apply(home);
    },
    /** Avanza `elapsed` ms. Devuelve true mientras falte movimiento. */
    step(elapsed) {
      const share = 1 - Math.exp(-elapsed / SMOOTHING);
      let moving = false;
      KEYS.forEach((key) => {
        const left = goal[key] - current[key];
        if (Math.abs(left) < 0.001) current[key] = goal[key];
        else {
          current[key] += left * share;
          moving = true;
        }
      });
      return moving;
    },
    place(camera) {
      const { x, z, distance, azimuth, tilt } = current;
      const ground = distance * Math.cos(tilt);
      camera.position.set(
        x + ground * Math.sin(azimuth),
        distance * Math.sin(tilt),
        z + ground * Math.cos(azimuth),
      );
      camera.lookAt(x, 0, z);
    },
  };
}
