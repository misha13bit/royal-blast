import test from "node:test";
import assert from "node:assert/strict";
import {createBoard,findMatches,hasLegalMove,makeRng,resolveSwap,reshuffle,SIZE} from "../engine.js";

test("seeded board generation is reproducible, match-free and playable",()=>{
  const a=createBoard(12345),b=createBoard(12345);
  assert.deepEqual(a,b);
  assert.equal(a.length,SIZE);
  assert.ok(a.every(row=>row.length===SIZE));
  assert.equal(findMatches(a).ids.size,0);
  assert.equal(hasLegalMove(a),true);
});

test("seeded random generator returns stable values",()=>{
  const a=makeRng(77),b=makeRng(77);
  assert.deepEqual(Array.from({length:8},a),Array.from({length:8},b));
});

test("invalid non-adjacent swaps are rejected without mutating the board",()=>{
  const board=createBoard(9),before=structuredClone(board);
  const result=resolveSwap(board,{r:0,c:0},{r:2,c:2},makeRng(2));
  assert.equal(result.accepted,false);
  assert.deepEqual(board,before);
});

test("a swap that creates no match is rejected",()=>{
  const board=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>({color:(r*3+c*2)%6,special:null})));
  const before=structuredClone(board);
  const result=resolveSwap(board,{r:0,c:0},{r:0,c:1},makeRng(4));
  assert.equal(result.accepted,false);
  assert.deepEqual(board,before);
});

test("four-in-a-row creates a rocket special",()=>{
  const board=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>({color:(r+c*2)%6,special:null})));
  board[0][0].color=0;board[0][1].color=1;board[0][2].color=0;board[1][1].color=0;board[2][1].color=0;
  const result=resolveSwap(board,{r:0,c:1},{r:1,c:1},makeRng(8));
  assert.equal(result.accepted,true);
  assert.ok(result.specialsCreated.some(s=>s.kind==="rocket"));
});

test("reshuffle returns a board without matches and with a legal move",()=>{
  const board=createBoard(22),next=reshuffle(board,99);
  assert.equal(findMatches(next).ids.size,0);
  assert.equal(hasLegalMove(next),true);
});

test("a special tile activates even when it is part of the match",()=>{
  const board=Array.from({length:8},(_,r)=>Array.from({length:8},(_,c)=>({color:(r*3+c*2)%6,special:null})));
  board[0][0]={color:0,special:"rocket"};
  board[0][1].color=1;board[0][2].color=0;board[1][1].color=0;
  const result=resolveSwap(board,{r:1,c:1},{r:0,c:1},makeRng(12));
  assert.equal(result.accepted,true);
  assert.ok(result.cleared>3,"rocket should clear more than the triggering three gems");
  assert.ok(result.score>30);
});
