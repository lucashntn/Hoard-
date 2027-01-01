import { currentTier, type World } from "../sim/world";
import { STARTER_ARTIFACTS } from "../sim/artifacts";

export class Hud {
  root: HTMLElement;
  onBuy: ((index: number) => void) | null = null;
  onStartNight: (() => void) | null = null;
  onResume: (() => void) | null = null;
  onMute: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
    root.innerHTML = `
      <div class="hoard-bar">
        <div class="gold" id="goldLabel">350 GOLD</div>
        <div class="meta" id="tierLabel">TIER 2 · WHELP · NIGHT 1 / 7</div>
        <div class="meter"><i id="meterFill"></i>
          <b style="left:5%"></b><b style="left:17%"></b><b style="left:43%"></b><b style="left:100%"></b>
        </div>
      </div>
      <div class="alert" id="alert"></div>
      <div class="callout" id="callout"></div>
      <div class="hotbar" id="hotbar">
        <div class="slot" data-slot="claw"><strong>CLAW</strong><span>LMB · FREE</span></div>
        <div class="slot" data-slot="tail"><strong>SWEEP</strong><span>RMB · 15g</span></div>
        <div class="slot" data-slot="breath"><strong>BREATH</strong><span>Q · 12g/s</span></div>
        <div class="slot" data-slot="dive"><strong>DIVE</strong><span>SPACE · 20g</span></div>
        <div class="slot" data-slot="slam"><strong>SLAM</strong><span>E · 40g</span></div>
        <div class="slot" data-slot="greed"><strong>GREED</strong><span>F · FREE</span></div>
      </div>
      <div class="artifacts" id="artifacts"></div>
      <div class="float-layer" id="floats"></div>
      <div class="touch">
        <div class="stick" id="stick"><div class="knob" id="knob"></div></div>
        <div class="arc">
          <button class="tbtn" data-act="claw" style="width:84px;height:84px;right:18px;bottom:18px;">CLAW<small>FREE</small></button>
          <button class="tbtn" data-act="slam" style="width:68px;height:68px;right:112px;bottom:28px;">SLAM<small>40g</small></button>
          <button class="tbtn" data-act="breath" style="width:64px;height:64px;right:28px;bottom:112px;">BREATH<small>HOLD</small></button>
          <button class="tbtn" data-act="tail" style="width:60px;height:60px;right:108px;bottom:108px;">SWEEP<small>15g</small></button>
          <button class="tbtn" data-act="dive" style="width:60px;height:60px;right:168px;bottom:78px;">DIVE<small>20g</small></button>
          <button class="tbtn" data-act="greed" style="width:60px;height:60px;right:150px;bottom:150px;">GREED<small>HOLD</small></button>
        </div>
      </div>
      <button class="pause-btn" id="pauseBtn" aria-label="Pause">II</button>
      <div class="panel" id="dayPanel">
        <h2 id="dayTitle">DAWN</h2>
        <p id="dayCopy"></p>
        <div class="cards" id="cards"></div>
        <p class="warn" id="tierWarn"></p>
        <div class="row">
          <button class="act" id="startNightBtn">START NEXT NIGHT</button>
        </div>
      </div>
      <div class="panel" id="pausePanel">
        <h2>PAUSED</h2>
        <div class="row">
          <button class="act" id="resumeBtn">RESUME</button>
          <button class="act" id="muteBtn">MUTE</button>
        </div>
        <p>WASD move · mouse aim · LMB claw · RMB sweep · Q breath · Space dive · E slam · F greed</p>
      </div>
      <div class="panel" id="endPanel">
        <h1 id="endTitle">HOARD</h1>
        <p id="endCopy"></p>
      </div>
    `;
    root.querySelector("#startNightBtn")?.addEventListener("click", () => this.onStartNight?.());
    root.querySelector("#resumeBtn")?.addEventListener("click", () => this.onResume?.());
    root.querySelector("#muteBtn")?.addEventListener("click", () => this.onMute?.());
    root.querySelector("#pauseBtn")?.addEventListener("click", () => this.onResume?.());
  }

  setTouch(on: boolean): void {
    document.body.classList.toggle("touch-ui", on);
  }

  update(world: World, project: (x: number, y: number, z: number) => { x: number; y: number } | null): void {
    const tier = currentTier(world);
    const gold = Math.round(world.core);
    setText("goldLabel", `${gold.toLocaleString()} GOLD`);
    setText("tierLabel", `TIER ${tier.id} · ${tier.name.toUpperCase()} · NIGHT ${world.night} / 7`);
    const fill = document.getElementById("meterFill");
    if (fill) fill.style.width = `${Math.min(100, (gold / 3500) * 100)}%`;

    const fleeing = world.enemies.filter((e) => e.alive && e.kind === "pilferer" && e.state === "flee" && e.sack > 0);
    const alert = document.getElementById("alert");
    if (alert) {
      alert.classList.toggle("show", fleeing.length > 0);
      alert.textContent = fleeing.length ? `${fleeing.length} THIEF${fleeing.length > 1 ? "VES" : ""} FLEEING · ${Math.round(fleeing[0]!.sack)}g` : "";
    }
    const call = document.getElementById("callout");
    if (call) {
      call.textContent = world.calloutT > 0 ? world.callout : "";
      call.classList.toggle("show", world.calloutT > 0);
    }

    const arts = document.getElementById("artifacts");
    if (arts) {
      arts.innerHTML = world.pedestals.map((id) => {
        const def = STARTER_ARTIFACTS.find((a) => a.id === id);
        return `<div class="gem" title="${def?.name ?? "Empty pedestal"}">${def ? def.tag.slice(0, 2) : "·"}</div>`;
      }).join("");
    }

    const floats = document.getElementById("floats");
    if (floats) {
      floats.innerHTML = "";
      for (const f of world.floaters) {
        const p = project(f.x, 2.2, f.z);
        if (!p) continue;
        const el = document.createElement("div");
        el.className = "floater";
        el.style.left = `${p.x}px`;
        el.style.top = `${p.y}px`;
        el.style.color = f.color;
        el.style.opacity = String(Math.min(1, f.life * 2));
        el.textContent = f.text;
        floats.appendChild(el);
      }
    }

    const day = document.getElementById("dayPanel");
    const showDay = world.phase === "day";
    day?.classList.toggle("show", showDay);
    if (showDay) this.renderDay(world);

    document.getElementById("pausePanel")?.classList.toggle("show", world.paused);
    const end = document.getElementById("endPanel");
    const ended = world.phase === "slice" || world.phase === "defeat";
    end?.classList.toggle("show", ended);
    if (ended) {
      setText("endTitle", world.phase === "defeat" ? "THE HOARD FALLS" : "NIGHT 2 CLEARED");
      setText("endCopy", `Peak hoard ${Math.round(world.peak)}g · Reclaimed ${Math.round(world.reclaimed)}g · Stolen ${Math.round(world.stolen)}g · Statues shattered ${world.shattered}. Nights 3–7 are the next build.`);
    }

    const hotbar = document.getElementById("hotbar");
    if (hotbar) hotbar.style.opacity = world.phase === "night" ? "1" : "0.35";
  }

  private renderDay(world: World): void {
    setText("dayTitle", world.draft ? "FIRST RELIC" : "HOARD MANAGEMENT");
    setText("dayCopy", world.draft
      ? "Pick one free starter artifact. Later purchases spend Core Hoard and shrink you."
      : "Spending gold shrinks the dragon. Keep a tier if you can.");
    const cards = document.getElementById("cards");
    if (!cards) return;
    cards.innerHTML = "";
    world.offers.forEach((offer, i) => {
      const btn = document.createElement("button");
      btn.className = "card";
      const price = world.draft ? "FREE" : `${offer.cost}g`;
      btn.innerHTML = `<small>${offer.tag}</small><b>${offer.name}</b><div>${offer.blurb}</div><div>${price}</div>`;
      btn.addEventListener("click", () => this.onBuy?.(i));
      cards.appendChild(btn);
    });
    const warn = document.getElementById("tierWarn");
    if (warn) warn.textContent = world.core < 220 ? "Warning: a purchase could drop you to Hatchling." : "";
  }
}

function setText(id: string, text: string): void {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}
