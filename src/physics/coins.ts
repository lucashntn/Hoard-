import RAPIER from "@dimforge/rapier3d";
import { CHAMBER, MOUND, QUALITY, type QualityTier } from "../config/balance";
import { moundShape, type Coin, type World } from "../sim/world";

/** Pooled Rapier bodies for Loose Gold. The sim owns value and lifetime; Rapier owns motion. */
export class CoinPhysics {
  private world: RAPIER.World;
  private bodies = new Map<number, RAPIER.RigidBody>();
  private cap: number;
  private moundBody: RAPIER.RigidBody;
  readonly ready = true;

  private constructor(world: RAPIER.World, cap: number, moundBody: RAPIER.RigidBody) {
    this.world = world;
    this.cap = cap;
    this.moundBody = moundBody;
  }

  static async create(tier: QualityTier): Promise<CoinPhysics> {
    const init = (RAPIER as unknown as { init?: () => Promise<void> }).init;
    if (init) await init();
    const world = new RAPIER.World({ x: 0, y: -22, z: 0 });
    world.timestep = 1 / 60;
    // Floor.
    world.createCollider(RAPIER.ColliderDesc.cuboid(40, 0.2, 40).setTranslation(0, -0.2, 0));
    // Low south parapet so ordinary coins bounce instead of draining into the Coinfall.
    world.createCollider(RAPIER.ColliderDesc.cuboid(12, 0.45, 0.25).setTranslation(0, 0.45, CHAMBER.rz - 1.1));
    const mound = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(MOUND.x, 0.4, MOUND.z));
    world.createCollider(RAPIER.ColliderDesc.ball(3.2).setTranslation(0, 0.6, 0), mound);
    return new CoinPhysics(world, QUALITY[tier].physicsCoins, mound);
  }

  step(sim: World): void {
    const shape = moundShape(sim.core);
    this.moundBody.setTranslation({ x: MOUND.x, y: shape.height * 0.35, z: MOUND.z }, true);

    const live = new Set<number>();
    let active = 0;
    for (const coin of sim.coins) {
      if (!coin.alive) continue;
      live.add(coin.id);
      let body = this.bodies.get(coin.id);
      if (!body) {
        if (active >= this.cap) continue;
        body = this.spawn(coin);
      }
      active++;
      const t = body.translation();
      const v = body.linvel();
      coin.x = t.x;
      coin.y = t.y;
      coin.z = t.z;
      coin.vx = v.x;
      coin.vy = v.y;
      coin.vz = v.z;
    }
    for (const [id, body] of this.bodies) {
      if (!live.has(id)) {
        this.world.removeRigidBody(body);
        this.bodies.delete(id);
      }
    }
    this.world.step();
  }

  private spawn(coin: Coin): RAPIER.RigidBody {
    const body = this.world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(coin.x, Math.max(0.3, coin.y), coin.z)
        .setLinvel(coin.vx, coin.vy, coin.vz)
        .setCcdEnabled(true)
        .setLinearDamping(0.4),
    );
    const r = coin.value >= 25 ? 0.22 : 0.14;
    this.world.createCollider(RAPIER.ColliderDesc.ball(r).setRestitution(0.35).setFriction(0.6), body);
    this.bodies.set(coin.id, body);
    return body;
  }
}
