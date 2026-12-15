'use strict';
(() => {
  const V = Valley;
  const key = 'windmill-valley.checkpoint.v1';
  // Only the existing safe standing points can be restored. The flag has no spawn.
  const points = [
    ['forest','slope',288,483,'商店',0], ['forest','high',768,325,'水晶高台',2],
    ['forest','bank',1800,530,'晶矿入口',5], ['forest','bank',1900,530,'晶矿入口',5],
    ['cave','entry',177,305,'晶洞入口',6], ['cave','exit',1050,311,'晶洞出口',6],
    ['summit','shore',164,645,'瀑布浮岛',7]
  ].map(([room,ground,x,y,name,node]) => ({room,ground,x,y,name,node}));
  const inRange = (n, min, max) => Number.isFinite(n) && n >= min && n <= max;
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (!data || data.version !== 1 || !Number.isInteger(data.point) || !points[data.point]) return;
      if (!Number.isInteger(data.hearts) || !inRange(data.hearts,0,3) ||
          !Number.isInteger(data.coins) || data.coins < 0 || !inRange(data.time,0,Number.MAX_VALUE) ||
          !inRange(data.boxX,359,934) || !inRange(data.power,0,1) || !inRange(data.pressure,0,1) ||
          !inRange(data.monster.hp,0,2) || !Number.isFinite(data.monster.x) ||
          ![data.visited,data.taught,data.collected,data.coinDrops].every(Array.isArray) ||
          !data.collected.every(id => Number.isInteger(id) && V.crystals[id]) ||
          !data.coinDrops.every(coin => Number.isFinite(coin.x) && Number.isFinite(coin.y))) return;
      if (![data.cameThroughCave,data.gateOpen,data.crateBroken,data.done,data.monster.alive].every(value => typeof value === 'boolean') ||
          ![-1,1].includes(data.monster.direction) || !Number.isFinite(data.monster.y) ||
          !Number.isFinite(data.monster.flash) || (data.balloonAge !== null && !Number.isFinite(data.balloonAge)) ||
          new Set(data.collected).size !== data.collected.length) return;
      if ((data.cameThroughCave || data.point >= 5) && (!data.gateOpen || data.power < 1)) return;
      if (data.point === 6 && !data.cameThroughCave) return;
      if (data.point >= 4 && !data.visited.includes('cave')) return;
      return data;
    } catch { return; }
  }
  class Checkpoints {
    constructor() { this.saved = read(); }
    save(level) {
      const cp = level.checkpoint;
      const point = points.findIndex(p => p.room === cp.room && p.ground === cp.ground && p.x === cp.x);
      if (point < 0) return;
      const {time,coins,hearts,crateBroken,boxX,pressure,power,gateOpen,cameThroughCave,balloonAge,done} = level;
      this.saved = {
        version:1, point, time, coins, hearts, crateBroken, boxX, pressure, power, gateOpen,
        cameThroughCave, balloonAge, done, facing:level.hero.facing, monster:{...level.monster},
        collected:[...level.collected], coinDrops:level.coinDrops.map(coin => ({...coin})),
        taught:[...level.taught], visited:[...level.visited]
      };
      try { localStorage.setItem(key, JSON.stringify(this.saved)); }
      catch { /* File viewers may only allow an in-memory checkpoint. */ }
    }
    unlocked(index) {
      if (index === 0) return true;
      const s = this.saved;
      if (!s?.visited.includes('cave')) return false;
      if (index === 1) return true;
      return index === 2 && s.cameThroughCave && s.gateOpen && s.power === 1;
    }
    restore(level, chapter) {
      const s = this.saved;
      if (!s || (chapter !== undefined && !this.unlocked(chapter))) return false;
      const cp = points[chapter === undefined ? s.point : [0,4,6][chapter]];
      level.reset();
      for (const name of ['time','coins','hearts','crateBroken','boxX','pressure','power','gateOpen','cameThroughCave','balloonAge']) {
        level[name] = s[name];
      }
      level.monster = {...s.monster};
      level.coinDrops = s.coinDrops.map(coin => ({...coin}));
      for (const name of ['collected','visited','taught']) level[name] = new Set(s[name]);
      level.node = cp.node;
      level.checkpoint = {...cp};
      level.place(cp.room,cp.x,cp.y,cp.ground);
      level.hero.facing = chapter === undefined && s.facing === -1 ? -1 : 1;
      if (s.hearts === 0) { level.failed = true; level.retry(); }
      return true;
    }
  }
  V.Checkpoints = Checkpoints;
})();
