# Lantern Drift: one-page design document

**Pitch.** Carry a lantern through dark arenas, gathering drifting sparks to keep your light alive, while shadow wisps roam. Read the wisps, choose your risks, and never feel cheated.

**Experience goal.** Calm tension: in a five-minute session, players take a deliberate risk near a wisp at least three times, and do not describe the game as frantic.

**Pillars.**
1. *Calm tension*: danger is visible and readable; the player sets the pace.
2. *Light is life*: light is score, health and the cost of the pulse ability.
3. *Readable at a glance*: every threat and pickup is identifiable by shape and motion, not colour alone.

**Core loop.** Read the arena, move to a spark, gather it (light rises), avoid or pulse wisps (pulse costs light), repeat until the arena's spark goal is met. Session loop: clear three arenas. No meta loop in this scope.

**Mechanics.**
| Verb | Rule (values in `src/tuning.js`) |
|---|---|
| Move | Acceleration 1400, drag 4.5, max speed 220 |
| Dash | 420 speed for 0.15 s, 0.6 s cooldown, 0.12 s input buffer |
| Pulse | Costs 8 light, wisps within 110 flee for 1.5 s, 1 s cooldown |
| Gather | Spark adds 6 light (max 100) |
| Drain | Light falls 1.2 per second; a wisp touch drains 18 and sends the wisp fleeing |

**Wisp behaviour (FSM).** wander -> chase on sensing the lantern (150 px); chase begins with a 0.6 s telegraph (stops, grows spikes, rising panned tone); chase -> wander beyond 220 px; wander or chase -> flee when pulsed or after touching; flee -> wander after 1.5 s.

**Arenas (data in `src/arenas.js`).** 1 *Quiet Hollow*: one wisp far from the start (introduce). 2 *Spark Lane*: sparks on two wisps' patrol areas (test). 3 *Crossing Winds*: three wisps and a narrow middle (combine). Goals 8, 10, 12 sparks; chase speed 130, 150, 165.

**Invariants.** Chase speed below lantern max speed; dash buffer below dash cooldown; lose radius above sense radius; start light not above max; a full field of sparks can recover a touch.

**Accessibility.** Remapping with conflict swap; reduced motion; reduce flashing; shake scale; high contrast; captions for informative sounds; assist game speed; keyboard-only menus with visible focus.

**Telemetry (local only).** Arena start, won and lost; wisp touches; sparks gathered; pulses; dashes; settings changes. Each entry: type, step, arena id, light. Viewable and clearable in the Telemetry log screen; can be switched off.

**Questions for the first playtest.** Do players read the charge telegraph in time? Do they use the pulse deliberately or in panic? Is arena 3 a step up without feeling unfair?
