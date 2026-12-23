// Sphere-versus-AABB detection and response. Pure maths on plain {x,y,z} objects.

/**
 * Push a sphere body out of a box and correct its velocity.
 * @param {{position:{x:number,y:number,z:number}, velocity:{x:number,y:number,z:number}, radius:number}} body
 * @param {{min:{x:number,y:number,z:number}, max:{x:number,y:number,z:number}}} box
 * @param {number} restitution 0 = no bounce, 1 = perfect bounce
 * @returns {boolean} true if there was contact
 */
export function resolveSphereBox(body, box, restitution) {
  const p = body.position;
  const cx = Math.max(box.min.x, Math.min(p.x, box.max.x));
  const cy = Math.max(box.min.y, Math.min(p.y, box.max.y));
  const cz = Math.max(box.min.z, Math.min(p.z, box.max.z));
  let nx = p.x - cx;
  let ny = p.y - cy;
  let nz = p.z - cz;
  const dist = Math.hypot(nx, ny, nz);
  if (dist >= body.radius) return false;
  if (dist === 0) return false; // centre inside the box: prevented by small steps and a speed cap
  nx /= dist; ny /= dist; nz /= dist;
  const push = body.radius - dist;
  p.x += nx * push; p.y += ny * push; p.z += nz * push;
  const v = body.velocity;
  const vn = v.x * nx + v.y * ny + v.z * nz;
  if (vn < 0) {
    const k = -(1 + restitution) * vn;
    v.x += nx * k; v.y += ny * k; v.z += nz * k;
  }
  return true;
}

export function boxForCell(cell, tile, height) {
  const h = tile / 2;
  return { min: { x: cell.x - h, y: 0, z: cell.z - h }, max: { x: cell.x + h, y: height, z: cell.z + h } };
}
