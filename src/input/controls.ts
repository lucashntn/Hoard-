import type { InputFrame } from "../sim/world";
import { emptyInput } from "../sim/world";

export class Controls {
  readonly frame: InputFrame = emptyInput();
  aimNdc = { x: 0, y: 0 };
  usingTouch = false;
  pausePressed = false;
  private keys = new Set<string>();
  private mouseDown = new Set<number>();
  private prevClaw = false;
  private prevPause = false;
  private clawLatch = false;
  private confirmLatch = false;
  private stick = { x: 0, y: 0, active: false, id: -1, ox: 0, oy: 0 };
  private touchButtons = new Set<string>();
  private canvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    window.addEventListener("keydown", (e) => {
      this.keys.add(e.code);
      if (["Space", "Tab"].includes(e.code)) e.preventDefault();
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.code));
    canvas.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch") this.usingTouch = true;
      this.mouseDown.add(e.button);
      if (e.button === 0) {
        this.clawLatch = true;
        this.confirmLatch = true;
      }
      this.aimFromEvent(e);
    });
    window.addEventListener("pointerup", (e) => this.mouseDown.delete(e.button));
    canvas.addEventListener("pointermove", (e) => this.aimFromEvent(e));
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
    this.bindTouch();
  }

  private aimFromEvent(e: PointerEvent): void {
    const r = this.canvas.getBoundingClientRect();
    this.aimNdc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    this.aimNdc.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
  }

  private bindTouch(): void {
    const stick = document.getElementById("stick");
    const knob = document.getElementById("knob");
    if (!stick || !knob) return;
    const setKnob = (x: number, y: number) => {
      knob.style.left = `${37 + x * 36}px`;
      knob.style.top = `${37 + y * 36}px`;
    };
    stick.addEventListener("pointerdown", (e) => {
      this.usingTouch = true;
      this.stick.active = true;
      this.stick.id = e.pointerId;
      const r = stick.getBoundingClientRect();
      this.stick.ox = r.left + r.width / 2;
      this.stick.oy = r.top + r.height / 2;
      stick.setPointerCapture(e.pointerId);
    });
    stick.addEventListener("pointermove", (e) => {
      if (!this.stick.active || e.pointerId !== this.stick.id) return;
      let x = (e.clientX - this.stick.ox) / 48;
      let y = (e.clientY - this.stick.oy) / 48;
      const m = Math.hypot(x, y);
      if (m > 1) { x /= m; y /= m; }
      this.stick.x = x;
      this.stick.y = y;
      setKnob(x, y);
    });
    const end = (e: PointerEvent) => {
      if (e.pointerId !== this.stick.id) return;
      this.stick.active = false;
      this.stick.x = 0;
      this.stick.y = 0;
      setKnob(0, 0);
    };
    stick.addEventListener("pointerup", end);
    stick.addEventListener("pointercancel", end);

    document.querySelectorAll<HTMLElement>("[data-act]").forEach((btn) => {
      const act = btn.dataset.act!;
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        this.usingTouch = true;
        this.touchButtons.add(act);
        if (act === "claw") this.confirmLatch = true;
      });
      const clear = () => this.touchButtons.delete(act);
      btn.addEventListener("pointerup", clear);
      btn.addEventListener("pointercancel", clear);
      btn.addEventListener("pointerleave", clear);
    });
  }

  sample(): InputFrame {
    const f = this.frame;
    const k = this.keys;
    let mx = 0;
    let mz = 0;
    if (k.has("KeyA") || k.has("ArrowLeft")) mx -= 1;
    if (k.has("KeyD") || k.has("ArrowRight")) mx += 1;
    if (k.has("KeyW") || k.has("ArrowUp")) mz -= 1;
    if (k.has("KeyS") || k.has("ArrowDown")) mz += 1;
    if (this.stick.active) {
      mx = this.stick.x;
      mz = this.stick.y;
    }
    const pad = navigator.getGamepads?.()[0];
    if (pad) {
      if (Math.hypot(pad.axes[0] ?? 0, pad.axes[1] ?? 0) > 0.18) {
        mx = pad.axes[0] ?? 0;
        mz = pad.axes[1] ?? 0;
      }
    }
    f.moveX = mx;
    f.moveZ = mz;
    const claw = this.mouseDown.has(0) || this.clawLatch || this.touchButtons.has("claw") || !!pad?.buttons[2]?.pressed;
    f.claw = claw;
    f.clawPressed = claw && !this.prevClaw;
    this.prevClaw = claw;
    this.clawLatch = false;
    f.tail = this.mouseDown.has(2) || this.touchButtons.has("tail") || !!pad?.buttons[1]?.pressed;
    f.breath = k.has("KeyQ") || k.has("ShiftLeft") || k.has("ShiftRight") || this.touchButtons.has("breath") || (pad?.buttons[7]?.value ?? 0) > 0.4;
    f.dive = k.has("Space") || this.touchButtons.has("dive") || !!pad?.buttons[0]?.pressed;
    f.slam = k.has("KeyE") || this.touchButtons.has("slam") || !!pad?.buttons[3]?.pressed;
    f.greed = k.has("KeyF") || k.has("KeyR") || this.touchButtons.has("greed") || (pad?.buttons[6]?.value ?? 0) > 0.4;
    f.confirm = claw || this.confirmLatch || k.has("Enter") || k.has("Space");
    this.confirmLatch = false;
    const pause = k.has("Escape") || !!pad?.buttons[9]?.pressed;
    this.pausePressed = pause && !this.prevPause;
    this.prevPause = pause;
    f.pause = pause;
    // Edge-trigger dive/slam/tail so holding does not retrigger every frame.
    f.dive = this.edge("dive", f.dive);
    f.slam = this.edge("slam", f.slam);
    f.tail = this.edge("tail", f.tail);
    return f;
  }

  private held = new Set<string>();
  private edge(name: string, down: boolean): boolean {
    const was = this.held.has(name);
    if (down) this.held.add(name);
    else this.held.delete(name);
    return down && !was;
  }
}
