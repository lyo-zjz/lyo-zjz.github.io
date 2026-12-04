// The catalogue has its own scrollport. Keyboard pan/resize belongs to the
// overlay, not to catalogue selection or the artwork's available height.
export class DemoViewport {
  constructor(main, onLayout) {
    this.main = main;
    this.onLayout = onLayout;
    this.editing = false;
    this.heldHeight = null;
    this.width = document.documentElement.clientWidth;
    this.update = this.update.bind(this);
    window.addEventListener('resize', this.update);
    window.visualViewport?.addEventListener('resize', this.update);
    window.visualViewport?.addEventListener('scroll', this.update);
    this.update();
  }
  setEditing(open) {
    if (open && !this.editing) this.heldHeight = this.main.clientHeight;
    this.editing = open;
    this.update();
  }
  update() {
    const viewport = window.visualViewport;
    const root = document.documentElement;
    const width = root.clientWidth;
    const height = viewport?.height || root.clientHeight;
    // A real rotation/width change must reflow, even with the keyboard open.
    if (width !== this.width) {
      this.width = width;
      this.heldHeight = this.editing ? root.clientHeight : null;
    }
    // Blur precedes the keyboard's closing animation. Release only once its
    // viewport has returned, so the logo does not shrink for that last frame.
    if (!this.editing && height >= (this.heldHeight ?? height) - 1) this.heldHeight = null;
    const before = this.main.clientHeight;
    root.style.setProperty('--demo-height', `${this.heldHeight ?? height}px`);
    root.style.setProperty('--demo-top', `${viewport?.offsetTop || 0}px`);
    root.style.setProperty('--glass-viewport-width', `${viewport?.width || width}px`);
    root.style.setProperty('--glass-viewport-right', `${Math.max(0, innerWidth - (viewport?.offsetLeft || 0) - (viewport?.width || width))}px`);
    root.style.setProperty('--glass-keyboard-inset', `${Math.max(0, innerHeight - height - (viewport?.offsetTop || 0))}px`);
    if (this.main.clientHeight !== before) this.onLayout();
  }
}
