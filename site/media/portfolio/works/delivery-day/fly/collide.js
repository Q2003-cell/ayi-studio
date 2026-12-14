import { heightAt } from './terrain.js';
// Close-set houses use the height grid. Passages keep their own ceilings.
const CELL=2, N=1300, X0=-1300,Z0=-1400;
export class Field {
  constructor(){ this.top=new Float32Array(N*N); this.slabs=[]; }
  circle(x,z,r,top){
    const i0=Math.floor((x-r-X0)/CELL),i1=Math.floor((x+r-X0)/CELL);
    const j0=Math.floor((z-r-Z0)/CELL),j1=Math.floor((z+r-Z0)/CELL);
    for(let j=j0;j<=j1;j++) for(let i=i0;i<=i1;i++){
      if(i<0||j<0||i>=N||j>=N)continue;
      if((X0+(i+.5)*CELL-x)**2+(Z0+(j+.5)*CELL-z)**2>(r+1.35)**2)continue;
      const k=j*N+i; this.top[k]=Math.max(this.top[k],top);
    }
  }
  slab(minx,maxx,miny,maxy,minz,maxz){this.slabs.push({minx,maxx,miny,maxy,minz,maxz});}
  floorAt(x,z){
    const i=Math.floor((x-X0)/CELL),j=Math.floor((z-Z0)/CELL);
    return Math.max(heightAt(x,z),i>=0&&j>=0&&i<N&&j<N?this.top[j*N+i]:0);
  }
  slabPush(x,y,z,pad){
    let above=-Infinity,below=Infinity;
    for(const b of this.slabs){
      if(x<b.minx-pad||x>b.maxx+pad||z<b.minz-pad||z>b.maxz+pad)continue;
      if(y<b.miny-pad||y>b.maxy+pad)continue;
      above=Math.max(above,b.maxy+pad);below=Math.min(below,b.miny-pad);
    }
    if(above===-Infinity)return 0;
    return above-y<y-below||below<this.floorAt(x,z)+2.8?above-y:below-y;
  }
  blocked(x,y,z){return y<this.floorAt(x,z)+.85||!!this.slabPush(x,y,z,.65);}
}
