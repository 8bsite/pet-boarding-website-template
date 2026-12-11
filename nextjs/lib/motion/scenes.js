// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:rooms
  motionKit.scene('rooms', () => {
    const section = document.getElementById('rooms');
    const rooms = [...section.querySelectorAll('.rm-room')];
    if (!rooms.length) throw new Error('rooms: no .rm-room panels');
    motionKit.measure(() => motionKit.set(section, { '--rooms-side': `${Math.min(...rooms.map(room => Math.min(room.offsetWidth, room.offsetHeight)))}px` }));
  });

  // scene-script:day
  motionKit.scene('day', () => {
    const section = document.getElementById('day');
    const rail = section.querySelector('.dy-rail');
    const track = section.querySelector('.dy-track');
    if (!rail || !track) throw new Error('day: no .dy-rail or .dy-track');
    motionKit.measure(() => motionKit.set(section, { '--day-travel': `${Math.max(0, track.scrollWidth - rail.clientWidth)}px` }));
  });
}
