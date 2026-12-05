// Mutable, render-free state shared between the DOM controls and the 3D loop.
export const input = {
  keys: new Set(),
  joy: { x: 0, y: 0 }, // touch joystick: x right, y forward (-1..1)
  pad: { x: 0, y: 0 }, // on-screen D-pad
  turn: 0, // on-screen turn buttons: -1 left, 1 right
  run: false, // RUN toggle on the console
  yaw: 0,
  pitch: 0.24,
  enabled: false,
  // set by the Office shell, used by the gamepad
  onView: null,
  onClose: null,
};

export const player = { x: 0, z: 18, yaw: 0, heading: Math.PI };

export function resetInput() {
  input.keys.clear();
  input.joy.x = input.joy.y = 0;
  input.pad.x = input.pad.y = 0;
  input.turn = 0;
}
