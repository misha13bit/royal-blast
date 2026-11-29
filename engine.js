export const SIZE = 8;
export const COLORS = 6;
export const SPECIALS = Object.freeze({ ROCKET: "rocket", BOMB: "bomb", COLOR: "color" });

export function makeRng(seed = 1) {
  let state = (Number(seed) >>> 0) || 1;
  return () => {
    state += 0x6D2B79F5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clone = board => board.map(row => row.map(tile => tile && ({...tile})));
const key = (r,c) => r * SIZE + c;
const coords = id => [Math.floor(id / SIZE), id % SIZE];
const same = (a,b) => !!a && !!b && a.color === b.color;
const inside = (r,c) => r >= 0 && r < SIZE && c >= 0 && c < SIZE;

export function findMatches(board) {
  const ids = new Set(), runs = [];
  for (let r=0;r<SIZE;r++) {
    let c=0;
    while(c<SIZE) {
      const color=board[r][c]?.color; let end=c+1;
      if (color == null) { c++; continue; }
      while(end<SIZE && board[r][end]?.color===color) end++;
      if(end-c>=3){const cells=[];for(let x=c;x<end;x++){ids.add(key(r,x));cells.push([r,x]);}runs.push({axis:"h",cells,length:end-c,color});}
      c=end;
    }
  }
  for (let c=0;c<SIZE;c++) {
    let r=0;
    while(r<SIZE) {
      const color=board[r][c]?.color; let end=r+1;
      if(color==null){r++;continue;}
      while(end<SIZE && board[end][c]?.color===color) end++;
      if(end-r>=3){const cells=[];for(let y=r;y<end;y++){ids.add(key(y,c));cells.push([y,c]);}runs.push({axis:"v",cells,length:end-r,color});}
      r=end;
    }
  }
  return { ids, runs };
}
function hasMatchAt(board,r,c) {
  const color=board[r][c]?.color;if(color==null)return false;
  let n=1;for(let x=c-1;x>=0&&board[r][x]?.color===color;x--)n++;for(let x=c+1;x<SIZE&&board[r][x]?.color===color;x++)n++;if(n>=3)return true;
  n=1;for(let y=r-1;y>=0&&board[y][c]?.color===color;y--)n++;for(let y=r+1;y<SIZE&&board[y][c]?.color===color;y++)n++;return n>=3;
}
export function hasLegalMove(board) {
  for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++)for(const [dr,dc] of [[0,1],[1,0]]) {
    const rr=r+dr,cc=c+dc;if(!inside(rr,cc))continue;
    const a=board[r][c],b=board[rr][cc];board[r][c]=b;board[rr][cc]=a;
    const legal=!!(a?.special||b?.special||hasMatchAt(board,r,c)||hasMatchAt(board,rr,cc));
    board[r][c]=a;board[rr][cc]=b;if(legal)return true;
  }
  return false;
}
export function createBoard(seed=1) {
  const rootRng=makeRng(seed);
  for(let attempt=0;attempt<80;attempt++){
    const rng=makeRng(Math.floor(rootRng()*0xffffffff)||1);
    const board=Array.from({length:SIZE},()=>Array(SIZE).fill(null));
    for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++){
      let color,tries=0;
      do{color=Math.floor(rng()*COLORS);tries++;}while(tries<100&&((c>=2&&board[r][c-1].color===color&&board[r][c-2].color===color)||(r>=2&&board[r-1][c].color===color&&board[r-2][c].color===color)));
      board[r][c]={color,special:null};
    }
    if(!findMatches(board).ids.size&&hasLegalMove(board))return board;
  }
  const fallback=Array.from({length:SIZE},(_,r)=>Array.from({length:SIZE},(_,c)=>({color:(r*2+c*3+Math.floor(r/2))%COLORS,special:null})));
  if(!findMatches(fallback).ids.size&&hasLegalMove(fallback))return fallback;
  return createBoard(seed+1);
}
function adjacent(a,b){return Math.abs(a.r-b.r)+Math.abs(a.c-b.c)===1;}
function swap(board,a,b){[board[a.r][a.c],board[b.r][b.c]]=[board[b.r][b.c],board[a.r][a.c]];}
function activateSpecial(board,id,clear,queue,kindOverride=null,activated=new Set()) {
  if(activated.has(id))return;
  const [r,c]=coords(id),tile=board[r][c];if(!tile)return;
  const kind=kindOverride||tile.special;
  if(!kind)return;
  activated.add(id);
  clear.add(id);
  if(kind===SPECIALS.ROCKET){for(let x=0;x<SIZE;x++){clear.add(key(r,x));clear.add(key(x,c));}}
  else if(kind===SPECIALS.BOMB){for(let y=Math.max(0,r-1);y<=Math.min(SIZE-1,r+1);y++)for(let x=Math.max(0,c-1);x<=Math.min(SIZE-1,c+1);x++)clear.add(key(y,x));}
  else if(kind===SPECIALS.COLOR){const color=tile.color;for(let y=0;y<SIZE;y++)for(let x=0;x<SIZE;x++)if(board[y][x]?.color===color)clear.add(key(y,x));}
  for(const target of [...clear]){const [y,x]=coords(target);if(board[y][x]?.special && target!==id)queue.push(target);}
}
function classifySpecials(matches,swapped) {
  const specials=new Map(), covered=new Set();
  for(const run of matches.runs)for(const p of run.cells)covered.add(key(...p));
  // Intersections are the center of T/L-style clears and take priority.
  for(const id of matches.ids){const [r,c]=coords(id);const h=matches.runs.some(run=>run.axis==="h"&&run.cells.some(p=>p[0]===r&&p[1]===c));const v=matches.runs.some(run=>run.axis==="v"&&run.cells.some(p=>p[0]===r&&p[1]===c));if(h&&v)specials.set(id,SPECIALS.BOMB);}
  for(const run of matches.runs){if(run.length>=5){const chosen=run.cells.find(p=>swapped&&p[0]===swapped.r&&p[1]===swapped.c)||run.cells[Math.floor(run.cells.length/2)];const id=key(...chosen);if(!specials.has(id))specials.set(id,SPECIALS.COLOR);}else if(run.length===4){const chosen=run.cells.find(p=>swapped&&p[0]===swapped.r&&p[1]===swapped.c)||run.cells[1];const id=key(...chosen);if(!specials.has(id))specials.set(id,SPECIALS.ROCKET);}}
  return specials;
}
export function resolveSwap(inputBoard,from,to,random=Math.random) {
  const board=clone(inputBoard);
  if(!inside(from.r,from.c)||!inside(to.r,to.c)||!adjacent(from,to))return {accepted:false,board:inputBoard,score:0,cleared:0,cascades:0,specialsCreated:[]};
  const a=board[from.r][from.c],b=board[to.r][to.c];swap(board,from,to);
  const matches=findMatches(board);
  const specialSwap=!!(a?.special||b?.special);
  if(!matches.ids.size&&!specialSwap)return {accepted:false,board:inputBoard,score:0,cleared:0,cascades:0,specialsCreated:[]};
  let score=0,clearedCount=0,cascades=0;const created=[];
  let pending=new Set(matches.ids),specialMap=classifySpecials(matches,to),preActivated=new Set();
  if(specialSwap){
    const ia=key(from.r,from.c),ib=key(to.r,to.c);
    if(a?.special&&b?.special){
      const kind=a.special===SPECIALS.COLOR||b.special===SPECIALS.COLOR?SPECIALS.COLOR:(a.special===SPECIALS.BOMB||b.special===SPECIALS.BOMB?SPECIALS.BOMB:SPECIALS.ROCKET);
      if(kind===SPECIALS.COLOR){const chosen=a.special===SPECIALS.COLOR?b.color:a.color;for(let r=0;r<SIZE;r++)for(let c=0;c<SIZE;c++)if(board[r][c]?.color===chosen)pending.add(key(r,c));}
      else if(kind===SPECIALS.ROCKET){for(let i=0;i<SIZE;i++){pending.add(key(from.r,i));pending.add(key(to.r,i));pending.add(key(i,from.c));pending.add(key(i,to.c));}}
      else {for(const p of [from,to])for(let r=Math.max(0,p.r-2);r<=Math.min(7,p.r+2);r++)for(let c=Math.max(0,p.c-2);c<=Math.min(7,p.c+2);c++)pending.add(key(r,c));}
    } else {if(a?.special)activateSpecial(board,ib,pending,[],a.special,preActivated);if(b?.special)activateSpecial(board,ia,pending,[],b.special,preActivated);}
  }
  let first=true;
  while(pending.size&&cascades<40){
    cascades++;
    const clear=new Set(pending),queue=[],activated=preActivated;
    for(const [id,kind] of specialMap){if(clear.has(id)){const [r,c]=coords(id);if(board[r][c])board[r][c].special=null;board[r][c]={...board[r][c],special:kind};created.push({id,kind});}}
    for(const id of [...clear]){const [r,c]=coords(id);if(board[r][c]?.special)activateSpecial(board,id,clear,queue,null,activated);}
    while(queue.length){const id=queue.shift();activateSpecial(board,id,clear,queue,null,activated);}
    for(const id of clear){const [r,c]=coords(id);if(board[r][c]){score+=10;clearedCount++;board[r][c]=null;}}
    // Newly formed special remains on the board rather than being cleared.
    for(const [id,kind] of specialMap){const [r,c]=coords(id);if(clear.has(id)){board[r][c]={color:Math.floor(random()*COLORS),special:kind};clear.delete(id);}}
    for(let c=0;c<SIZE;c++){const stack=[];for(let r=SIZE-1;r>=0;r--)if(board[r][c])stack.push(board[r][c]);for(let r=SIZE-1;r>=0;r--)board[r][c]=stack[SIZE-1-r]||{color:Math.floor(random()*COLORS),special:null};}
    const next=findMatches(board);pending=new Set(next.ids);specialMap=classifySpecials(next,null);first=false;
  }
  return {accepted:true,board,score,cleared:clearedCount,cascades,specialsCreated:created};
}
export function reshuffle(board,seed=1){const rng=makeRng(seed),tiles=board.flat().map(t=>t?{...t,special:null}:null);for(let attempt=0;attempt<100;attempt++){for(let i=tiles.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[tiles[i],tiles[j]]=[tiles[j],tiles[i]];}const next=Array.from({length:SIZE},(_,r)=>tiles.slice(r*SIZE,(r+1)*SIZE));if(!findMatches(next).ids.size&&hasLegalMove(next))return next;}return createBoard(seed+1);}
