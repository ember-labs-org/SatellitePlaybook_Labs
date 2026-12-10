import React, { useState, useMemo } from "react";

/* ————————————————————————————————————————————————
   THE SATELLITE PLAYBOOK · VERSION 2
   FontAwesome-search-style interface:
   — left rail: Step-1 questions as filter groups
   — centre: satellite tile grid
   — click a tile: detail modal with specs, access, guidance
   Same decision logic and content as v1.
   ———————————————————————————————————————————————— */

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

:root{
  /* Ember Labs tokens — references/colour-tokens.md */
  --ink:#414F6F; --panel:#192238; --panel-2:#414F6F; --line:#626E88;
  --text:#FFFFFF; --muted:#B0B7C6; --faint:#B0B7C6;
  --plume-a:#E04B00; --plume-b:#FFC400; --track:#37A6E6; --good:#13CE74;
}
*{box-sizing:border-box;margin:0;padding:0}
.v2-root{min-height:100%;background:var(--ink);color:var(--text);
  font-family:'Poppins',system-ui,sans-serif;font-size:14.5px;line-height:1.55;}
.mono{font-family:'Poppins',sans-serif}
.disp{font-family:'Poppins',sans-serif}

/* top bar */
/* Ember Labs primary controls */
.tm-disclaim{font-size:11px;color:var(--faint);border-left:2px solid var(--line);
  padding-left:9px;margin:2px 0 12px;line-height:1.5}
.tm-disclaim a{color:var(--track);text-decoration:none}
.tm-disclaim a:hover{text-decoration:underline}
.rail-back{font-family:'Poppins',sans-serif;font-weight:600;font-size:13px;color:var(--muted)}
.rail-brand:hover .rail-back{color:var(--text)}
.rail-brand{display:flex;align-items:center;justify-content:space-between;cursor:pointer;
  width:100%;padding:11px 2px;margin-bottom:10px}
.rail-brand .rail-brand .rail-tour{width:100%;display:flex;align-items:center;justify-content:center;gap:9px;
  font-size:13px;font-weight:600;padding:11px 12px;margin-bottom:16px}
.collab-card{margin-top:10px;border:1px solid var(--line);background:var(--panel);padding:12px 14px 14px}
.cc-t{font-family:'Poppins',sans-serif;font-weight:600;font-size:13.5px;margin-bottom:4px}
.cc-x{font-size:11.5px;color:var(--muted);line-height:1.5;margin-bottom:10px}
.cc-btn{font-size:12.5px;padding:9px 13px;display:inline-flex;align-items:center;gap:8px}
.tm-btn{background:#FFC400 !important;color:#000000 !important;font-weight:600}
.nextbtn{background:#FFC400;color:#000000;border:none;font-weight:600}
.nextbtn.alt{background:transparent;color:#FFFFFF;border:1px solid var(--line)}
.brand .v{background:#FFC400;color:#000000;padding:2px 7px;margin-left:10px;font-weight:600}
.brand .v{font-family:'Poppins',sans-serif;font-size:10px;color:var(--faint);
  letter-spacing:.14em;margin-left:8px}
.cta-wrap{flex:1;display:flex;align-items:center;justify-content:flex-end;gap:14px;min-width:0}
.cta-txt b{color:var(--text)}
a.cta{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;
  background:#FFC400;color:#000000;color:#192238;
  font-family:'Poppins',sans-serif;font-weight:600;font-size:13.5px;
  padding:10px 18px;text-decoration:none;transition:filter .15s}
a.cta:hover{filter:brightness(1.08)}
@keyframes ctapulse{0%,100%{box-shadow:none}50%{box-shadow:none}}
a.cta.pulse{animation:ctapulse 1.4s ease-in-out infinite}
@media(max-width:640px){}

/* layout */
.shell{max-width:1380px;margin:0 auto;display:flex;align-items:flex-start;gap:0}
.filters{width:264px;flex-shrink:0;padding:22px 18px 60px 24px;
  position:sticky;top:0;overflow:auto;}
.results{flex:1;min-width:0;padding:16px 24px 24px;border-left:1px solid var(--line)}

/* filter groups */
.fgroup{margin-bottom:22px}
.fgroup.disabled{opacity:.35;pointer-events:none}
.fgroup h4{font-family:'Poppins',sans-serif;font-size:10.5px;letter-spacing:.16em;
  text-transform:uppercase;color:var(--plume-b);margin-bottom:10px;display:flex;
  align-items:center;gap:8px}
.fgroup h4 .ln{flex:1;height:1px;background:var(--line)}
.fopt{display:flex;gap:10px;align-items:flex-start;padding:6px 6px;
  cursor:pointer;transition:background .12s}
.fopt:hover{background:var(--panel-2)}
.fopt .radio{width:15px;height:15px;border:1.5px solid var(--faint);
  flex-shrink:0;margin-top:3px;display:flex;align-items:center;justify-content:center;
  transition:all .15s}
.fopt.on .radio{border-color:var(--plume-a)}
.fopt.on .radio::after{content:"";width:7px;height:7px;
  background:linear-gradient(120deg,var(--plume-a),var(--plume-b))}
.fopt .lb{font-size:13px;color:var(--muted)}
.fopt.on .lb{color:var(--text)}
.fclear{background:none;border:none;color:var(--track);font-size:12.5px;cursor:pointer;
  font-family:'Poppins',sans-serif;padding:4px 6px}
.fclear:hover{text-decoration:underline}
.fnote{font-size:11.5px;color:var(--faint);padding:2px 6px 0;line-height:1.5}
.fselect{width:100%;background:var(--panel-2);border:1px solid var(--line);
  color:var(--text);font-family:'Poppins',sans-serif;font-size:13px;padding:9px 10px;outline:none;cursor:pointer}
.fselect:focus{border-color:var(--track)}
.cmp{background:var(--panel);border:1px solid var(--line);
  padding:20px 22px;margin:4px 0 18px}
.cmp h3{font-family:'Poppins',sans-serif;font-size:17px;font-weight:600}
.cmp .cy{font-family:'Poppins',sans-serif;font-size:10px;letter-spacing:.12em;color:var(--faint)}
.cmp-key{display:flex;gap:16px;flex-wrap:wrap;margin-top:8px;align-items:baseline;
  font-family:'Poppins',sans-serif;font-size:10.5px;color:var(--faint);letter-spacing:.04em}
.cmp-key .fn{font-size:13px;font-weight:600;color:var(--track);margin-right:3px}
.cmp-trend{margin-top:6px;font-size:11px;color:var(--faint)}
.cmp .ratio{font-family:'Poppins',sans-serif;font-size:14px;font-weight:600;margin-top:10px}
.cmp .exp{margin-top:14px;border-top:1px solid var(--line);padding-top:12px}
.cmp .exp-k{font-family:'Poppins',sans-serif;font-size:10px;letter-spacing:.14em;
  color:var(--plume-b);text-transform:uppercase;margin-bottom:6px}
.cmp .exp p{font-size:13px;color:var(--muted);line-height:1.55;max-width:72ch}
.cmp .exp p b{color:var(--text)}
.relsec{background:var(--panel);border:1px solid var(--line);
  padding:20px 22px;margin:0 0 18px}
.relsec-head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:0}
.relsec-toggle{width:100%;background:none;border:none;padding:0;cursor:pointer;text-align:left;color:inherit;align-items:center}
.relsec-toggle:hover h3{color:var(--text)}
.rel-chev{margin-left:auto;color:var(--faint);font-size:13px;transition:transform .18s ease;transform:rotate(0deg)}
.rel-chev.up{transform:rotate(180deg)}
.rel-body{margin-top:12px}
.relsec-head h3{font-family:'Poppins',sans-serif;font-size:16px;font-weight:600}
.rel-k{font-family:'Poppins',sans-serif;font-size:9.5px;letter-spacing:.14em;
  color:var(--plume-b);text-transform:uppercase;margin:4px 0 7px}
.rel-i{font-size:12.5px;color:var(--muted);line-height:1.55;margin-bottom:8px;max-width:78ch}
.rel-g{font-family:'Poppins',sans-serif;font-size:9.5px;letter-spacing:.08em;color:var(--track)}
.cmp .src{font-size:11.5px;color:var(--faint);margin-top:10px;line-height:1.5}

/* result header + banners */
.rhead{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:6px}
.rhead h2{font-family:'Poppins',sans-serif;font-size:19px;font-weight:600}
.rcount{font-family:'Poppins',sans-serif;font-size:11px;color:var(--faint);letter-spacing:.08em}
.rsub{font-size:13px;color:var(--muted);max-width:70ch;margin-bottom:14px}
.rsub b{color:var(--text)}
.banner{padding:9px 13px;font-size:12.5px;display:flex;gap:10px;align-items:flex-start;background:linear-gradient(120deg,rgba(224,75,0,.10),rgba(255,196,0,.07));
  border:1px solid rgba(224,75,0,.3);padding:11px 14px;margin-bottom:12px;
  font-size:13px;color:var(--muted)}
.banner b{color:var(--text)}
.banner .ic{color:var(--plume-b);flex-shrink:0;margin-top:1px}

/* tile grid */
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px;margin-top:14px}
.tile{position:relative;background:var(--panel);border:1px solid var(--line);
  padding:20px 14px 15px;cursor:pointer;text-align:center;transition:border-color .15s, transform .15s;
  display:flex;flex-direction:column;align-items:center;gap:10px}
.tile:hover{border-color:var(--track);transform:translateY(-2px)}
.tile:focus-visible{outline:2px solid var(--track);outline-offset:2px}
.tile .glyph{width:58px;height:58px;display:flex;align-items:center;justify-content:center}
.tile .nm{font-family:'Poppins',sans-serif;font-weight:600;font-size:13.5px;line-height:1.25}
.tile .rl{font-family:'Poppins',sans-serif;font-size:9.5px;letter-spacing:.08em;
  color:var(--faint);text-transform:uppercase}
.tile .badges{display:flex;gap:5px;flex-wrap:wrap;justify-content:center}
.pill{font-family:'Poppins',sans-serif;font-size:9px;letter-spacing:.05em;
  padding:2.5px 8px;border:1px solid var(--line);color:var(--muted)}
.pill.open{border-color:rgba(19,206,116,.4);color:var(--good)}
.pill.commercial{border-color:rgba(255,196,0,.4);color:var(--plume-b)}
.pill.ondemand{border-color:rgba(55,166,230,.45);color:var(--track)}
.pill.first{border-color:rgba(224,75,0,.55);color:var(--plume-a);font-weight:600}
.pill.warn{border-color:rgba(255,196,0,.6);color:var(--plume-b)}
.tile.dim{opacity:.45}
.tile.blurred{opacity:.35;filter:blur(2px) grayscale(.6)}
.tile.blurred:hover{opacity:.85;filter:none}
.empty{padding:60px 20px;text-align:center;color:var(--faint)}

/* modal */
.ovl{position:fixed;inset:0;background:rgba(25,34,56,.75);backdrop-filter:none;
  z-index:60;display:flex;align-items:center;justify-content:center;padding:22px}
.modal{background:var(--panel);border:1px solid var(--line);
  width:min(760px,100%);max-height:88vh;overflow:auto;padding:28px 30px;position:relative}
.modal .x{position:absolute;top:14px;right:14px;background:var(--panel-2);border:1px solid var(--line);
  color:var(--muted);width:32px;height:32px;cursor:pointer;font-size:15px}
.modal .x:hover{color:var(--text);border-color:var(--track)}
.mhead{display:flex;gap:20px;align-items:center;margin-bottom:6px;flex-wrap:wrap}
.mhead .glyph{width:72px;height:72px;flex-shrink:0;background:var(--panel-2);
  border:1px solid var(--line);display:flex;align-items:center;justify-content:center}
.mhead h3{font-family:'Poppins',sans-serif;font-size:22px;font-weight:600}
.mhead .ag{font-family:'Poppins',sans-serif;font-size:11px;color:var(--faint);margin-top:2px}
.mspec{display:grid;grid-template-columns:auto 1fr;gap:5px 16px;font-size:13.5px;
  margin:16px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 0}
.mspec dt{font-family:'Poppins',sans-serif;font-size:10.5px;color:var(--faint);
  letter-spacing:.06em;padding-top:2px}
.mspec dd{color:var(--muted)}
.mspec dd b{color:var(--text)}
.mnote{color:var(--muted);font-size:14px;max-width:64ch}
.mnote b{color:var(--text)}
.mport{margin-top:16px}
.mport h5{font-family:'Poppins',sans-serif;font-size:10.5px;letter-spacing:.14em;
  color:var(--plume-b);margin-bottom:8px;text-transform:uppercase}
a.lnk{color:var(--track);text-decoration:none;border-bottom:1px solid rgba(55,166,230,.35)}
a.lnk:hover{border-bottom-color:var(--track)}
.mwarn{margin-top:14px;font-size:13px;color:var(--plume-b);display:flex;gap:8px;align-items:flex-start}

/* mobile */
.fab{display:none}
.ftoggle{display:none}
@media(max-width:840px){
  .filters{position:fixed;left:0;top:0;bottom:0;background:var(--ink);z-index:50;
    transform:translateX(-100%);transition:transform .2s;width:280px;height:auto;
    border-right:1px solid var(--line)}
  .filters.open{transform:none}
  .results{border-left:none;padding:18px 16px 90px}
  .fab{display:flex;position:fixed;bottom:18px;right:18px;z-index:55;align-items:center;gap:8px;
    background:#FFC400;color:#000000;color:#192238;
    border:none;padding:12px 20px;font-family:'Poppins',sans-serif;
    font-weight:600;font-size:14px;cursor:pointer;box-shadow:none}
}
/* workflow section */
.wf{max-width:840px;margin:0 auto;padding:30px 24px 90px}
.wf-back{background:none;border:none;color:var(--track);cursor:pointer;font-size:13px;
  font-family:'Poppins',sans-serif;padding:0;margin-bottom:18px}
.wf-back:hover{text-decoration:underline}
.wf-chips{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0 22px}
.nextcard{margin-top:14px;background:linear-gradient(120deg,rgba(224,75,0,.10),rgba(255,196,0,.07));
  border:1px solid rgba(224,75,0,.32);padding:14px 20px;
  display:flex;align-items:center;gap:22px;flex-wrap:wrap;justify-content:space-between}
.nextcard .tx{max-width:56ch}
.nextcard h3{font-size:16px;font-family:'Poppins',sans-serif;font-size:17px;font-weight:600;margin-bottom:5px}
.nextcard p{font-size:12.5px;line-height:1.5;font-size:13.5px;color:var(--muted)}
.nextbtns{display:flex;gap:10px;flex-wrap:wrap;flex-shrink:0}
.nextbtn.alt{background:var(--panel-2);color:var(--good);border:1px solid rgba(19,206,116,.45)}
.nextbtn.alt:hover{border-color:var(--good);filter:none;background:rgba(19,206,116,.08)}
.nextbtn{display:inline-flex;align-items:center;gap:9px;white-space:nowrap;
  background:#FFC400;color:#000000;color:#192238;
  font-family:'Poppins',sans-serif;font-weight:600;font-size:14.5px;
  border:none;padding:13px 22px;cursor:pointer;transition:filter .15s}
.nextbtn:hover{filter:brightness(1.08)}
.wf-head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:4px}
.wf-head h2{font-family:'Poppins',sans-serif;font-size:19px;font-weight:600}
.wf-sub{font-size:13px;color:var(--muted);max-width:70ch;margin-bottom:16px}
.wf-sub b{color:var(--text)}
.acc{border:1px solid var(--line);background:var(--panel);
  margin-bottom:10px;overflow:hidden}
.acc-sum{cursor:pointer;padding:15px 20px;display:flex;gap:13px;align-items:center;
  font-family:'Poppins',sans-serif;font-weight:600;font-size:15px;background:none;
  border:none;color:var(--text);width:100%;text-align:left}
.acc-sum .stepn{font-family:'Poppins',sans-serif;font-size:10px;letter-spacing:.1em;
  color:#192238;background:#FFC400;color:#000000;
  padding:3px 8px;flex-shrink:0}
.acc-sum .chev{margin-left:auto;color:var(--faint);font-family:'Poppins',sans-serif;
  transition:transform .18s}
.acc.open .acc-sum .chev{transform:rotate(90deg)}
.acc-body{padding:2px 20px 18px;border-top:1px solid var(--line)}
.acc-body p{color:var(--muted);font-size:13.5px;margin:10px 0;max-width:70ch}
.acc-body p b{color:var(--text)}
.acc-body ul{margin:8px 0 8px 18px;color:var(--muted);font-size:13.5px}
.acc-body li{margin-bottom:6px;max-width:68ch}
.acc-body li b{color:var(--text)}
.acc-body h6{font-family:'Poppins',sans-serif;font-size:10.5px;letter-spacing:.14em;
  color:var(--plume-b);margin:14px 0 6px;text-transform:uppercase}
.check{display:flex;gap:11px;align-items:flex-start;padding:9px 0;
  border-bottom:1px solid var(--line);cursor:pointer}
.check:last-child{border-bottom:none}
.check .box{width:17px;height:17px;border:1.5px solid var(--faint);
  flex-shrink:0;margin-top:2px;display:flex;align-items:center;justify-content:center;
  font-size:11px;color:#192238;transition:all .15s}
.check.on .box{background:var(--good);border-color:var(--good)}
.check .t{color:var(--muted);font-size:13.5px}
.check.on .t{color:var(--text)}
.subpanel{background:var(--panel-2);border:1px solid var(--line);
  margin:10px 0 10px 28px;padding:12px 16px}
.subpanel ul{margin:0 0 0 16px;font-size:13px}
.case{border-left:3px solid var(--plume-a);padding:2px 0 2px 16px;margin:0 0 16px}
.case .who{font-family:'Poppins',sans-serif;font-size:10.5px;color:var(--plume-b);
  letter-spacing:.08em;margin-bottom:3px}
.case p{font-size:13.5px;color:var(--muted);max-width:68ch}
.case p b{color:var(--text)}
.wf-cta{margin-top:6px;font-size:13px;color:var(--faint)}
.jump{background:none;border:none;color:var(--track);cursor:pointer;font-size:12.5px;
  font-family:'Poppins',sans-serif;padding:0}
.jump:hover{text-decoration:underline}
/* region map (explore centre) */
.rmap{margin-bottom:10px}
.rmap-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:6px}
.rmap-head h2{font-family:'Poppins',sans-serif;font-size:17px;font-weight:600}
.rmap-wrap{position:relative;background:var(--panel);border:1px solid var(--line);overflow:hidden}
.rmap-foot{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;
  margin-top:5px;font-size:11px;color:var(--faint)}
.rmap-dot i{display:inline-block;width:9px;height:9px;
  background:var(--good);margin-right:6px}
.rmap-cancel{background:none;border:none;color:var(--track);cursor:pointer;font-size:11.5px;padding:0}
.rmap-cancel:hover{text-decoration:underline}
.rmap.picking .rmap-wrap{border-color:var(--good);box-shadow:none}
.rmap-case:hover circle{stroke:#FFFFFF}
.rmap-dot b{color:var(--muted)}
.hl-wrap{display:inline-flex;align-items:center;gap:7px;font-family:'Poppins',sans-serif;font-size:9.5px}


/* satellite region view */
.srm{position:relative;width:100%;height:auto;aspect-ratio:16/10;min-height:300px;max-height:520px;overflow:hidden;
  background:#192238;touch-action:none;cursor:grab}
.srm:active{cursor:grabbing}
.srm-tile{position:absolute;user-select:none;pointer-events:none}
.srm-chip{position:absolute;transform:translate(-50%,-50%);width:58px;height:46px;
  background:rgba(0,0,0,.55);border:1.5px solid #13CE74;padding:2px;
  cursor:pointer;transition:transform .15s,border-color .15s;backdrop-filter:none}
.srm-chip:hover{transform:translate(-50%,-50%) scale(1.35);border-color:#FFFFFF;z-index:5}
.srm-chip.picking{box-shadow:none;animation:none}
.srm-chip img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.srm-chip span{position:absolute;bottom:-7px;right:-7px;font-size:13px;color:#FFFFFF;font-weight:600;
  filter:drop-shadow(0 1px 2px rgba(0,0,0,.8))}
.srm-zoom{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:5px}
.srm-zoom button{width:30px;height:30px;background:rgba(25,34,56,.92);
  border:1px solid var(--line);color:var(--text);font-size:16px;cursor:pointer}
.srm-credit{position:absolute;right:8px;bottom:6px;font-size:9.5px;color:rgba(255,255,255,.75);
  text-shadow:0 1px 2px rgba(0,0,0,.9);pointer-events:none}

/* right mission rail */
.mrail{width:305px;flex-shrink:0;padding:12px 22px 14px 18px;border-left:1px solid var(--line);
  position:sticky;top:0;overflow:auto}
.mrail-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px}
.mrail-head .disp{font-family:'Poppins',sans-serif;font-weight:600;font-size:15px}
.mrail-sub{font-size:11px;color:var(--faint);margin-bottom:8px;line-height:1.45}
.mrail-sub b{color:var(--muted)}
.mcards{display:flex;flex-direction:column;gap:6px}
.mcard{display:flex;align-items:center;gap:9px;background:var(--panel);border:1px solid var(--line);
  padding:6px 9px;cursor:pointer;transition:border-color .15s,opacity .25s,filter .25s}
.mcard:hover{border-color:var(--track)}
.mcard.blurred{opacity:.35;filter:blur(1.5px) grayscale(.6)}
.mcard.blurred:hover{opacity:.9;filter:none}
.mc-glyph{flex-shrink:0;width:26px;display:flex;justify-content:center}
.mc-txt{display:flex;flex-direction:column;min-width:0;flex:1}
.mc-name{font-family:'Poppins',sans-serif;font-weight:600;font-size:12.5px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mc-role{font-size:10px;color:var(--faint);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mc-pills{display:flex;flex-direction:column;align-items:flex-end;gap:3px;flex-shrink:0}
.mc-pills .pill{font-size:8px;padding:2px 6px}
@media(max-width:1100px){
  .mrail{width:100%;border-left:none;border-top:1px solid var(--line);position:static;max-height:none}
  .shell{flex-wrap:wrap}
  .mcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}
}

/* hero map */
.hero{max-width:1240px;margin:14px auto 8px;padding:0 22px}
.hero-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;
  flex-wrap:wrap;margin-bottom:10px}
.hero-head h1{font-family:'Poppins',sans-serif;font-size:clamp(26px,4vw,38px);
  font-weight:600;letter-spacing:-.01em;
  color:var(--text)}
.hero-sub{color:var(--muted);font-size:14.5px;margin-top:6px;max-width:52ch}
.hero-stat{display:flex;align-items:baseline;gap:12px;max-width:420px;
  border-left:2px solid var(--plume-b);padding-left:14px}
.hero-stat .hs-v{font-family:'Poppins',sans-serif;font-size:34px;font-weight:600;
  color:#13CE74}
.hero-stat .hs-l{font-size:12px;color:var(--muted);line-height:1.5}
.hero-mapwrap{position:relative;background:var(--panel);border:1px solid var(--line);
  padding:14px 14px 10px;overflow:hidden}
.hero-tip{position:absolute;transform:translate(-50%,calc(-100% - 12px));pointer-events:none;
  background:rgba(25,34,56,.97);border:1px solid var(--line);
  padding:9px 12px;font-size:12px;color:var(--muted);line-height:1.5;white-space:nowrap;z-index:5;
  box-shadow:none}
.hero-tip b{color:var(--text);font-family:'Poppins',sans-serif}
.hero-tip .ht-p{color:var(--faint);font-size:11px}
.hero-legend{display:flex;align-items:center;gap:8px;margin-top:8px;padding:0 4px;
  font-family:'Poppins',sans-serif;font-size:9.5px;color:var(--faint)}
.hl-bar{width:130px;height:7px;
  background:linear-gradient(90deg,#203772,#37A6E6,#FFC400)}
.hl-t{font-family:'Poppins',sans-serif;font-size:11px;margin-left:8px;line-height:1.4}
/* intro showcase (the "video") */
.hshow{display:flex;gap:18px;background:var(--panel);border:1px solid var(--line);
  padding:18px;align-items:stretch}
.hshow-rail{display:flex;flex-direction:column;gap:10px;width:308px;flex-shrink:0}
.hshow-obj{position:relative;text-align:left;background:var(--panel-2);border:1px solid var(--line);
  padding:16px 18px 18px;cursor:pointer;overflow:hidden;flex:1;
  transition:border-color .2s,opacity .2s;opacity:.55}
.hshow-obj.on{opacity:1;border-color:var(--plume-b);box-shadow:none}
.hshow-obj .ho-t{display:block;font-family:'Poppins',sans-serif;font-weight:600;
  font-size:16px;color:var(--text)}
.hshow-obj .ho-s{display:block;font-size:12.5px;color:var(--faint);margin-top:4px}
.ho-prog{position:absolute;left:0;bottom:0;height:3px;width:0;
  background:linear-gradient(90deg,var(--plume-a),var(--plume-b));
  animation-name:hsProg;animation-timing-function:linear;animation-fill-mode:forwards}
@keyframes hsProg{from{width:0}to{width:100%}}
.hshow-stage{position:relative;flex:1;min-width:0;min-height:460px;max-height:62vh;
  background:radial-gradient(ellipse at 50% 45%,#192238 0%,#192238 75%);
  overflow:hidden;display:flex;align-items:center;justify-content:center}
.hsc{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  animation:hsFade .5s ease-out}
.hsc.fs{display:block}
.hsc-svg{width:100%;height:100%;display:block}
.fs{overflow:hidden}
.fs-tile{position:absolute;user-select:none;pointer-events:none}
.fs-plume{position:absolute;pointer-events:none;opacity:0;animation:anPlume .9s ease-out forwards}
.fs-ov{position:absolute;left:0;top:0;pointer-events:none}
.fs-alt{position:absolute;left:16px;top:14px;font-family:'Poppins',sans-serif;font-size:11px;
  letter-spacing:1px;color:rgba(255,255,255,.85);text-shadow:0 1px 3px rgba(0,0,0,.9)}
.fs-credit{position:absolute;right:10px;bottom:8px;font-size:9.5px;color:rgba(255,255,255,.7);
  text-shadow:0 1px 2px rgba(0,0,0,.9);pointer-events:none;z-index:2}
@keyframes hsFade{from{opacity:0}to{opacity:1}}
.an-plume{opacity:0;transform-origin:center;animation:anPlume 1s ease-out forwards}
@keyframes anPlume{from{opacity:0;transform:scale(.94)}to{opacity:.58;transform:scale(1)}}
.an-buffer{stroke-dasharray:100;stroke-dashoffset:100;animation:anDraw 1s ease-out .25s forwards}
@keyframes anDraw{to{stroke-dashoffset:0}}
.an-mark{opacity:0;animation:anPop .35s ease-out forwards}
@keyframes anPop{from{opacity:0;transform:scale(.2)}to{opacity:1;transform:scale(1)}}
.an-mark{transform-box:fill-box;transform-origin:center}
.an-target{opacity:0;transform-box:fill-box;transform-origin:center;
  animation:anRing 2.2s ease-out 1.7s infinite}
@keyframes anRing{0%{opacity:0;transform:scale(.5)}25%{opacity:1}100%{opacity:0;transform:scale(1.9)}}
.hsc-cap{position:absolute;left:16px;right:16px;bottom:14px;font-size:14px;color:var(--muted);
  background:rgba(0,0,0,.82);border:1px solid var(--line);padding:8px 12px;
  backdrop-filter:none;padding:10px 14px}
.hsc-cap b{color:#13CE74;font-family:'Poppins',sans-serif;font-size:11px;letter-spacing:1px;margin-right:8px}
.an-cap{opacity:0;animation:anCap .6s ease-out forwards}
@keyframes anCap{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.hsc-read{position:absolute;top:14px;right:16px;text-align:right;display:flex;flex-direction:column}
.hr-v{font-family:'Poppins',sans-serif;font-weight:600;font-size:54px;line-height:1;
  color:#13CE74}
.hr-u{font-family:'Poppins',sans-serif;font-size:13px;color:var(--muted);margin-top:4px}
.hr-w{font-size:12px;color:var(--faint);margin-top:3px}
.hsc-chart{flex-direction:column;justify-content:center;padding:26px 34px;align-items:stretch;position:static}
.hch-title{font-family:'Poppins',sans-serif;font-weight:600;font-size:18px;margin-bottom:18px}
.hch-title span{font-family:'Poppins',sans-serif;font-size:10px;color:var(--faint);margin-left:10px;letter-spacing:1px}
.hch-grp{display:flex;gap:14px;align-items:center;margin-bottom:16px}
.hch-y{width:140px;flex-shrink:0;font-family:'Poppins',sans-serif;font-weight:600;font-size:16px;color:var(--muted)}
.hch-y i{display:block;font-style:normal;font-family:'Poppins',sans-serif;font-size:10px;color:var(--faint);margin-top:3px}
.hch-bars{flex:1;display:flex;flex-direction:column;gap:5px;min-width:0}
.hch-row{display:flex;align-items:center;gap:8px}
.hch-row .b{display:block;height:20px;transform-origin:left;transform:scaleX(0)}
.hch-row .b.rep{background:#37A6E6;opacity:.85}
.hch-row .b.sat{background:linear-gradient(90deg,#E04B00,#FFC400)}
.hch-row b{font-family:'Poppins',sans-serif;font-size:13.5px;flex-shrink:0}
.an-bar{animation:anBar .8s cubic-bezier(.2,.8,.3,1) forwards}
@keyframes anBar{to{transform:scaleX(1)}}
@media(max-width:860px){.hshow{flex-direction:column;gap:10px}
  .hshow-rail{width:100%;flex-direction:column;gap:6px}
  .hshow-obj{flex:none;width:100%;padding:8px 12px 9px}
  .hshow-obj .ho-t{font-size:13px}
  .hshow-obj .ho-s{font-size:11px;margin-top:1px}
  .hshow-stage{min-height:230px;max-height:230px}
  .hero{margin:8px auto 4px;padding:0 14px}
  .hero-enter{margin-top:10px;padding:2px 2px 10px;gap:12px}
  .hero-points{gap:10px;flex-direction:column}
  .hero-points span{max-width:none;font-size:11.5px;line-height:1.45;padding-left:9px}
  .hero-points b{display:inline;font-size:12px;margin-right:5px}
  .hero-points span::after{content:""}
  .hero-enter .nextbtn{width:100%;justify-content:center}}

.hshow-obj.co .ho-t::before{content:"→ ";color:#13CE74}
.hshow-obj.co.on{border-color:#13CE74;box-shadow:none}
.hshow-obj.co.on .ho-prog{background:linear-gradient(90deg,#13CE74,#37A6E6)}
.hsc-co{flex-direction:column;justify-content:center;align-items:flex-start;position:static;
  padding:26px 34px;gap:2px}
.hco-kick{font-size:10px;letter-spacing:1.6px;color:#13CE74}
.hco-h{font-size:23px;font-weight:600;margin:6px 0 14px}
.hco-cols{display:flex;gap:26px;width:100%}
.hco-col{flex:1;background:rgba(25,34,56,.55);border:1px solid var(--line);padding:13px 16px}
.hco-t{font-family:'Poppins',sans-serif;font-size:10px;letter-spacing:1.4px;color:var(--faint)}
.hco-col ul{margin:8px 0 0;padding-left:17px}
.hco-col li{font-size:13px;color:var(--muted);margin-bottom:5px}
.hco-cta{margin-top:16px;font-size:14px;padding:11px 20px}
.tm-collab{margin:14px 0 4px;padding:12px 14px;border:1px solid rgba(19,206,116,.4);
  background:rgba(19,206,116,.06);font-size:12.5px;color:var(--muted);line-height:1.55}
.tm-collab b{color:var(--text)}
.tm-collab .cta{display:inline-flex;margin-top:10px}
@media(max-width:640px){.hco-cols{flex-direction:column;gap:10px}}

.hero-plumes{margin-top:14px}
.hp-head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:8px}
.hp-title{font-family:'Poppins',sans-serif;font-weight:600;font-size:14.5px}
.hp-sub{font-size:11.5px;color:var(--faint)}
.hp-strip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px}
@media(max-width:1000px){.hp-strip{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:640px){.hp-strip{grid-template-columns:repeat(2,minmax(0,1fr))}}
.hp-chip{display:flex;flex-direction:column;background:var(--panel);border:1px solid var(--line);
  padding:7px;cursor:pointer;text-align:left;transition:border-color .15s,transform .15s}
.hp-chip:hover{border-color:var(--plume-b);transform:translateY(-2px)}
.hp-img{display:block;height:64px;overflow:hidden;
  background:radial-gradient(ellipse at center,#192238 0%,#192238 100%)}
.hp-img img{width:100%;height:100%;object-fit:contain;image-rendering:auto}
.hp-meta{display:flex;flex-direction:column;margin-top:6px;min-width:0}
.hp-name{font-family:'Poppins',sans-serif;font-weight:600;font-size:11px;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hp-em{font-family:'Poppins',sans-serif;font-size:8.5px;color:var(--faint);margin-top:1px}
.hero-enter{display:flex;align-items:center;justify-content:space-between;gap:20px;
  flex-wrap:wrap;margin-top:14px;padding:2px 2px 18px}
.hero-points{display:flex;gap:26px;flex-wrap:wrap}
.hero-points span{font-size:12.5px;color:var(--muted);max-width:230px;line-height:1.55;
  border-left:2px solid var(--line);padding-left:10px}
.hero-points b{color:var(--text);display:block;font-family:'Poppins',sans-serif;font-size:13px}
@media(max-width:840px){.hero-stat{border-left:none;padding-left:0}}

/* try-me attribution game */
.tm-launch{background:linear-gradient(120deg,rgba(55,166,230,.12),rgba(224,75,0,.08));
  border:1px solid rgba(55,166,230,.4);padding:16px 18px;margin:14px 0 6px;
  display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.tm-launch .tx{max-width:52ch}
.tm-launch h5{font-family:'Poppins',sans-serif;font-size:14.5px;font-weight:600;margin-bottom:3px}
.tm-launch p{font-size:12.5px;color:var(--muted);margin:0}
.tm-cases{display:flex;gap:4px;margin-left:12px;overflow-x:auto}
.tm-case{background:var(--panel-2);border:1px solid var(--line);
  font-size:14px;padding:3px 7px;cursor:pointer;line-height:1;color:#FFFFFF;font-weight:600}
.tm-case.on{border-color:var(--plume-b);background:rgba(255,196,0,.12)}
.tm-launch button{white-space:nowrap;background:var(--track);border:none;color:#000000;
  font-family:'Poppins',sans-serif;font-weight:600;font-size:13px;
  padding:10px 16px;cursor:pointer}
.tm-launch button:hover{filter:brightness(1.12)}
.tm{position:fixed;inset:0;z-index:90;background:var(--ink);display:flex;flex-direction:column}
.tm-head{display:flex;align-items:center;gap:14px;padding:12px 18px;border-bottom:1px solid var(--line)}
.tm-head .badge{font-family:'Poppins',sans-serif;font-size:9.5px;letter-spacing:.14em;
  color:#192238;background:#FFC400;color:#000000;
  padding:3px 9px}
.tm-head .pid{font-family:'Poppins',sans-serif;font-size:11px;color:var(--muted);
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tm-head .x{margin-left:auto;background:var(--panel-2);border:1px solid var(--line);
  color:var(--muted);width:32px;height:32px;cursor:pointer;flex-shrink:0}
.tm-body{flex:1;display:flex;min-height:0}
.tm-mapcol{flex:1;min-width:0;display:flex;flex-direction:column;position:relative}
.tm-map{flex:1;position:relative;background:#192238;min-width:0;cursor:grab;touch-action:none;user-select:none;overflow:hidden}
.tm-map:active{cursor:grabbing}
.tm-tilelayer{position:absolute;inset:0;overflow:hidden;z-index:0}
.tm-world{position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform}
.tm-world img{position:absolute;pointer-events:none;user-select:none;-webkit-user-drag:none;
  image-rendering:auto;backface-visibility:hidden}
.tm-svg{position:absolute;inset:0;z-index:1}
.tm-map svg.tm-svg{width:100%;height:100%;display:block}
.tm-layers{position:absolute;top:14px;left:14px;z-index:3;background:rgba(25,34,56,.92);
  border:1px solid var(--line);padding:11px 13px;backdrop-filter:none;min-width:150px}
.tm-layers-k{font-family:'Poppins',sans-serif;font-size:9px;letter-spacing:.16em;
  color:var(--faint);margin-bottom:8px}
.tm-lrow{display:flex;align-items:center;gap:9px;padding:4.5px 0;cursor:pointer}
.tm-lrow:hover .tm-lname{color:var(--text)}
.tm-lname{font-size:12px;color:var(--muted)}
.tm-sw{width:28px;height:16px;background:var(--panel-2);border:1px solid var(--line);
  position:relative;flex-shrink:0;transition:background .15s,border-color .15s}
.tm-sw i{position:absolute;top:1.5px;left:2px;width:11px;height:11px;
  background:var(--faint);transition:all .15s}
.tm-sw.on{background:rgba(55,166,230,.3);border-color:var(--track)}
.tm-sw.on i{left:13px;background:var(--track)}
.tm-tilenote{position:absolute;left:50%;top:14px;z-index:3;transform:translateX(-50%);
  background:rgba(25,34,56,.94);border:1px solid rgba(255,196,0,.45);
  padding:8px 14px;font-size:11.5px;color:var(--muted);max-width:min(420px,80%);
  text-align:center;backdrop-filter:none}
.tm-zoom{position:absolute;right:14px;bottom:64px;z-index:3;display:flex;flex-direction:column;gap:6px}
.tm-zoom button{width:34px;height:34px;background:rgba(25,34,56,.92);
  border:1px solid var(--line);color:var(--text);font-size:16px;cursor:pointer;backdrop-filter:none}
.tm-zoom button:hover{border-color:var(--track)}
.tm-baserow{display:flex;gap:5px}
.tm-basebtn{flex:1;background:var(--panel-2);border:1px solid var(--line);color:var(--muted);
  padding:5px 4px;font-size:10.5px;font-family:'Poppins',sans-serif;cursor:pointer}
.tm-basebtn.on{border-color:var(--track);color:var(--text);background:rgba(55,166,230,.15)}
.tm-wind{position:absolute;top:14px;right:14px;z-index:3;background:rgba(25,34,56,.9);border:1px solid var(--line);
  padding:10px 13px;display:flex;gap:11px;align-items:center;backdrop-filter:none}
.tm-wind .wv{font-family:'Poppins',sans-serif;font-size:10.5px;color:var(--muted);line-height:1.6}
.tm-wind .wv b{color:var(--text)}
.tm-legend{position:absolute;bottom:14px;left:14px;z-index:3;background:rgba(25,34,56,.9);border:1px solid var(--line);
  padding:9px 13px;font-size:11px;color:var(--muted);display:flex;gap:14px;flex-wrap:wrap;backdrop-filter:none}
.tm-legend span{display:inline-flex;align-items:center;gap:6px}
.tm-legend .tm-credit{flex-basis:100%;font-size:10px;color:var(--faint)}
.tm-legend .tm-credit a{color:var(--faint);text-decoration:underline}
.tm-legend .tm-credit a:hover{color:var(--muted)}
.tm-legend i{width:9px;height:9px;display:inline-block}
.tm-panel{width:380px;flex-shrink:0;border-left:1px solid var(--line);overflow:auto;padding:20px 20px 30px}
.tm-step{font-family:'Poppins',sans-serif;font-size:10px;letter-spacing:.14em;color:var(--plume-b);margin-bottom:8px}
.tm-panel h3{font-family:'Poppins',sans-serif;font-size:18px;font-weight:600;margin-bottom:8px}
.tm-panel p{font-size:13px;color:var(--muted);line-height:1.6;margin-bottom:10px}
.tm-panel p b{color:var(--text)}
.tm-meta{background:var(--panel-2);border:1px solid var(--line);padding:12px 14px;
  font-family:'Poppins',sans-serif;font-size:11px;color:var(--muted);line-height:1.9;margin-bottom:12px}
.tm-meta b{color:var(--text);font-weight:600}
.tm-btn{display:block;width:100%;background:#FFC400;color:#000000;
  color:#192238;border:none;padding:12px 16px;cursor:pointer;
  font-family:'Poppins',sans-serif;font-weight:600;font-size:14px;margin-top:6px}
.tm-btn:hover{filter:brightness(1.08)}
.tm-btn.alt{background:var(--panel-2);color:var(--muted);border:1px solid var(--line)}
.tm-btn.alt:hover{color:var(--text);border-color:var(--track)}
.tm-btn:disabled{opacity:.35;cursor:not-allowed}
.tm-opt{display:block;width:100%;text-align:left;background:var(--panel-2);border:1px solid var(--line);
  color:var(--muted);padding:11px 13px;margin-bottom:8px;cursor:pointer;
  font-size:13px;font-family:'Poppins',sans-serif;line-height:1.45}
.tm-opt:hover{border-color:var(--track)}
.tm-opt.good{border-color:var(--good);color:var(--text)}
.tm-opt.bad{border-color:var(--plume-a);color:var(--text)}
.tm-fb{padding:11px 14px;font-size:12.5px;line-height:1.55;margin:10px 0}
.tm-fb.good{background:rgba(19,206,116,.1);border:1px solid rgba(19,206,116,.4);color:var(--text)}
.tm-fb.warn{background:rgba(255,196,0,.1);border:1px solid rgba(255,196,0,.4);color:var(--text)}
.tm-gem{cursor:pointer}
.tm-gem:hover circle{stroke:#fff;stroke-width:2}
@media(max-width:840px){
  .tm{overflow:hidden}
  .tm-head{padding:9px 12px;gap:10px}
  .tm-body{flex-direction:column;min-height:0}
  .tm-mapcol{flex:0 0 auto;min-height:0;display:block}
  .tm-map{display:block;width:100%;height:240px;max-height:240px;flex:none}
  .tm-panel{width:100%;border-left:none;border-top:1px solid var(--line);
    flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 24px}
  .tm-layers{top:8px;left:8px;padding:6px 9px;min-width:0}
  .tm-layers-k{display:none}
  .tm-lrow{gap:7px;padding:3px 0}
  .tm-lname{font-size:10.5px}
  .tm-sw{width:24px;height:14px}
  .tm-sw i{width:9px;height:9px;top:1.5px;left:2px}
  .tm-sw.on i{left:12px}
  .tm-legend{font-size:9px;line-height:1.35;padding:5px 10px;gap:3px 10px}
  .tm-legend i{width:8px;height:8px}
  .tm-credit{font-size:8.5px}
  .tm-panel{padding:10px 14px 16px}
  .tm-step{font-size:9px;margin-bottom:5px}
  .tm-panel h3{font-size:16.5px;margin-bottom:5px}
  .tm-panel p{font-size:12.5px;line-height:1.5;margin-bottom:8px}
  .tm-meta{padding:9px 12px;font-size:11px;line-height:1.75;margin-bottom:10px}
}
@media(max-width:840px){
  .results{padding:10px 14px 6px}
  .srm{aspect-ratio:auto;height:240px;min-height:0;max-height:240px}
  .hl-wrap{display:none}
  .mrail{padding:8px 14px 12px}
  .mrail-head .disp{font-size:14px}
  .mrail-sub{font-size:10px;margin-bottom:8px}
  .mcards{display:grid;grid-template-columns:1fr 1fr;gap:6px}
  .mcard{padding:6px 8px;gap:7px}
  .mc-role{display:none}
  .mc-name{font-size:11.5px}
  .mc-glyph{width:20px}
  .mc-pills .pill{font-size:7.5px;padding:1.5px 5px}
  .collab-card{margin-top:8px;padding:9px 11px 11px}
  .cc-t{font-size:12.5px;margin-bottom:3px}
  .cc-x{font-size:10.5px;line-height:1.45;margin-bottom:8px}
  .cc-btn{font-size:11.5px;padding:8px 11px}
}

/* guided tour */
.tourbtn{white-space:nowrap;display:inline-flex;align-items:center;gap:8px;
  background:var(--track);border:none;color:#000000;
  font-family:'Poppins',sans-serif;font-weight:600;font-size:13.5px;
  padding:10px 18px;cursor:pointer;transition:filter .15s;
  box-shadow:none;animation:tourpulse 2.2s ease-in-out 3}
.tourbtn:hover{filter:brightness(1.12)}
@keyframes tourpulse{0%,100%{box-shadow:none}50%{box-shadow:none}}
.tourbtn .tri{width:0;height:0;border-left:8px solid #000000;border-top:5px solid transparent;border-bottom:5px solid transparent}
.tour-block{position:fixed;inset:0;z-index:75}
.tour-spot{position:fixed;z-index:78;border:2px solid var(--plume-b);
  box-shadow:0 0 0 9999px rgba(25,34,56,.75);
  pointer-events:none;transition:all .25s ease}
.tour-tip{position:fixed;z-index:85;width:min(340px,calc(100vw - 32px));
  background:var(--panel);border:1px solid var(--line);
  padding:18px 20px;box-shadow:none}
.tour-tip h4{font-family:'Poppins',sans-serif;font-size:15.5px;font-weight:600;margin-bottom:6px}
.tour-tip p{font-size:13px;color:var(--muted);line-height:1.55}
.tour-tip p b{color:var(--text)}
.tour-nav{display:flex;align-items:center;gap:10px;margin-top:14px}
.tour-nav .cnt{font-family:'Poppins',sans-serif;font-size:10px;color:var(--faint);
  letter-spacing:.1em;margin-right:auto}
.tour-nav button{font-family:'Poppins',sans-serif;font-weight:600;font-size:12.5px;
  padding:8px 14px;cursor:pointer;border:none}
.tour-nav .nx{background:#FFC400;color:#000000;color:#192238}
.tour-nav .bk{background:none;border:1px solid var(--line);color:var(--muted)}
.tour-nav .sk{background:none;border:none;color:var(--faint);font-size:12px;padding:8px 4px}
.tour-nav .sk:hover{color:var(--text)}
.tour-center{position:fixed;inset:0;z-index:85;display:flex;align-items:center;justify-content:center;
  background:rgba(25,34,56,.75);padding:20px}
/* embedded (iframe) mode: vh units feed back into iframe-resizer, so pin heights */
.emb{min-height:auto}
.emb .filters{position:static;height:auto;max-height:820px}
@media(min-width:841px){.emb .results{min-height:560px}}
.emb .rail-brand{display:none}
.emb .mrail{position:static;max-height:none}
.emb .hshow-stage{max-height:560px}
.emb .tm{position:absolute;inset:auto;left:0;right:0;top:var(--emb-top,0px);height:var(--emb-vh,640px)}
.emb.tm-open .shell,.emb.tm-open .wf,.emb.tm-open .hero{display:none}
.emb.tm-open .tm{position:relative;inset:auto;top:auto;left:auto;right:auto;height:var(--emb-vh,640px)}
.emb .ovl{position:absolute;inset:auto;left:0;right:0;top:var(--emb-top,0px);height:var(--emb-vh,640px)}
.emb .tour-center{position:absolute;inset:auto;left:0;right:0;top:var(--emb-top,0px);height:var(--emb-vh,640px)}
.emb .modal{max-height:calc(var(--emb-vh,640px) - 40px)}
@media(max-width:840px){
  .emb .shell{flex-direction:column}
  .emb .filters{position:static;transform:none;width:100%;height:auto;max-height:none;
    border-right:none;border-bottom:1px solid var(--line);z-index:auto;padding:16px 18px}
  .emb .results{width:100%;min-height:0}
  .emb .mrail{width:100%;border-left:none;border-top:1px solid var(--line)}
  .emb .fab{display:none}
  .emb .tm-map{min-height:240px}
  .emb .ftoggle{display:flex;width:100%;align-items:center;justify-content:space-between;
    background:var(--panel);border:1px solid var(--line);color:var(--text);
    font-family:'Poppins',sans-serif;font-weight:600;font-size:13px;padding:11px 14px;cursor:pointer}
  .emb .ftoggle span:last-child{color:var(--plume-b)}
  .emb .filters:not(.open) > *:not(.ftoggle){display:none}
  .emb .filters{background:var(--panel)}
  .emb .filters.open{max-height:calc(var(--emb-vh,640px)/2);overflow:auto;
    border-bottom:2px solid var(--plume-b)}
  .emb .filters.open .ftoggle{position:sticky;top:0;z-index:2;margin:0 0 14px;
    box-shadow:0 6px 12px rgba(25,34,56,.9)}
  .emb .tour-tip{position:absolute !important;left:12px !important;right:12px !important;
    width:auto !important;top:calc(var(--emb-top,0px) + 10px) !important;
    transform:none !important;max-height:calc(var(--emb-vh,640px) - 20px);overflow:auto}
  .nextcard{flex-direction:column;align-items:stretch;gap:12px}
  .nextcard .tx{max-width:none}
  .nextbtns{display:flex;flex-direction:column;gap:8px;width:100%}
  .nextbtns .nextbtn{width:100%}
  .tm-launch{flex-direction:column;align-items:stretch;gap:10px}
  .tm-launch button{width:100%}
  .tm-tilenote{display:none}
  .tm-legend{position:static;width:100%;max-width:none;border:none;border-top:1px solid var(--line);
    background:var(--panel);font-size:9.5px;line-height:1.5;padding:7px 12px;
    display:flex;flex-wrap:wrap;gap:4px 14px}
}
.emb .tm-map{min-height:460px}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
`;

/* ————— satellite glyphs (inline SVG, no external icons) ————— */
function Glyph({ kind, size = 54 }) {
  const grad = (
    <defs>
      <linearGradient id={"g" + kind} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E04B00" /><stop offset="1" stopColor="#FFC400" />
      </linearGradient>
    </defs>
  );
  const body = "url(#g" + kind + ")";
  if (kind === "area") {
    // area mapper: satellite over a wide swath
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">{grad}
        <path d="M8 50 Q32 38 56 50" fill="none" stroke="#37A6E6" strokeWidth="2" strokeDasharray="3 4" />
        <path d="M4 56 Q32 42 60 56" fill="none" stroke="#626E88" strokeWidth="2" />
        <rect x="26" y="16" width="12" height="14" rx="2.5" fill={body} />
        <rect x="8" y="19" width="14" height="8" rx="1.5" fill="#37A6E6" opacity=".85" />
        <rect x="42" y="19" width="14" height="8" rx="1.5" fill="#37A6E6" opacity=".85" />
        <line x1="22" y1="23" x2="26" y2="23" stroke="#B0B7C6" strokeWidth="2" />
        <line x1="38" y1="23" x2="42" y2="23" stroke="#B0B7C6" strokeWidth="2" />
        <circle cx="32" cy="33" r="2.4" fill="#FFC400" />
      </svg>
    );
  }
  if (kind === "tasked") {
    // tasked imager: satellite with a targeting reticle
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">{grad}
        <circle cx="32" cy="46" r="9" fill="none" stroke="#37A6E6" strokeWidth="1.6" />
        <circle cx="32" cy="46" r="3" fill="#E04B00" />
        <line x1="32" y1="33" x2="32" y2="40" stroke="#37A6E6" strokeWidth="1.4" />
        <line x1="21" y1="46" x2="26" y2="46" stroke="#37A6E6" strokeWidth="1.4" />
        <line x1="38" y1="46" x2="43" y2="46" stroke="#37A6E6" strokeWidth="1.4" />
        <rect x="26" y="10" width="12" height="13" rx="2.5" fill={body} />
        <rect x="9" y="12.5" width="13" height="8" rx="1.5" fill="#37A6E6" opacity=".85" />
        <rect x="42" y="12.5" width="13" height="8" rx="1.5" fill="#37A6E6" opacity=".85" />
        <line x1="22" y1="16.5" x2="26" y2="16.5" stroke="#B0B7C6" strokeWidth="2" />
        <line x1="38" y1="16.5" x2="42" y2="16.5" stroke="#B0B7C6" strokeWidth="2" />
      </svg>
    );
  }
  // default point-source imager: satellite with a narrow beam onto a plume point
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">{grad}
      <path d="M28 30 L32 52 L36 30 Z" fill="#37A6E6" opacity=".28" />
      <circle cx="32" cy="53" r="3" fill="#E04B00" />
      <rect x="26" y="12" width="12" height="14" rx="2.5" fill={body} />
      <rect x="9" y="15" width="13" height="8" rx="1.5" fill="#37A6E6" opacity=".85" />
      <rect x="42" y="15" width="13" height="8" rx="1.5" fill="#37A6E6" opacity=".85" />
      <line x1="22" y1="19" x2="26" y2="19" stroke="#B0B7C6" strokeWidth="2" />
      <line x1="38" y1="19" x2="42" y2="19" stroke="#B0B7C6" strokeWidth="2" />
    </svg>
  );
}

/* ————— sensor library (same content as v1, plus links & glyph kinds) ————— */
const SENSORS = [
  {
    id: "tanager", name: "Tanager-1", sub: "Carbon Mapper", agency: "Carbon Mapper / Planet / JPL",
    role: "Point-source imager", glyph: "point",
    res: "~30 m", revisit: "Tasked constellation (growing)", threshold: "~100–200 kg CH₄/h",
    access: "open", portal: "data.carbonmapper.org (detected plumes free); tasking via Planet",
    url: "https://data.carbonmapper.org",
    note: "Detected plumes are published openly; guaranteed coverage of your assets requires commercial tasking. The playbook's first pick for finding and attributing coal mine plumes.",
  },
  {
    id: "emit", name: "EMIT", sub: "ISS", agency: "NASA JPL",
    role: "Point-source imager", glyph: "point",
    res: "~60 m", revisit: "Irregular (ISS orbit, ±52° lat)", threshold: "~100–500 kg CH₄/h",
    access: "open", portal: "NASA Earthdata / EMIT Open Data Portal",
    url: "https://earth.jpl.nasa.gov/emit/",
    note: "Imaging spectrometer flown for mineral dust that turned out to be an excellent free methane imager — it has captured coal-mine vent plumes in China, Australia and elsewhere. Coverage is opportunistic, not guaranteed.",
  },
  {
    id: "prisma", name: "PRISMA", sub: "", agency: "ASI (Italy)",
    role: "Point-source imager", glyph: "tasked",
    res: "30 m", revisit: "Taskable, ~29-day repeat", threshold: "~500 kg–1 t CH₄/h",
    access: "ondemand", portal: "ASI PRISMA portal (registration + tasking request)",
    url: "https://prisma.asi.it",
    note: "Free hyperspectral tasking if your request is accepted — good for targeted looks at specific mine vents.",
  },
  {
    id: "enmap", name: "EnMAP", sub: "", agency: "DLR (Germany)",
    role: "Point-source imager", glyph: "tasked",
    res: "30 m", revisit: "Taskable, ~27-day repeat", threshold: "~500 kg–1 t CH₄/h",
    access: "ondemand", portal: "EnMAP portal (scientific proposal)",
    url: "https://www.enmap.org",
    note: "Similar niche to PRISMA; access via a light scientific proposal process.",
  },
  {
    id: "ghgsat", name: "GHGSat", sub: "constellation", agency: "GHGSat (commercial)",
    role: "Point-source imager", glyph: "point",
    res: "~25–50 m", revisit: "Tasked; ~daily capacity over priority sites", threshold: "~100–200 kg CH₄/h",
    access: "commercial", portal: "Commercial contract; limited free scenes via ESA TPM & IMEO",
    url: "https://www.ghgsat.com",
    note: "The most mature commercial option; has repeatedly imaged coal-mine ventilation shafts, including underground mines in Poland and China.",
  },
  {
    id: "wv3", name: "WorldView-3", sub: "", agency: "Maxar (commercial)",
    role: "Point-source imager", glyph: "tasked",
    res: "3.7 m SWIR", revisit: "Tasked", threshold: "~100–500 kg CH₄/h, very fine plume structure",
    access: "commercial", portal: "Maxar tasking",
    url: "https://www.maxar.com",
    note: "Highest spatial detail — can separate individual ventilation shafts and drainage stacks metres apart when you need attribution inside a dense mine complex.",
  },
  {
    id: "tropomi", name: "TROPOMI", sub: "Sentinel-5P", agency: "ESA / Copernicus",
    role: "Area flux mapper", glyph: "area",
    res: "5.5 × 7 km", revisit: "Daily, global", threshold: "~5–10 t CH₄/h (single pass); smaller with averaging",
    access: "open", portal: "Copernicus Data Space Ecosystem",
    url: "https://dataspace.copernicus.eu",
    note: "The workhorse for national comparisons and screening context. Observes every country the same way every day; too coarse to pin a plume on one shaft.",
  },
  {
    id: "methanesat", name: "MethaneSAT", sub: "archive", agency: "EDF / MethaneSAT LLC",
    role: "Basin mapper", glyph: "area",
    res: "~100 m × 400 m", revisit: "Mission ended June 2025 — archive only", threshold: "Basin-scale fluxes incl. diffuse sources",
    access: "open", portal: "Public dataset on Google Earth Engine",
    url: "https://www.methanesat.org",
    note: "Contact was lost in June 2025, but its 2024–25 archive remains useful where targets were observed — it bridged the gap between TROPOMI and point-source imagers.",
  },
];


/* ————— reported vs satellite coal CH4, 2023 (Tg/yr = Mt/yr) —————
   Source: East et al. 2025, Nature Communications
   with UNFCCC prior estimates (Supplementary Data S1, Coal sector). */
const COAL_DATA = [
  { c: "China", iso: "CHN", major: true, rep: 21.2, sat: 14.0, lo: 13.1, hi: 14.6, year: 2014, shen: { rep: 21.05, sat: 18.86, lo: 16.45, hi: 23.11 }, worden: { rep: 18.5, repU: 5.9, sat: 10.1, satU: 1.6, dofs: 26.5 }, note: "East et al. (2025) attribute about 60% of their global coal methane estimate to China; China produces roughly half the world's coal." },
  { c: "United States", iso: "USA", major: true, rep: 1.9, sat: 2.1, lo: 1.9, hi: 2.1, year: 2021, shen: { rep: 2.13, sat: 2.6, lo: 2.06, hi: 3.14 }, worden: { rep: 3.0, repU: 0.5, sat: 2.8, satU: 0.4, dofs: 32.2 }, note: "East et al. (2025) report little change to the U.S. coal figure in their inversion." },
  { c: "Russia", iso: "RUS", major: true, rep: 2.5, sat: 1.8, lo: 1.6, hi: 2.3, year: 2021, shen: { rep: 2.74, sat: 1.95, lo: 1.38, hi: 2.93 }, worden: { rep: 2.5, repU: 0.9, sat: 3.6, satU: 0.5, dofs: 35.8 }, note: "East et al. (2025) flag particularly large uncertainty over Russia: satellite observations are sparse at high latitudes." },
  { c: "India", iso: "IND", major: true, rep: 0.9, sat: 1.5, lo: 1.3, hi: 1.6, year: 2016, shen: { rep: 0.88, sat: 1.16, lo: 0.99, hi: 1.51 }, worden: { rep: 0.84, repU: 0.38, sat: 0.91, satU: 0.37, dofs: 20.8 }, note: "India's most recent UNFCCC coal figure dates from 2016; the satellite estimate is for 2023." },
  { c: "Australia", iso: "AUS", major: true, rep: 1.0, sat: 0.9, lo: 0.9, hi: 0.9, year: 2021, shen: { rep: 0.9, sat: 1.65, lo: 1.12, hi: 2.46 }, worden: { rep: 1.0, repU: 0.3, sat: 1.7, satU: 0.2, dofs: 6.9 }, note: "East et al. (2025) report 0.9 Mt for Australia against a reported 1.0 Mt, with a tight ensemble range." },
  { c: "Poland", iso: "POL", major: true, rep: 0.6, sat: 0.4, lo: 0.4, hi: 0.5, year: 2021, shen: { rep: 0.66, sat: 0.25, lo: 0.05, hi: 0.6 }, worden: { rep: 0.52, repU: 0.17, sat: 0.42, satU: 0.16, dofs: 0.9 }, note: "Ember's satellite work on Poland (see the precedents) focuses on facility-level venting rather than the national total shown here." },
  { c: "Colombia", iso: "COL", major: true, rep: 0.2, sat: 0.3, lo: 0.3, hi: 0.5, year: 2018, shen: { rep: 0.31, sat: 0.58, lo: 0.13, hi: 2.04 }, worden: { rep: 0.37, repU: 0.14, sat: 0.32, satU: 0.14, dofs: 5.0 }, note: "" },
  { c: "Indonesia", iso: "IDN", major: true, rep: 0.1, sat: 0.2, lo: 0.1, hi: 0.2, year: 2000, shen: { rep: 0.2, sat: 0.75, lo: 0.11, hi: 2.72 }, worden: { rep: 0.14, repU: 0.05, sat: 0.13, satU: 0.05, dofs: 16.1 }, note: "East et al. (2025) state their inversion could not evaluate Indonesia's reported coal emissions: ocean surfaces and extensive cloud cover leave too few usable observations." },
  { c: "Mozambique", iso: "MOZ", major: true, rep: 0, sat: 0.2, lo: 0.0, hi: 0.2, year: 2016, shen: { rep: 0.18, sat: 0.13, lo: 0.02, hi: 0.35 }, worden: { rep: 0.02, repU: 0.01, sat: 0.02, satU: 0.01, dofs: 1.4 }, note: "East et al. (2025) list coal in Mozambique among sectors with averaging-kernel sensitivity below 0.5 — the satellite only weakly constrains this figure." },
  { c: "North Korea", iso: "PRK", major: true, rep: 0.3, sat: 0.2, lo: 0.2, hi: 0.3, year: 2002, worden: { rep: 0.48, repU: 0.27, sat: 0.63, satU: 0.22, dofs: 0.6 }, note: "" },
  { c: "South Africa", iso: "ZAF", major: true, rep: 0.1, sat: 0.2, lo: 0.1, hi: 0.2, year: 2017, shen: { rep: 1.17, sat: 0.61, lo: 0.26, hi: 1.01 }, worden: { rep: 0.43, repU: 0.19, sat: 0.71, satU: 0.13, dofs: 3.0 }, note: "" },
  { c: "Turkey", iso: "TUR", major: true, rep: 0.2, sat: 0.2, lo: 0.1, hi: 0.2, year: 2021, shen: { rep: 0.27, sat: 0.2, lo: 0.12, hi: 0.28 }, worden: { rep: 0.22, repU: 0.04, sat: 0.23, satU: 0.04, dofs: 2.0 }, note: "" },
  { c: "Ukraine", iso: "UKR", major: true, rep: 0.4, sat: 0.2, lo: 0.1, hi: 0.2, year: 2021, shen: { rep: 0.48, sat: 0.3, lo: 0.05, hi: 0.72 }, worden: { rep: 0.66, repU: 0.2, sat: 0.57, satU: 0.19, dofs: 1.3 }, note: "" },
  { c: "Brazil", iso: "BRA", major: true, worden: { rep: 0.05, repU: 0.02, sat: 0.05, satU: 0.02 }, rep: 0, sat: 0.1, lo: 0.0, hi: 0.1, year: 2016, note: "" },
  { c: "Czechia", iso: "CZE", major: true, rep: 0.1, sat: 0.1, lo: 0.1, hi: 0.1, year: 2021, worden: { rep: 0.29, repU: 0.12, sat: 0.23, satU: 0.11, dofs: 0.3 }, note: "" },
  { c: "Japan", iso: "JPN", major: true, rep: 0, sat: 0.1, lo: 0.0, hi: 0.1, year: 2021, worden: { rep: 0.02, repU: 0.0, sat: 0.02, satU: 0.0 }, note: "" },
  { c: "Kazakhstan", iso: "KAZ", major: true, rep: 0.3, sat: 0.1, lo: 0.1, hi: 0.3, year: 2021, shen: { rep: 0.28, sat: 1.35, lo: 0.85, hi: 2.02 }, worden: { rep: 0.9, repU: 0.38, sat: 1.2, satU: 0.3, dofs: 1.9 }, note: "East et al. (2025) report a wide ensemble range for Kazakhstan (0.1–0.3 Mt); satellite observations are sparse at high latitudes." },
  { c: "Mongolia", iso: "MNG", major: true, rep: 0, sat: 0.1, lo: 0.0, hi: 0.3, year: 2006, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0, dofs: 0.3 }, note: "" },
  { c: "Romania", iso: "ROU", major: true, rep: 0.2, sat: 0.1, lo: 0.1, hi: 0.1, year: 2021, shen: { rep: 0.22, sat: 0.16, lo: 0.01, hi: 0.4 }, worden: { rep: 0.24, repU: 0.1, sat: 0.19, satU: 0.1, dofs: 0.7 }, note: "" },
  { c: "Vietnam", iso: "VNM", major: true, rep: 0.1, sat: 0.1, lo: 0.0, hi: 0.1, year: 2013, shen: { rep: 0.11, sat: 0.27, lo: 0.07, hi: 0.55 }, worden: { rep: 0.09, repU: 0.03, sat: 0.09, satU: 0.03, dofs: 1.7 }, note: "" },
  { c: "Mexico", iso: "MEX", major: true, rep: 0.1, sat: 0.0, lo: 0.0, hi: 0.1, year: 2013, shen: { rep: 0.23, sat: 0.28, lo: 0.23, hi: 0.32 }, worden: { rep: 0.09, repU: 0.04, sat: 0.12, satU: 0.04, dofs: 3.7 }, note: "" },
  { c: "Serbia", iso: "SRB", major: true, rep: 0.1, sat: 0.0, lo: 0.0, hi: 0.0, year: 1998, worden: { rep: 0.03, repU: 0.01, sat: 0.03, satU: 0.01, dofs: 0.2 }, note: "" },
  { c: "Bangladesh", iso: "BGD", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.01, sat: 0.01, satU: 0.01 }, note: "" },
  { c: "Botswana", iso: "BWA", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.01, sat: 0.01, satU: 0.01 }, note: "" },
  { c: "Bulgaria", iso: "BGR", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.03, repU: 0.01, sat: 0.03, satU: 0.01 }, note: "" },
  { c: "Canada", iso: "CAN", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.05, repU: 0.01, sat: 0.05, satU: 0.01 }, note: "" },
  { c: "Iran", iso: "IRN", rep: 0, sat: 0.0, lo: 0.0, hi: 0.1, year: null, worden: { rep: 0.02, repU: 0.0, sat: 0.02, satU: 0.0 }, note: "" },
  { c: "New Zealand", iso: "NZL", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Pakistan", iso: "PAK", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.06, repU: 0.04, sat: 0.06, satU: 0.04 }, shen: { rep: 0.04, sat: 0.07, lo: 0.04, hi: 0.11 }, note: "" },
  { c: "Philippines", iso: "PHL", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.04, repU: 0.01, sat: 0.04, satU: 0.01 }, note: "" },
  { c: "South Korea", iso: "KOR", rep: 0, sat: 0.0, lo: 0.0, hi: 0.1, year: null, worden: { rep: 0.02, repU: 0.01, sat: 0.02, satU: 0.01 }, note: "" },
  { c: "Tajikistan", iso: "TJK", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "United Kingdom", iso: "GBR", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.02, repU: 0.01, sat: 0.02, satU: 0.01 }, note: "" },
  { c: "Uzbekistan", iso: "UZB", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Venezuela", iso: "VEN", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, shen: { rep: 0.04, sat: 0.1, lo: 0.02, hi: 0.53 }, note: "" },
  { c: "Afghanistan", iso: "AFG", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.11, repU: 0.05, sat: 0.13, satU: 0.05 }, note: "" },
  { c: "Germany", iso: "DEU", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.1, repU: 0.03, sat: 0.1, satU: 0.03 }, shen: { rep: 0.01, sat: 0.11, lo: 0.01, hi: 0.28 }, note: "" },
  { c: "Nigeria", iso: "NGA", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.25, repU: 0.12, sat: 0.38, satU: 0.12 }, shen: { rep: 0.0, sat: 0.14, lo: 0.0, hi: 0.53 }, note: "" },
  { c: "Papua New Guinea", iso: "PNG", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Myanmar", iso: "MMR", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Thailand", iso: "THA", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.02, repU: 0.01, sat: 0.02, satU: 0.01 }, note: "" },
  { c: "Spain", iso: "ESP", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Chile", iso: "CHL", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Croatia", iso: "HRV", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.03, repU: 0.01, sat: 0.03, satU: 0.01 }, note: "" },
  { c: "Slovakia", iso: "SVK", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Slovenia", iso: "SVN", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "Greece", iso: "GRC", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.03, repU: 0.01, sat: 0.03, satU: 0.01 }, note: "" },
  { c: "Equatorial Guinea", iso: "GNQ", rep: 0, sat: 0.0, lo: 0.0, hi: 0.0, year: null, worden: { rep: 0.01, repU: 0.0, sat: 0.01, satU: 0.0 }, note: "" },
  { c: "North Macedonia", iso: "MKD", rep: null, sat: null, lo: null, hi: null, year: null, worden: { rep: 0.01, repU: 0.00, sat: 0.01, satU: 0.00 }, note: "" },
  { c: "Timor-Leste", iso: "TLS", rep: null, sat: null, lo: null, hi: null, year: null, worden: { rep: 0.01, repU: 0.00, sat: 0.01, satU: 0.00 }, note: "" },
  { c: "Svalbard & Jan Mayen", iso: "SJM", rep: null, sat: null, lo: null, hi: null, year: null, worden: { rep: 0.01, repU: 0.00, sat: 0.01, satU: 0.00 }, note: "" },
];


/* Reported-vs-satellite literature shown under the comparison chart.
   DOIs verified against the East et al. (2025) reference list and searches. */
const RELATED_GLOBAL = [
  { t: "East et al. 2025 — Worldwide national methane emissions vs UNFCCC reports (2023)", w: "The source of this chart's 2023 bars: global coal revised 24% below UNFCCC totals.", u: "https://doi.org/10.1038/s41467-025-67122-8" },
  { t: "Shen et al. 2023 — National quantifications of fuel-exploitation methane (2018–20)", w: "The direct predecessor: oil-gas 30% above UNFCCC totals; global coal 32.7 ± 5.2 Tg/yr.", u: "https://doi.org/10.1038/s41467-023-40671-6" },
  { t: "Deng et al. 2022 — UNFCCC inventories vs atmospheric inversions", w: "The first systematic country-by-country comparison of reported budgets against inversions.", u: "https://doi.org/10.5194/essd-14-1639-2022" },
  { t: "Worden et al. 2022 — 2019 methane budget per country", w: "The source of this chart's 2019¹ bars: Bayesian integration of satellite data with prior inventories, with per-country sensitivity (DOFS).", u: "https://acp.copernicus.org/articles/22/6811/2022/" },
  { t: "Tibrewal et al. 2024 — Oil, gas & coal across inventories and inversions", w: "Cross-compares bottom-up inventories with multiple top-down estimates by sector.", u: "https://doi.org/10.1038/s43247-023-01190-w" },
  { t: "Janardanan et al. 2024 — Country-level emissions and trends 2009–2020", w: "GOSAT + surface-observation inversions tracking national sectoral trends over a decade.", u: "https://doi.org/10.1088/1748-9326/ad2436" },
  { t: "IEA Global Methane Tracker", w: "Measurement- and satellite-informed estimates ~80% above the energy-sector total countries report to the UNFCCC; annual country pages with reported-vs-estimated deltas (e.g. Australian coal: ~1.7 Mt IEA vs 1.0 Mt reported).", u: "https://www.iea.org/reports/global-methane-tracker-2026" },
  { t: "UNEP IMEO Methane Data platform", w: "The observational evidence base (plumes, studies) UNEP uses to push measurement-based reporting.", u: "https://methanedata.unep.org" },
  { t: "Ember — Global Coal Mine Methane Review", w: "Coal-specific: GEM assets + satellite studies arguing systematic under-reporting in national inventories.", u: "https://ember-energy.org/latest-insights/global-coal-mine-methane-review-2026/" },
];
const RELATED_NATIONAL = [
  { g: "AUSTRALIA", t: "Sadavarte et al. 2021 — Bowen Basin coal mines quantified from TROPOMI", w: "Facility-level satellite estimates vs reported, incl. Hail Creek far above implied levels.", u: "https://doi.org/10.1021/acs.est.1c03976" },
  { g: "CHINA", t: "Chen et al. 2022 — National TROPOMI inversion of China", w: "First national inversion placing China's coal methane below inventory levels.", u: "https://doi.org/10.5194/acp-22-10809-2022" },
  { g: "CHINA", t: "Zhang et al. 2022 — Emission changes linked to policy drivers (PNAS)", w: "Ties observed changes in China's methane to coal-sector policy.", u: "https://doi.org/10.1073/pnas.2202742119" },
  { g: "CHINA · SHANXI", t: "High-resolution inversion of Shanxi coal methane (iScience 2023)", w: "Provincial-scale reported-vs-satellite comparison for Shanxi.", u: "https://www.sciencedirect.com/science/article/pii/S2589004223024525" },
];


/* ————— Try-Me attribution exercises: real Carbon Mapper plumes over coal mines
   on four continents. Coordinates are local metres relative to each case anchor
   (documented plume source, or scene centre where marked approximate).
   GEM features © Global Energy Monitor, Global Coal Mine Tracker. ————— */
const TRYME_CASES = [{"key": "poland", "id": "tan20250122t101106c00s4001-B", "variant": "point", "correctSet": ["M1261.P19"], "minePrefix": null, "mine": "KWK Knurów-Szczygłowice · JSW", "flag": "🇵🇱", "label": "Poland — drainage station", "loc": "highlat", "mtype": "underground", "geo": 50, "brief": "A winter-morning Tanager pass over Upper Silesia, Poland.", "detected": "2025-01-22 · 10:11 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 1053.9, "unc": 189.0, "wind": 2.03, "windFrom": 192.0, "place": "Upper Silesia, Poland", "anchorLat": 50.1855342, "anchorLon": 18.6353634, "img": {"x": -1847.4, "y": 1800.1, "w": 3087.9, "h": 3074.7}, "png": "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", "feats": [{"t": "poly", "pts": [[-541.7, 2109.6], [-2443.8, 776.2], [-2392.6, -2348.0], [-515.1, -2443.2], [5532.0, 995.8], [7339.9, 4190.8], [4778.3, 6226.5], [3899.1, 5330.8], [1823.8, 7922.3], [-496.6, 7873.3], [-541.7, 2109.6]], "id": "M1261.B1", "cat": "mine boundary", "sub": "underground", "d": "KWK Knurów-Szczygłowice Coal Mine"}, {"t": "pt", "x": 3982.9, "y": 2884.6, "id": "M1261.P1", "cat": "other", "sub": "shaft", "d": "Aniołki shaft"}, {"t": "pt", "x": 4023.3, "y": 2937.0, "id": "M1261.P2", "cat": "ventilation system", "sub": "vent", "d": "Aniołki shaft - vent"}, {"t": "pt", "x": 1426.1, "y": 4513.1, "id": "M1261.P3", "cat": "other", "sub": "shaft", "d": "Foch I shaft"}, {"t": "pt", "x": 1350.5, "y": 4583.0, "id": "M1261.P4", "cat": "other", "sub": "shaft", "d": "Foch II shaft"}, {"t": "pt", "x": 2921.9, "y": 3461.8, "id": "M1261.P5", "cat": "other", "sub": "shaft", "d": "Jan (III) shaft"}, {"t": "pt", "x": 3124.5, "y": 3445.6, "id": "M1261.P6", "cat": "other", "sub": "shaft", "d": "Paweł (II) shaft"}, {"t": "pt", "x": 2991.4, "y": 5896.2, "id": "M1261.P7", "cat": "ventilation system", "sub": "vent", "d": "Ruch Knurów shaft V"}, {"t": "pt", "x": 3029.2, "y": 5824.9, "id": "M1261.P8", "cat": "ventilation system", "sub": "vent", "d": "Ruch Knurów shaft V"}, {"t": "pt", "x": -78.0, "y": 141.4, "id": "M1261.P9", "cat": "other", "sub": "shaft", "d": "Ruch Szczygłowice shaft I"}, {"t": "pt", "x": -114.7, "y": 237.9, "id": "M1261.P10", "cat": "other", "sub": "shaft", "d": "Ruch Szczygłowice shaft II"}, {"t": "pt", "x": -184.6, "y": 432.1, "id": "M1261.P11", "cat": "other", "sub": "shaft", "d": "Ruch Szczygłowice shaft III"}, {"t": "pt", "x": -1594.7, "y": -857.4, "id": "M1261.P12", "cat": "ventilation system", "sub": "vent", "d": "Ruch Szczygłowice shaft IV"}, {"t": "pt", "x": 1992.3, "y": 1776.2, "id": "M1261.P13", "cat": "ventilation system", "sub": "vent", "d": "Ruch Szczygłowice shaft VI"}, {"t": "pt", "x": -166.8, "y": 575.8, "id": "M1261.P14", "cat": "ventilation system", "sub": "shaft", "d": "possible ventilation shafts"}, {"t": "pt", "x": -191.4, "y": 504.9, "id": "M1261.P15", "cat": "ventilation system", "sub": "shaft", "d": "possible ventilation shafts"}, {"t": "pt", "x": 2927.7, "y": 3312.2, "id": "M1261.P16", "cat": "degasification system", "sub": "gas to electric station", "d": "Co-generation plant"}, {"t": "pt", "x": 2868.9, "y": 3164.6, "id": "M1261.P17", "cat": "degasification system", "sub": "drainage station", "d": "Possible gas drainage station connected to co-generation plant"}, {"t": "pt", "x": -21.9, "y": 51.3, "id": "M1261.P18", "cat": "degasification system", "sub": "gas to electric station", "d": "Co-generation plant"}, {"t": "pt", "x": -13.2, "y": 3.6, "id": "M1261.P19", "cat": "degasification system", "sub": "drainage station", "d": "Possible gas drainage station connected to co-generation plant"}, {"t": "poly", "pts": [[4392.9, 6223.3], [7804.4, 3655.8], [8247.3, 5623.5], [8268.2, 6465.6], [7890.6, 7020.2], [8300.0, 7268.2], [8821.0, 7396.8], [8419.7, 8051.6], [8535.8, 9139.6], [8169.1, 10589.7], [9236.1, 11213.3], [8874.6, 11757.1], [6593.5, 12328.2], [5529.1, 12175.0], [5579.2, 11541.7], [5149.3, 10320.5], [4840.2, 9200.0], [3791.1, 8292.7], [1369.6, 7918.5], [3598.0, 5204.0], [4392.9, 6223.3]], "id": "M1471.B1", "cat": "mine boundary", "sub": "underground", "d": "KWK Sośnica Coal Mine"}, {"t": "pt", "x": 6172.8, "y": 7860.5, "id": "M1471.P3", "cat": "ventilation system", "sub": "vent", "d": "Shaft V"}, {"t": "pt", "x": 4368.6, "y": 7822.1, "id": "M1471.P4", "cat": "ventilation system", "sub": "shaft", "d": "Shaft VI"}, {"t": "pt", "x": 4329.6, "y": 7962.2, "id": "M1471.P6", "cat": "ventilation system", "sub": "shaft", "d": "Shaft Bojków"}, {"t": "pt", "x": 4277.9, "y": 7981.9, "id": "M1471.P7", "cat": "other", "sub": "mine entrance or exit", "d": "Shaft Podsadzkowy"}, {"t": "poly", "pts": [[11721.2, 289.5], [12351.0, 3347.9], [12302.2, 4395.8], [8257.1, 4392.6], [8004.8, 3650.7], [7345.1, 4208.9], [5505.5, 1029.1], [4534.3, 481.4], [8792.3, -2740.6], [11721.2, 289.5]], "id": "M1288.B1", "cat": "mine boundary", "sub": "underground", "d": "KWK Budryk Coal Mine"}, {"t": "pt", "x": 8798.7, "y": -1281.4, "id": "M1288.P1", "cat": "ventilation system", "sub": "shaft", "d": "Shaft I"}, {"t": "pt", "x": 8751.6, "y": -1418.9, "id": "M1288.P2", "cat": "ventilation system", "sub": "vent", "d": "Shaft II"}, {"t": "pt", "x": 8906.6, "y": -1496.6, "id": "M1288.P3", "cat": "ventilation system", "sub": "shaft", "d": "Shaft III"}, {"t": "pt", "x": 8399.7, "y": -1361.5, "id": "M1288.P8", "cat": "degasification system", "sub": "combined heat and power plant", "d": "Possible cogeneration plant at Shaft II"}]}, {"key": "usa", "id": "tan20251012t172136c30s4001-F", "variant": "point", "correctSet": ["M1397.P10"], "minePrefix": null, "mine": "No. 4 Coal Mine (Brookwood) · Warrior Met", "flag": "🇺🇸", "label": "USA — ventilation shaft", "loc": "other", "mtype": "underground", "geo": 50, "brief": "A deep longwall met-coal mine in Alabama — note what happens when the buffer comes up empty.", "detected": "2025-10-12 · 17:21 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 1446.8, "unc": 309.7, "wind": 2.58, "windFrom": 346.3, "place": "Alabama, United States", "anchorLat": 33.4376232, "anchorLon": -87.3909653, "img": {"x": -1362.6, "y": 1170.6, "w": 3009.3, "h": 3032.2}, "png": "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", "feats": [{"t": "poly", "pts": [[-3635.0, -1409.7], [-950.3, -3552.2], [-753.5, -5111.2], [947.4, -9463.0], [-164.2, -9950.9], [979.8, -11867.2], [358.8, -12257.5], [1698.2, -14271.5], [3691.6, -13620.8], [4214.1, -14108.1], [8460.6, -13946.3], [7775.5, -12743.9], [7810.0, -9787.7], [8300.8, -8521.2], [6994.2, -7968.6], [8563.7, -6280.6], [7028.8, -3811.9], [7323.1, -3519.8], [6310.3, -1928.3], [6931.7, -1636.2], [6277.9, -856.6], [2778.0, 2099.6], [387.3, 5153.5], [-1577.1, 4568.5], [-4260.6, 2423.5], [-4686.7, 2650.7], [-5407.0, 2292.9], [-3635.0, -1409.7]], "id": "M1397.B1", "cat": "mine boundary", "sub": "underground", "d": "No. 4 Coal Mine (AL)"}, {"t": "pt", "x": 4726.2, "y": -8400.3, "id": "M1397.P3", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 4594.6, "y": -3454.8, "id": "M1397.P4", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": -2332.3, "y": -1043.4, "id": "M1397.P5", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 7782.3, "y": -7362.4, "id": "M1397.P6", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": 1462.6, "y": -6198.3, "id": "M1397.P7", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": 5192.9, "y": -7879.3, "id": "M1397.P8", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": 5042.9, "y": -3284.2, "id": "M1397.P9", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": 58.7, "y": -51.5, "id": "M1397.P10", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": -797.1, "y": -1244.3, "id": "M1397.P11", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 4960.0, "y": -8383.7, "id": "M1397.P14", "cat": "degasification system", "sub": "gas well", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": 2998.5, "y": -5794.8, "id": "M1397.P15", "cat": "degasification system", "sub": "gas well", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": 1151.7, "y": -5727.8, "id": "M1397.P16", "cat": "degasification system", "sub": "gas well", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": 5262.2, "y": -8155.1, "id": "M1397.P17", "cat": "degasification system", "sub": "gas well", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": 1000.5, "y": -4123.8, "id": "M1397.P18", "cat": "degasification system", "sub": "gas well", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": 4242.3, "y": -4907.4, "id": "M1397.P19", "cat": "degasification system", "sub": "gas well", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": 6625.9, "y": -6772.0, "id": "M1397.P20", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage station"}, {"t": "pt", "x": 5178.7, "y": -8674.1, "id": "M1397.P21", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage station"}, {"t": "pt", "x": -722.9, "y": -1089.5, "id": "M1397.P22", "cat": "other", "sub": "mine entrance or exit", "d": "possible mine shaft"}, {"t": "pt", "x": 1379.1, "y": -5856.4, "id": "M1397.P24", "cat": "ventilation system", "sub": "shaft", "d": "possible ventilation shaft"}, {"t": "pt", "x": 7142.8, "y": -6768.2, "id": "M1397.P25", "cat": "ventilation system", "sub": "shaft", "d": "possible ventilation shaft"}, {"t": "poly", "pts": [[2285.3, 12090.2], [2717.1, 12067.4], [2709.7, 11692.8], [2301.0, 11692.6], [2317.5, 10079.5], [1878.0, 10071.5], [1870.7, 9291.7], [2287.1, 9276.7], [2249.1, 8053.4], [3081.4, 8046.3], [3096.8, 8466.8], [3489.8, 8459.4], [3482.2, 8054.1], [3898.4, 8054.4], [3906.2, 7628.0], [3505.4, 7643.2], [3513.6, 6825.0], [3082.1, 6817.2], [3112.7, 7230.2], [2704.2, 7230.0], [2720.9, 5219.2], [3583.8, 5234.9], [3553.4, 4424.6], [3961.6, 4424.7], [3938.7, 4027.2], [3553.5, 4027.1], [3538.3, 3606.6], [5148.0, 3637.7], [5156.8, 2041.3], [6758.6, 2026.3], [6735.7, 1200.7], [7129.4, 1177.9], [7137.2, 375.0], [7922.7, 344.5], [7938.1, 772.6], [8338.6, 765.0], [8338.5, 336.9], [9170.1, 336.9], [9146.8, -534.6], [9562.5, -519.3], [9554.7, -924.6], [9970.4, -924.6], [9978.3, -542.3], [10755.7, -565.4], [10779.0, 252.4], [10347.9, 275.5], [10371.1, 657.7], [10756.1, 657.6], [10771.6, 1085.7], [12384.3, 1045.9], [12384.5, 1420.6], [13201.0, 1412.7], [13609.4, 1802.4], [16412.3, 1716.4], [16443.8, 2511.6], [17668.2, 2525.6], [17661.3, 3351.2], [17253.2, 3351.7], [17262.1, 4537.9], [16845.9, 4568.9], [16831.3, 5746.6], [16353.4, 5747.2], [16353.2, 5364.8], [16029.5, 5365.1], [16022.2, 5801.0], [15629.2, 5816.7], [15631.4, 8637.7], [13997.6, 8654.2], [13997.4, 8241.3], [12379.4, 8288.0], [12406.7, 7072.4], [12275.6, 6957.9], [11713.0, 6461.1], [11466.3, 6400.1], [11227.5, 6469.0], [10942.4, 6576.2], [10873.1, 6683.2], [10734.4, 6843.8], [10364.7, 7080.9], [10372.7, 8349.9], [9956.8, 8370.1], [9957.2, 11168.3], [10350.3, 11160.5], [10373.5, 11542.8], [10758.9, 11573.2], [10736.3, 13163.3], [7101.8, 13301.4], [7117.3, 13714.2], [6693.2, 13721.7], [6708.6, 14302.9], [5906.7, 14295.0], [5899.0, 14103.8], [5112.6, 14103.6], [5112.7, 13683.1], [4318.6, 13675.2], [4311.1, 13277.6], [2291.2, 13299.7], [2285.3, 12090.2]], "id": "M1068.B1", "cat": "mine boundary", "sub": "underground", "d": "Shoal Creek Coal Mine"}, {"t": "pt", "x": 7011.2, "y": 7801.0, "id": "M1068.P12", "cat": "degasification system", "sub": "drainage station", "d": "possible mine gas drainage infrastructure"}, {"t": "pt", "x": 6302.6, "y": 8327.2, "id": "M1068.P13", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": 8839.9, "y": 2127.2, "id": "M1068.P24", "cat": "other", "sub": "not coal mine related", "d": "very likely Southern Natural Gas Pipeline infrastructure"}, {"t": "poly", "pts": [[13927.2, -17004.6], [14319.0, -16705.3], [14138.9, -16015.8], [14832.1, -15357.2], [14832.9, -14638.1], [16339.4, -14010.5], [16219.7, -13291.4], [22222.2, -8537.9], [18070.1, -3170.5], [19307.1, -2633.1], [16898.5, 185.2], [14242.4, -1848.7], [13761.5, -81.2], [13310.7, 1866.2], [11440.0, 1208.6], [9207.2, -197.8], [8604.1, 581.3], [7638.7, 671.6], [6311.0, 1600.8], [5496.3, 1181.5], [7759.0, -2233.9], [9777.7, -6367.6], [9535.8, -7924.7], [9896.8, -9182.8], [9624.8, -10650.3], [10105.6, -12567.5], [10647.0, -13826.0], [11881.9, -13916.6], [13927.2, -17004.6]], "id": "M1051.B1", "cat": "mine boundary", "sub": "underground", "d": "No. 7 Coal Mine"}]}, {"key": "aus-moranbah", "id": "tan20250421t005832c00s4001-C", "variant": "point", "correctSet": ["M0074.P7"], "minePrefix": null, "mine": "Moranbah North Coal Mine · Anglo American", "flag": "🇦🇺", "label": "Australia — flare station", "loc": "aus_sa", "mtype": "underground", "geo": 50, "brief": "Bowen Basin longwall mine. Look closely at the raster: a second, separate enhancement is visible to the north-east, at a mapped ventilation shaft 658 m away — two assets may be emitting simultaneously.", "secondary": "M0074.P128", "secondaryNote": "possible simultaneous second source: ventilation shaft 658 m NE (own enhancement visible in the raster)", "detected": "2025-04-21 · 00:58 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 1950.8, "unc": 231.4, "wind": 1.19, "windFrom": 141.7, "place": "Bowen Basin, QLD, Australia", "anchorLat": -21.887285, "anchorLon": 148.0014533, "img": {"x": -3351.0, "y": 2466.8, "w": 3712.7, "h": 3708.3}, "png": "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", "feats": [{"t": "poly", "pts": [[-3621.5, -4851.1], [-2133.0, -8237.8], [1029.1, -10314.3], [1901.0, -10767.6], [2163.6, -10277.7], [2288.6, -10550.6], [2119.7, -10891.7], [2263.5, -10959.9], [2363.6, -10786.3], [2588.6, -11021.9], [2451.0, -11152.2], [2732.3, -11474.7], [6921.7, -11981.7], [7998.7, -13127.5], [7983.2, -13530.2], [8279.8, -13777.9], [11152.1, -14118.2], [13744.0, -14133.1], [13725.6, -10462.3], [12039.7, -10432.0], [11991.3, -6793.1], [10306.2, -6747.5], [10289.8, -3108.2], [3426.7, -3078.1], [3426.8, -4580.3], [-3783.8, -4622.9], [-3621.5, -4851.1]], "id": "M0045.B1", "cat": "mine boundary", "sub": "underground", "d": "Grosvenor Coal Mine"}, {"t": "pt", "x": -474.8, "y": -8293.6, "id": "M0045.P1", "cat": "other", "sub": "slope access or production shaft", "d": "slope or production shaft"}, {"t": "pt", "x": 2313.6, "y": -8886.8, "id": "M0045.P2", "cat": "ventilation system", "sub": "shaft", "d": "down cast shaft 16"}, {"t": "pt", "x": 517.9, "y": -8108.2, "id": "M0045.P3", "cat": "ventilation system", "sub": "shaft", "d": "down cast ventilation shaft 4"}, {"t": "pt", "x": 530.2, "y": -8087.7, "id": "M0045.P4", "cat": "ventilation system", "sub": "shaft", "d": "down ventilation cast shaft 5"}, {"t": "pt", "x": 4021.3, "y": -6835.8, "id": "M0045.P7", "cat": "degasification system", "sub": "drainage station", "d": "drainage station"}, {"t": "pt", "x": 3409.4, "y": -4475.5, "id": "M0045.P10", "cat": "degasification system", "sub": "flare", "d": "flare"}, {"t": "pt", "x": 1542.4, "y": -8576.1, "id": "M0045.P11", "cat": "degasification system", "sub": "flare", "d": "flares"}, {"t": "pt", "x": 3422.4, "y": -4585.9, "id": "M0045.P12", "cat": "degasification system", "sub": "flare", "d": "flares station"}, {"t": "pt", "x": 3356.5, "y": -4633.5, "id": "M0045.P13", "cat": "degasification system", "sub": "drainage station", "d": "gas drainage station"}, {"t": "pt", "x": 2895.4, "y": -7867.4, "id": "M0045.P14", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3546.0, "y": -6942.6, "id": "M0045.P15", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3964.2, "y": -6195.3, "id": "M0045.P16", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4051.9, "y": -6100.7, "id": "M0045.P17", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4224.6, "y": -6555.8, "id": "M0045.P18", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3970.0, "y": -6977.2, "id": "M0045.P19", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3726.3, "y": -7279.4, "id": "M0045.P20", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3314.9, "y": -7903.1, "id": "M0045.P21", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3836.7, "y": -7771.3, "id": "M0045.P22", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4413.9, "y": -6723.2, "id": "M0045.P23", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5626.5, "y": -3553.3, "id": "M0045.P24", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5676.7, "y": -3588.8, "id": "M0045.P25", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5716.8, "y": -3523.2, "id": "M0045.P26", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5725.8, "y": -3622.5, "id": "M0045.P27", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6005.7, "y": -3620.2, "id": "M0045.P28", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5999.4, "y": -3682.9, "id": "M0045.P29", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6105.8, "y": -3781.9, "id": "M0045.P30", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6330.5, "y": -3611.9, "id": "M0045.P31", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6360.3, "y": -3628.7, "id": "M0045.P32", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6827.1, "y": -4114.3, "id": "M0045.P33", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6869.1, "y": -4140.7, "id": "M0045.P34", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6226.5, "y": -7541.8, "id": "M0045.P35", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6260.3, "y": -7525.3, "id": "M0045.P36", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6651.2, "y": -7070.1, "id": "M0045.P37", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6670.7, "y": -7029.2, "id": "M0045.P38", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5319.9, "y": -5947.7, "id": "M0045.P39", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5270.7, "y": -5973.7, "id": "M0045.P40", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7192.9, "y": -4123.4, "id": "M0045.P41", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7234.3, "y": -4148.1, "id": "M0045.P42", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7474.6, "y": -4302.0, "id": "M0045.P43", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7573.1, "y": -4328.9, "id": "M0045.P44", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7832.9, "y": -4456.0, "id": "M0045.P45", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7964.5, "y": -4482.1, "id": "M0045.P46", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8540.2, "y": -4381.4, "id": "M0045.P48", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8073.4, "y": -3921.1, "id": "M0045.P49", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7609.5, "y": -3463.0, "id": "M0045.P50", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8922.4, "y": -4789.5, "id": "M0045.P51", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6511.5, "y": -4345.8, "id": "M0045.P52", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6586.8, "y": -4527.9, "id": "M0045.P53", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6933.8, "y": -4387.7, "id": "M0045.P54", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6678.6, "y": -4547.8, "id": "M0045.P55", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6791.2, "y": -4546.7, "id": "M0045.P56", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6738.2, "y": -4536.3, "id": "M0045.P57", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7324.8, "y": -4641.1, "id": "M0045.P58", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7337.4, "y": -4690.5, "id": "M0045.P59", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7557.5, "y": -5013.0, "id": "M0045.P60", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7832.8, "y": -5083.6, "id": "M0045.P61", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7844.4, "y": -5119.0, "id": "M0045.P62", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8274.3, "y": -5782.1, "id": "M0045.P63", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8295.4, "y": -5857.0, "id": "M0045.P64", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8838.7, "y": -6159.4, "id": "M0045.P65", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8839.1, "y": -6088.9, "id": "M0045.P66", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8190.4, "y": -6953.9, "id": "M0045.P74", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8146.0, "y": -6909.5, "id": "M0045.P75", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8113.5, "y": -6890.0, "id": "M0045.P76", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8406.4, "y": -7070.4, "id": "M0045.P77", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8485.4, "y": -7088.8, "id": "M0045.P78", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8517.3, "y": -7110.4, "id": "M0045.P79", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8734.3, "y": -7361.7, "id": "M0045.P80", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 8286.7, "y": -8613.2, "id": "M0045.P93", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7701.4, "y": -7934.6, "id": "M0045.P96", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7674.5, "y": -7918.4, "id": "M0045.P97", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 7424.7, "y": -6417.3, "id": "M0045.P98", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6775.9, "y": -5663.4, "id": "M0045.P99", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6007.1, "y": -5002.5, "id": "M0045.P100", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5966.0, "y": -4926.1, "id": "M0045.P101", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5889.8, "y": -4873.4, "id": "M0045.P102", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5741.9, "y": -4898.8, "id": "M0045.P103", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5463.0, "y": -4962.6, "id": "M0045.P104", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5386.1, "y": -4949.8, "id": "M0045.P105", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5538.5, "y": -4944.2, "id": "M0045.P106", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5040.6, "y": -5117.9, "id": "M0045.P107", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4898.9, "y": -5045.3, "id": "M0045.P108", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5493.7, "y": -4604.2, "id": "M0045.P109", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5409.2, "y": -4432.8, "id": "M0045.P110", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5150.0, "y": -4171.3, "id": "M0045.P111", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4698.4, "y": -4096.7, "id": "M0045.P112", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1864.3, "y": -5273.2, "id": "M0045.P113", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1426.6, "y": -5468.2, "id": "M0045.P114", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": -54.2, "y": -5946.3, "id": "M0045.P115", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": -217.0, "y": -5536.0, "id": "M0045.P116", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": -227.1, "y": -5500.8, "id": "M0045.P117", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3882.3, "y": -4598.6, "id": "M0045.P118", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1843.7, "y": -8189.7, "id": "M0045.P119", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2111.0, "y": -8262.9, "id": "M0045.P120", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2263.8, "y": -8137.6, "id": "M0045.P121", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2253.1, "y": -8037.3, "id": "M0045.P122", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2397.3, "y": -7811.5, "id": "M0045.P123", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5833.3, "y": -8113.1, "id": "M0045.P124", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6570.2, "y": -8825.4, "id": "M0045.P125", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6545.1, "y": -8812.0, "id": "M0045.P126", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5697.5, "y": -3576.9, "id": "M0045.P134", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4693.6, "y": -5818.2, "id": "M0045.P135", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3714.7, "y": -5164.2, "id": "M0045.P136", "cat": "degasification system", "sub": "gas well", "d": "gas well or shaft"}, {"t": "pt", "x": 991.1, "y": -8291.2, "id": "M0045.P138", "cat": "ventilation system", "sub": "shaft", "d": "upcast ventilation shaft 6"}, {"t": "pt", "x": 5118.2, "y": -5043.7, "id": "M0045.P139", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 5206.2, "y": -4982.8, "id": "M0045.P140", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4267.1, "y": -5762.0, "id": "M0045.P141", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 3040.3, "y": -4642.1, "id": "M0045.P142", "cat": "degasification system", "sub": "gas to electric station", "d": "EDL Grosvenor power station"}, {"t": "pt", "x": 3354.2, "y": -4636.9, "id": "M0045.P143", "cat": "degasification system", "sub": "drainage station", "d": "drainage station"}, {"t": "pt", "x": 3407.5, "y": -4475.0, "id": "M0045.P144", "cat": "degasification system", "sub": "flare", "d": "flare"}, {"t": "pt", "x": 3421.6, "y": -4583.4, "id": "M0045.P145", "cat": "degasification system", "sub": "flare", "d": "flares"}, {"t": "poly", "pts": [[145.4, 2026.7], [590.5, 3839.4], [1568.6, 6053.4], [3217.0, 6049.0], [3221.8, 6530.0], [2918.6, 6534.8], [2923.6, 6902.6], [2806.0, 6899.2], [2801.1, 7291.3], [2028.3, 7291.2], [2062.3, 8287.3], [1586.3, 8293.0], [1586.0, 9682.7], [1590.8, 10066.7], [2260.9, 10066.8], [2260.8, 10222.3], [1184.9, 10241.4], [1209.3, 10863.4], [1214.2, 11106.4], [1375.5, 11122.4], [1386.1, 11217.6], [1222.4, 11219.6], [1224.4, 11449.9], [943.5, 11458.7], [935.0, 11720.2], [-1560.4, 11720.0], [-1212.4, 9451.1], [-1526.5, 9476.3], [-1628.4, 9577.5], [-2010.6, 7412.3], [-1738.9, 5193.9], [-1637.0, 5050.6], [-2341.8, 4502.4], [-2605.3, 2453.0], [-1543.8, 2005.9], [145.4, 2026.7]], "id": "M0016.B1", "cat": "mine boundary", "sub": "underground", "d": "Broadmeadow Coal Mine"}, {"t": "pt", "x": -1939.0, "y": 7506.0, "id": "M0016.P1", "cat": "other", "sub": "slope access or production shaft", "d": "coal mine slope or production shaft"}, {"t": "pt", "x": -1724.8, "y": 8676.2, "id": "M0016.P2", "cat": "other", "sub": "mine entrance or exit", "d": "entrance or exit gate"}, {"t": "pt", "x": -1896.4, "y": 7548.8, "id": "M0016.P3", "cat": "other", "sub": "mine entrance or exit", "d": "entrance or exit gate"}, {"t": "pt", "x": -1967.5, "y": 7524.7, "id": "M0016.P4", "cat": "other", "sub": "mine entrance or exit", "d": "entrance or exit gate"}, {"t": "pt", "x": 1429.5, "y": 6878.0, "id": "M0016.P7", "cat": "degasification system", "sub": "flare", "d": "flare"}, {"t": "pt", "x": 1359.0, "y": 6878.0, "id": "M0016.P8", "cat": "degasification system", "sub": "flare", "d": "flare"}, {"t": "pt", "x": 1885.1, "y": 7599.0, "id": "M0016.P9", "cat": "degasification system", "sub": "drainage station", "d": "gas drainage infrastructure - possibly flaring station"}, {"t": "pt", "x": 1529.2, "y": 6829.9, "id": "M0016.P10", "cat": "degasification system", "sub": "drainage station", "d": "gas drainage station"}, {"t": "pt", "x": 1152.5, "y": 8678.3, "id": "M0016.P11", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": -228.3, "y": 6819.6, "id": "M0016.P14", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 69.7, "y": 6441.9, "id": "M0016.P15", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 190.4, "y": 6074.7, "id": "M0016.P16", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1225.1, "y": 6616.1, "id": "M0016.P17", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 577.7, "y": 6001.7, "id": "M0016.P19", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 679.0, "y": 6001.5, "id": "M0016.P20", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": -1898.6, "y": 7152.7, "id": "M0016.P21", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": -1790.5, "y": 7119.8, "id": "M0016.P22", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": -1886.0, "y": 7085.4, "id": "M0016.P23", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": -2136.2, "y": 6442.2, "id": "M0016.P24", "cat": "degasification system", "sub": "gas to electric station", "d": "possible gas to electric generation"}, {"t": "pt", "x": -1754.1, "y": 5533.8, "id": "M0016.P25", "cat": "ventilation system", "sub": "shaft", "d": "possible ventilation shaft"}, {"t": "pt", "x": -1830.4, "y": 7976.3, "id": "M0016.P26", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft and possible mine entrance"}, {"t": "pt", "x": -1765.9, "y": 7319.6, "id": "M0016.P27", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": -1655.5, "y": 5494.5, "id": "M0016.P28", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 1100.9, "y": 5317.6, "id": "M0016.P29", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": -2093.3, "y": 4001.0, "id": "M0016.P30", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": -2204.3, "y": 4658.3, "id": "M0016.P31", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage infrastructure"}, {"t": "poly", "pts": [[3405.7, -4601.3], [3405.9, -3073.8], [3966.9, -3073.9], [4116.9, -3073.9], [4797.8, -3074.1], [4819.2, -3074.1], [5438.2, -3074.1], [6723.7, -3076.1], [6762.2, -3076.1], [6849.0, -3076.2], [6849.0, 1816.3], [6849.1, 6135.4], [3899.0, 6137.1], [3749.1, 6137.3], [3408.4, 6137.8], [1555.5, 6136.3], [560.7, 3840.3], [257.4, 2632.3], [131.7, 2131.0], [111.6, 2050.4], [-97.4, 2048.7], [-1512.1, 2044.4], [-1552.9, 2044.3], [-2776.7, 2040.7], [-3366.9, 2040.1], [-3324.0, 2178.6], [-3238.2, 2451.7], [-3471.0, 2451.6], [-3626.3, 2451.4], [-4077.7, 2451.2], [-4132.8, 2451.3], [-5081.2, 2451.2], [-6215.7, 2451.1], [-6214.0, 552.8], [-6192.6, 488.9], [-5806.1, -555.7], [-5627.0, -999.4], [-5624.7, -1005.0], [-5613.4, -1033.0], [-5533.2, -1232.4], [-3834.6, -1233.2], [-3811.2, -4617.7], [-3762.0, -4617.6], [-3725.1, -4617.6], [-1802.2, -4613.7], [-1769.1, -4613.7], [-1290.9, -4612.7], [1458.2, -4606.9], [1559.3, -4606.8], [2147.9, -4605.4], [2250.4, -4604.0], [3405.7, -4601.3]], "id": "M0074.B1", "cat": "mine boundary", "sub": "underground", "d": "Moranbah North Coal Mine"}, {"t": "pt", "x": 2205.2, "y": 6064.4, "id": "M0074.P5", "cat": "degasification system", "sub": "flare", "d": "flare station"}, {"t": "pt", "x": 2835.2, "y": -3960.2, "id": "M0074.P6", "cat": "degasification system", "sub": "flare", "d": "flare station"}, {"t": "pt", "x": -71.1, "y": 11.7, "id": "M0074.P7", "cat": "degasification system", "sub": "flare", "d": "flares"}, {"t": "pt", "x": 2352.0, "y": 2502.5, "id": "M0074.P8", "cat": "degasification system", "sub": "flare", "d": "flare station"}, {"t": "pt", "x": -5267.5, "y": -1041.8, "id": "M0074.P11", "cat": "degasification system", "sub": "gas to electric station", "d": "gas to electric station"}, {"t": "pt", "x": -118.0, "y": -109.8, "id": "M0074.P13", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage station"}, {"t": "pt", "x": 5887.3, "y": -2871.0, "id": "M0074.P14", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4706.9, "y": -3125.0, "id": "M0074.P15", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4697.1, "y": -3163.4, "id": "M0074.P16", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2225.0, "y": -3932.1, "id": "M0074.P17", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2298.3, "y": -3932.6, "id": "M0074.P18", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2260.1, "y": -3958.1, "id": "M0074.P19", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2438.2, "y": -3782.1, "id": "M0074.P20", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2467.6, "y": -3726.2, "id": "M0074.P21", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2574.8, "y": -3709.7, "id": "M0074.P22", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2671.7, "y": -3692.4, "id": "M0074.P23", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2780.4, "y": -3764.7, "id": "M0074.P24", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2888.1, "y": -3744.4, "id": "M0074.P25", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2099.5, "y": -4143.6, "id": "M0074.P26", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1756.9, "y": -4220.1, "id": "M0074.P27", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1511.6, "y": -4600.9, "id": "M0074.P28", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2122.1, "y": 2224.1, "id": "M0074.P29", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4742.4, "y": -518.3, "id": "M0074.P30", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 6018.3, "y": -1382.0, "id": "M0074.P31", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1964.0, "y": -925.2, "id": "M0074.P32", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3481.0, "y": -1047.2, "id": "M0074.P33", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3505.3, "y": -1061.2, "id": "M0074.P34", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4675.6, "y": -1244.8, "id": "M0074.P35", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5063.3, "y": -1441.1, "id": "M0074.P36", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2070.4, "y": -1613.9, "id": "M0074.P37", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2003.1, "y": -2057.8, "id": "M0074.P38", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2272.0, "y": -2048.0, "id": "M0074.P39", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5976.8, "y": -2212.7, "id": "M0074.P40", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4921.3, "y": -2188.9, "id": "M0074.P41", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4751.3, "y": -2197.7, "id": "M0074.P42", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3622.1, "y": -2176.5, "id": "M0074.P43", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2617.9, "y": -2139.9, "id": "M0074.P44", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2488.6, "y": -2176.2, "id": "M0074.P45", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2369.6, "y": -2248.9, "id": "M0074.P46", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2186.7, "y": -2181.4, "id": "M0074.P47", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2977.3, "y": 6022.5, "id": "M0074.P48", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3073.2, "y": 6009.7, "id": "M0074.P49", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3345.5, "y": 5757.8, "id": "M0074.P50", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3247.3, "y": 5771.7, "id": "M0074.P51", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3186.8, "y": 5788.2, "id": "M0074.P52", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3120.6, "y": 5799.0, "id": "M0074.P53", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2891.0, "y": 5743.7, "id": "M0074.P54", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2778.0, "y": 5767.0, "id": "M0074.P55", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2726.6, "y": 5815.0, "id": "M0074.P56", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2589.5, "y": 5566.6, "id": "M0074.P57", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3226.1, "y": 5242.2, "id": "M0074.P58", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3376.5, "y": 5282.0, "id": "M0074.P59", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2921.5, "y": 4992.9, "id": "M0074.P60", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2452.6, "y": 4596.6, "id": "M0074.P61", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2855.0, "y": 4521.4, "id": "M0074.P62", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3340.6, "y": 4434.2, "id": "M0074.P63", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3398.5, "y": 4357.7, "id": "M0074.P64", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3567.8, "y": 4495.7, "id": "M0074.P65", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3595.9, "y": 4503.4, "id": "M0074.P66", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3692.0, "y": 4520.0, "id": "M0074.P67", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3735.5, "y": 4519.9, "id": "M0074.P68", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3742.4, "y": 4484.7, "id": "M0074.P69", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3778.2, "y": 4525.2, "id": "M0074.P70", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3835.6, "y": 4539.3, "id": "M0074.P71", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3270.6, "y": 4242.2, "id": "M0074.P72", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3312.4, "y": 4235.7, "id": "M0074.P73", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3352.2, "y": 4232.8, "id": "M0074.P74", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3379.8, "y": 4228.1, "id": "M0074.P75", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1217.5, "y": 3846.9, "id": "M0074.P76", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1901.4, "y": 3730.5, "id": "M0074.P77", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1917.9, "y": 3655.3, "id": "M0074.P78", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1913.6, "y": 3602.9, "id": "M0074.P79", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1907.1, "y": 3555.8, "id": "M0074.P80", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1899.4, "y": 3508.0, "id": "M0074.P81", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2191.5, "y": 3658.8, "id": "M0074.P82", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3126.0, "y": 3818.0, "id": "M0074.P83", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3190.1, "y": 3768.5, "id": "M0074.P84", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2655.9, "y": 3102.5, "id": "M0074.P85", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2203.6, "y": 3463.3, "id": "M0074.P86", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2257.5, "y": 3192.8, "id": "M0074.P87", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1892.9, "y": 3456.5, "id": "M0074.P88", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1887.5, "y": 3406.2, "id": "M0074.P89", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1880.5, "y": 3356.7, "id": "M0074.P90", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1873.8, "y": 3306.7, "id": "M0074.P91", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1865.1, "y": 3257.3, "id": "M0074.P92", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1443.3, "y": 2838.0, "id": "M0074.P93", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1725.9, "y": 2966.1, "id": "M0074.P94", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2588.7, "y": 2616.6, "id": "M0074.P95", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2086.8, "y": 2633.6, "id": "M0074.P96", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4711.4, "y": 3550.0, "id": "M0074.P97", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4355.9, "y": 3268.3, "id": "M0074.P98", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4407.3, "y": 3442.2, "id": "M0074.P99", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4326.9, "y": 3049.0, "id": "M0074.P100", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4726.8, "y": 2746.0, "id": "M0074.P101", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5936.4, "y": 2752.0, "id": "M0074.P102", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4725.2, "y": 1929.1, "id": "M0074.P103", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4963.5, "y": 1928.3, "id": "M0074.P104", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5006.6, "y": 1914.5, "id": "M0074.P105", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2059.2, "y": 1762.3, "id": "M0074.P106", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2455.0, "y": 1675.8, "id": "M0074.P107", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5954.2, "y": 1906.6, "id": "M0074.P108", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3368.6, "y": 1251.4, "id": "M0074.P109", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2400.4, "y": 1247.9, "id": "M0074.P110", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2573.6, "y": 925.8, "id": "M0074.P111", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4727.1, "y": 1104.3, "id": "M0074.P112", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1705.2, "y": 582.1, "id": "M0074.P113", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 975.3, "y": 290.1, "id": "M0074.P114", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 1814.6, "y": -79.6, "id": "M0074.P115", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4738.4, "y": 5972.8, "id": "M0074.P116", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4604.8, "y": 5886.2, "id": "M0074.P117", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5761.0, "y": 5541.5, "id": "M0074.P118", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4704.1, "y": 5659.2, "id": "M0074.P119", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4313.6, "y": 5717.8, "id": "M0074.P120", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 5547.9, "y": 4946.1, "id": "M0074.P121", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4701.0, "y": 4951.6, "id": "M0074.P122", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 3986.1, "y": 4563.4, "id": "M0074.P123", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4134.3, "y": 4594.9, "id": "M0074.P124", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4499.3, "y": 4335.3, "id": "M0074.P125", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 4712.0, "y": 4256.8, "id": "M0074.P126", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": 2418.5, "y": -3827.3, "id": "M0074.P127", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": -653.6, "y": -77.1, "id": "M0074.P128", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": -192.4, "y": -238.3, "id": "M0074.P129", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 2599.4, "y": 5943.5, "id": "M0074.P130", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 1731.7, "y": 5632.7, "id": "M0074.P131", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": 891.5, "y": 1832.2, "id": "M0074.P132", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 1296.2, "y": 785.3, "id": "M0074.P133", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 2092.3, "y": 1053.2, "id": "M0074.P134", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": -2873.8, "y": 286.0, "id": "M0074.P135", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": 2098.2, "y": -4583.4, "id": "M0074.P136", "cat": "degasification system", "sub": "gas well", "d": "gas well"}, {"t": "pt", "x": -3826.2, "y": 1431.7, "id": "M0052.P9", "cat": "other", "sub": "preparation plant", "d": "preparation plant"}, {"t": "poly", "pts": [[-5893.7, 22963.5], [-6226.4, 22616.4], [-6455.0, 22337.3], [-6586.5, 22111.2], [-6625.9, 22004.4], [-6672.7, 21869.1], [-6921.0, 21041.8], [-6920.0, 15384.7], [-7516.3, 15401.8], [-7515.9, 15344.5], [-8649.7, 15348.4], [-8635.4, 13489.7], [-7423.4, 13499.6], [-6904.4, 12258.4], [-6921.7, 2451.0], [-3239.1, 2450.9], [-3364.3, 2039.5], [116.9, 2050.7], [553.4, 3854.2], [1973.7, 7072.8], [2302.3, 10166.6], [97.2, 21820.7], [-3638.3, 23788.8], [-3906.1, 23880.3], [-4002.2, 23972.5], [-4593.1, 23967.4], [-4707.5, 24050.7], [-4780.8, 24045.9], [-5893.7, 22963.5]], "id": "M0043.B1", "cat": "mine boundary", "sub": "surface", "d": "Goonyella-Riverside Coal Mine"}]}, {"key": "india-moonidih", "id": "tan20250609t053300c58s4001-B", "variant": "point", "correctSet": ["M2881.P1"], "minePrefix": null, "mine": "Moonidih Coal Mine · BCCL (Jharia)", "flag": "🇮🇳", "label": "India — Jharia vent", "loc": "china_india", "mtype": "underground", "geo": 50, "brief": "An underground mine in the Jharia coalfield — a modest 147 kg/h plume near Tanager's detection floor.", "detected": "2025-06-09 · 05:33 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 146.6, "unc": 37.3, "wind": 1.21, "windFrom": 135.3, "place": "Jharia coalfield, Jharkhand, India", "anchorLat": 23.7501495, "anchorLon": 86.3542418, "img": {"x": -1630.3, "y": 1828.8, "w": 3013.1, "h": 3008.8}, "png": "iVBORw0KGgoAAAANSUhEUgAAAGgAAABgCAYAAADxTzfMAAAE+UlEQVR42u3aS4tcRRQH8P+puvd29+3HdE9PjGYcJcZIfIDufKC4Uhc6GxHBjQsXgiB+AV34Ar+AKLh0pxsVFDViNkYjClERQ6IoMZOZzGQy04/bj/uoOsdFJx/Bbm44v09wij916lTdCyillFJKKaWUUkoppZRSSimllFJKKaWUUkoppZRSSimllPpfUCmLJhM2ou4Ds/qFIEKjondKhDMNaMEMBdVO4/D6ke6DH0MYwhnYpfh3+PsLTvwekaEk3T7pfLanAc2ZNWGj2zr23JGbHvtA2GEWUA7OByAKQTYCTIit/m9v7fR/fz9340tlD8iWqdhK2Lr1ztX14wBAtgJbXYYJYoAsyESgoAoig1a89iiRiaZ576znrK8BzatYCpcP1g+/IuJgoyUErVXY+ABMWAfZCMZWQcYC4lEPW/dbUCcthn85znbLGlBQrnKZxaeAhLPzKIxh6l3YuA0pUgh7SDGGS7bgB/voRCvPD4Lmt9Ni8IcGNB8CCkAmAsSBsyEoqoPCGkx1CWRDcJqAiyko2YBwBhFPKDFTpmIdF/tbydk3TVADuwxutA2fXIJkydUeGIJsMGtzZK/NQBrQvHjOB5eHZ98FWYjPwNkAnA7AWQJOE0g2AudjcDGBcI4r04vvjYv+d2UOqGwtDgIR8SlEPMgEgHiAHeBSiLGQbAxO++B8iCS7cjLz0791B801IRHhAnS19Nl9CIAIJJ+Ap/vgtAd2KSBc6vZWyoC8FMM/d06sw0YMAOJzsEshLoWf7MONtuGyHraSc68mxf43GtDcNxAX/cnFL85c/ORh7yYTLsbgtAef9mdnUj6C+BypH591XOyWPSBb1sJzN7rYG5//bLm2+ixxEYMZ4jNIMcb5vVMv9qdbnwk414AWOXb7dHdv/M9Hy7XVp60J2oAAXKARtB5aqa6+lPvJRupGZzSghY7exeDK6O8PO62jTwUmukHYwZCJra002/HNTznOdiZ577QGtED33PLsj3HUuRsQIrIAEUzURFg7EC43j66zzyZJuv2D3oMW4L61Zy5EJloTn8KEdZioidlzUAARD5EhAVTacdtcBxuIhXNAGKayBNtcRdg5DBOvAOLBWR/EedOQbWhAC0BBLLNlEMjWYKptmLgLU22BbAQRxo2N219bbd39TmCrK9ri5n0v8rmADGACAAKIAMbMPt5FTdhqF2RCHKodeDmqrixt7P30au5GGzokzMlSfPPjIYVrRCagoApTacBEdRAIYA8iA7JVkAkQh517DZm4P/73c21xc3Lu0ldPTtPLf3GRgPMhxOezdhfFMPVl2PpBmGobIAIXCbgYl2pguB6GBCTTS98XWa/P2QA87UGKCSiKYTtrsMtrMNUmhB24GEF8ajSgOdsYnXtpWgzO+HyAItmAG25CfAqqL8G0bwLVOrMzSjwA0R20CMN878vCT7Y4H179J2EbMh0CLgMJg8iCghqMqZQqoOB6CWh7cv7tdvuuR2ph85C4FD7ZAowFIPDDTUgxwdSNfx3me1/rU8+iFhPElTg+dCwM466wB0978IMN+PEOkvGFU5u9X97oTS58qgEtyDjd+aXwk51apXtHZOMbxU3A2QCD0T8nNvdPvz6Ybh4v3UUc16F247YnapXuMYgT8bmM0ss/j7LdH6GUUkoppZRSSimllFJKKaWUUkoppZRSSimllFJKKaWUUkpd8x+FR29M+UZLUwAAAABJRU5ErkJggg==", "feats": [{"t": "poly", "pts": [[-2260.5, 1793.7], [-2296.2, 1627.8], [-2833.0, 1390.9], [-2904.4, 869.7], [-3059.5, 834.1], [-3166.8, 431.4], [-3298.0, 336.5], [-3202.6, 218.2], [-3214.4, 76.0], [-3405.3, 76.0], [-3405.2, -279.4], [-3178.5, -279.3], [-3142.7, -457.0], [-3202.4, -729.4], [-3214.2, -1120.3], [-3166.4, -1357.2], [-3011.3, -1451.9], [-3190.1, -1736.2], [-2892.0, -1771.7], [-2880.0, -1961.1], [-2999.3, -1984.9], [-2975.3, -2364.0], [-2546.0, -2660.0], [-2402.8, -3240.3], [-2247.6, -3939.3], [-2295.3, -4247.2], [-2474.2, -4436.8], [-2533.8, -4756.7], [-2009.1, -4898.7], [-1603.7, -4934.2], [-1329.4, -4803.9], [-1186.3, -4531.3], [-1150.5, -4175.9], [-959.7, -3915.3], [-721.3, -3844.2], [-77.3, -3915.3], [459.4, -4010.0], [1079.5, -4033.8], [1616.0, -4176.0], [1592.2, -3903.6], [1556.5, -3429.7], [1592.3, -2588.7], [1652.0, -2186.0], [1723.5, -1771.5], [1675.8, -1581.9], [1401.5, -1724.0], [1258.5, -1451.6], [745.7, -717.2], [316.3, -30.2], [-41.6, 514.6], [-244.3, 739.6], [-470.9, 787.0], [-661.8, 798.8], [-709.6, 715.9], [-936.2, 798.8], [-2260.5, 1793.7]], "id": "M2881.B1", "cat": "mine boundary", "sub": "underground", "d": "Moonidih Coal Mine"}, {"t": "pt", "x": -66.6, "y": 21.8, "id": "M2881.P1", "cat": "ventilation system", "sub": "vent", "d": "ventilation shaft"}, {"t": "pt", "x": -1338.0, "y": -2824.7, "id": "M2881.P2", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": -284.8, "y": -1006.6, "id": "M2881.P3", "cat": "ventilation system", "sub": "shaft", "d": "possible ventilation shaft"}, {"t": "pt", "x": -1439.3, "y": -2816.4, "id": "M2881.P4", "cat": "degasification system", "sub": "gas to electric station", "d": "possible captive power plant, possibly using captured coal bed methane"}, {"t": "pt", "x": -1011.2, "y": -2954.6, "id": "M2881.P5", "cat": "degasification system", "sub": "gas well", "d": "possible coal bed methane well"}, {"t": "pt", "x": -1339.3, "y": -2572.8, "id": "M2881.P6", "cat": "degasification system", "sub": "gas well", "d": "Approximate location of possible previous coal bed methane well - 1"}, {"t": "pt", "x": -690.5, "y": -2816.6, "id": "M2881.P7", "cat": "degasification system", "sub": "gas well", "d": "Approximate location of possible previous coal bed methane well - 2"}, {"t": "pt", "x": -950.7, "y": -3146.7, "id": "M2881.P8", "cat": "degasification system", "sub": "gas well", "d": "Approximate location of possible previous coal bed methane well - 3"}, {"t": "pt", "x": -362.5, "y": -3444.0, "id": "M2881.P9", "cat": "degasification system", "sub": "gas well", "d": "Possible approximate location of possible previous coal bed methane well - 4"}, {"t": "poly", "pts": [[8969.2, -10222.0], [9536.7, -9150.1], [8959.8, -8129.6], [8248.0, -7904.1], [7424.2, -8357.4], [7462.7, -9491.2], [8969.2, -10222.0]], "id": "M1669.B1", "cat": "mine boundary", "sub": "underground and surface", "d": "Chasnala Coal Mine"}, {"t": "pt", "x": 8113.9, "y": -7833.8, "id": "M1669.P1", "cat": "other", "sub": "preparation plant", "d": "Coal handling and processing plant"}, {"t": "poly", "pts": [[1677.6, 4864.5], [1763.1, 4841.4], [1838.2, 4815.6], [1905.5, 4792.5], [2107.5, 4818.2], [2229.1, 4836.2], [2410.4, 4777.0], [2407.8, 4735.9], [2420.8, 4645.9], [2436.3, 4612.6], [2495.9, 4540.6], [2635.7, 4445.4], [2604.6, 4396.7], [2604.6, 4299.0], [2508.8, 4180.7], [2570.9, 4023.9], [2511.4, 3738.6], [2568.3, 3628.1], [2785.8, 3558.7], [2946.2, 3484.1], [3078.3, 3381.3], [3137.9, 3360.7], [3158.6, 3628.1], [3187.1, 3638.4], [3205.2, 3710.3], [3244.1, 3725.7], [3303.7, 3956.6], [3275.1, 3974.6], [3295.9, 4051.8], [4202.2, 4288.1], [4204.8, 4326.7], [4440.5, 4370.3], [4748.6, 4336.8], [4720.2, 4601.6], [4412.1, 4866.4], [4228.1, 4943.5], [4135.0, 5031.0], [4083.2, 5031.0], [4010.7, 5064.4], [3958.8, 5043.9], [3863.1, 5051.6], [3904.5, 5460.3], [3674.2, 5547.7], [3586.1, 5583.7], [3575.7, 5599.1], [3513.6, 5624.8], [3485.0, 5586.3], [3329.8, 5648.0], [3340.1, 5694.2], [3239.1, 5735.4], [2695.3, 5935.9], [2615.0, 5961.6], [2552.8, 5971.9], [2485.6, 5961.6], [2415.6, 5938.5], [2350.9, 5899.9], [2304.3, 5848.5], [2278.3, 5840.9], [2143.7, 5820.3], [2117.9, 5817.7], [2092.0, 5792.0], [2047.9, 5766.3], [2003.8, 5730.3], [1900.3, 5581.2], [1858.8, 5511.8], [1843.4, 5455.3], [1843.4, 5385.9], [1822.6, 5324.2], [1796.7, 5265.1], [1765.6, 5195.7], [1742.3, 5128.9], [1726.8, 5031.2], [1662.1, 4982.3], [1586.9, 4915.9], [1677.6, 4864.5]], "id": "M2807.B1", "cat": "mine boundary", "sub": "surface", "d": "Gondudih Khas Kusunda Coal Mine"}, {"t": "poly", "pts": [[3886.7, -6281.7], [3780.7, -6357.1], [3473.9, -6419.1], [3288.0, -6623.5], [3273.8, -7055.4], [3443.6, -7516.3], [3460.0, -7663.5], [3468.8, -7816.1], [3514.6, -7984.9], [3827.7, -8367.2], [4139.9, -8773.1], [4696.0, -8644.0], [5269.0, -8482.6], [5422.7, -8165.6], [5198.5, -8070.7], [4795.7, -7868.7], [4276.0, -7643.1], [3886.7, -6281.7]], "id": "M2835.B1", "cat": "mine boundary", "sub": "underground and surface", "d": "Bhowrah (South) Coal Mine"}, {"t": "poly", "pts": [[5012.2, -8198.3], [5087.4, -8347.8], [5088.5, -8347.9], [5190.8, -8357.9], [5269.9, -8329.7], [5379.8, -8166.2], [5314.5, -8137.3], [5170.3, -8063.2], [5081.9, -8020.2], [5012.2, -8198.3]], "id": "M2835.B2", "cat": "mine boundary", "sub": "underground", "d": "Bhowrah (South) Coal Mine"}, {"t": "poly", "pts": [[1905.5, -2633.3], [1817.3, -4297.2], [2113.5, -4498.4], [1946.7, -5655.5], [2423.6, -6184.1], [2910.7, -6455.8], [3125.3, -6676.8], [3354.4, -6589.7], [3782.7, -6228.1], [4727.8, -6291.7], [5434.7, -6785.6], [5715.6, -7255.2], [6033.8, -7278.6], [6171.2, -7039.8], [4902.8, -4211.6], [4415.8, -4582.3], [3969.5, -4499.4], [3565.8, -4461.4], [3477.0, -4199.7], [3205.9, -3918.7], [3299.4, -3354.4], [2847.9, -2909.0], [1905.5, -2633.3]], "id": "M1686.B1", "cat": "mine boundary", "sub": "underground", "d": "Jharia Coal Mine"}, {"t": "poly", "pts": [[4999.6, -3103.1], [4962.0, -3156.1], [4885.1, -3123.5], [4839.9, -3141.0], [4800.0, -3158.4], [4738.1, -3179.0], [4690.5, -3197.0], [4650.8, -3235.3], [4652.2, -3255.6], [4699.8, -3301.2], [4732.6, -3337.7], [4810.3, -3412.4], [4852.9, -3437.2], [4897.4, -3459.5], [4992.7, -3443.0], [4994.0, -3444.4], [5069.9, -3444.0], [5136.1, -3439.4], [5158.6, -3400.9], [5174.5, -3378.4], [5156.5, -3344.0], [5129.7, -3342.8], [5115.3, -3271.5], [5115.4, -3268.5], [5102.3, -3195.0], [5080.3, -3170.9], [5107.9, -3150.7], [5087.8, -3138.0], [5061.0, -3152.3], [4999.6, -3103.1]], "id": "M1686.B2", "cat": "mine boundary", "sub": "surface", "d": "Jharia Coal Mine"}, {"t": "poly", "pts": [[5846.6, -6025.3], [5826.9, -6088.5], [5809.8, -6143.6], [5785.0, -6197.8], [5748.3, -6279.2], [5741.2, -6294.0], [5793.8, -6311.3], [5872.9, -6276.8], [5915.0, -6224.1], [5942.8, -6186.1], [5979.4, -6134.5], [5993.7, -6086.9], [5846.6, -6025.3]], "id": "M1686.B3", "cat": "mine boundary", "sub": "underground", "d": "Jharia Coal Mine"}, {"t": "pt", "x": 4591.3, "y": -4702.0, "id": "M1686.P1", "cat": "degasification system", "sub": "drainage station", "d": "Jharia Coal Mine-Jamadoba colliery gas drainage station"}, {"t": "pt", "x": 4261.9, "y": -5357.5, "id": "M1686.P2", "cat": "ventilation system", "sub": "shaft", "d": "Possible drainage station or venting shaft"}, {"t": "pt", "x": 3996.3, "y": -5852.5, "id": "M1686.P3", "cat": "degasification system", "sub": "flare", "d": "Possible flare"}, {"t": "poly", "pts": [[-7212.8, 4600.6], [-6950.6, 4638.5], [-6789.0, 4712.4], [-6684.0, 4793.3], [-6670.5, 4938.0], [-6808.8, 5045.9], [-6884.4, 5223.8], [-6889.4, 5365.4], [-6855.6, 5398.9], [-6820.1, 5557.1], [-6738.9, 5624.6], [-6737.5, 5624.6], [-6682.9, 5720.2], [-6690.3, 5800.6], [-6632.5, 5952.0], [-6567.6, 5986.2], [-6472.0, 5989.1], [-6364.3, 5923.3], [-6316.7, 5819.0], [-6266.2, 5740.1], [-6146.8, 5719.6], [-6051.0, 5792.9], [-6054.1, 5792.8], [-6049.9, 6025.0], [-6032.2, 6261.0], [-6048.5, 6335.4], [-6228.5, 6366.9], [-6384.7, 6379.7], [-6481.9, 6412.9], [-6610.8, 6475.2], [-6687.6, 6515.4], [-6828.4, 6561.7], [-6947.4, 6591.9], [-7067.2, 6613.3], [-7119.0, 6603.9], [-7177.8, 6535.0], [-7238.2, 6355.0], [-7283.0, 6201.2], [-7331.9, 6112.5], [-7494.0, 6023.7], [-7582.1, 5926.2], [-7741.6, 5856.6], [-7903.1, 5761.3], [-8032.1, 5662.8], [-8031.4, 5659.3], [-8158.6, 5509.4], [-8157.5, 5503.0], [-8210.4, 5408.9], [-8207.2, 5393.0], [-8167.6, 5128.6], [-8141.2, 4976.7], [-8064.4, 4908.4], [-7677.2, 4951.5], [-7212.8, 4600.6]], "id": "M2502.B1", "cat": "mine boundary", "sub": "underground and surface", "d": "New Akashkinaree Coal Mine"}]}, {"key": "aus-thorley", "id": "tan20250213t002706c00s4001-D", "variant": "cluster", "correctSet": ["M0017.P15", "M0017.P14"], "minePrefix": null, "mine": "Bulga goaf borehole field (adj. Mount Thorley) · Glencore", "flag": "🇦🇺", "label": "Australia — borehole cluster", "loc": "aus_sa", "mtype": "opencut", "geo": 50, "brief": "Hunter Valley. Two goaf drainage boreholes sit almost exactly the same distance from the source — a lesson in honest ambiguity.", "detected": "2025-02-13 · 00:27 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 1841.4, "unc": 538.7, "wind": 1.67, "windFrom": 74.7, "place": "Hunter Valley, NSW, Australia", "anchorLat": -32.6874216, "anchorLon": 151.0855016, "img": {"x": -1460.2, "y": 1466.1, "w": 3050.7, "h": 3043.7}, "png": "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", "feats": [{"t": "poly", "pts": [[-4726.6, 3159.7], [-4925.9, -1401.0], [-3373.3, -1628.3], [-2768.1, -2458.1], [-2548.0, -2459.0], [-2444.4, -2530.9], [-2202.5, -2530.6], [-1760.5, -2947.4], [-1131.5, -5057.6], [144.9, -4124.2], [438.0, -4378.3], [1551.4, -4409.4], [2093.2, -5783.2], [2449.8, -5893.6], [2641.2, -6362.8], [3086.3, -6357.3], [3560.1, -6304.9], [3998.4, -6133.3], [2850.7, -3376.7], [2889.8, -2489.1], [2976.0, -1612.2], [3395.1, -1653.8], [3663.2, 80.2], [4801.5, -97.4], [4992.6, 1734.0], [5108.2, 1956.3], [4917.2, 2071.4], [4815.0, 2299.2], [4785.4, 2654.8], [4681.1, 2929.6], [4461.8, 2966.0], [4470.6, 3137.4], [4383.5, 3366.7], [5326.7, 3131.1], [5403.7, 3554.9], [4937.4, 4328.3], [4503.1, 5058.0], [4211.4, 5326.1], [3689.7, 5865.9], [3530.5, 5560.4], [3292.1, 5658.9], [3277.1, 5266.5], [2853.2, 4214.6], [2603.3, 3859.7], [2547.5, 3342.8], [1832.1, 3324.9], [1648.9, 3596.7], [1513.1, 3496.9], [1231.2, 3530.5], [1209.9, 3311.5], [-4735.9, 3289.4], [-4726.6, 3159.7]], "id": "M0017.B1", "cat": "mine boundary", "sub": "underground and surface", "d": "Bulga Coal Mine"}, {"t": "poly", "pts": [[-2393.4, 2730.3], [-3897.8, 1751.9], [-4386.3, 66.4], [-4102.7, -1066.2], [-3463.3, -1479.8], [-3032.2, -2033.5], [-2712.7, -2350.9], [-2065.9, -2579.8], [-1694.3, -2971.0], [-1276.2, -4546.8], [-653.8, -4712.6], [141.7, -4122.3], [439.1, -4380.5], [1546.8, -4417.3], [2089.4, -5172.3], [2476.1, -6010.0], [3770.7, -5568.4], [1613.1, 17.6], [858.7, 141.9], [147.3, 384.1], [-767.3, 1019.9], [-1407.4, 2019.1], [-2393.4, 2730.3]], "id": "M0017.B2", "cat": "mine boundary", "sub": "underground", "d": "Bulga Coal Mine"}, {"t": "pt", "x": 530.1, "y": -2852.5, "id": "M0017.P1", "cat": "ventilation system", "sub": "vent", "d": "Bypass vent"}, {"t": "pt", "x": 1944.9, "y": -1158.5, "id": "M0017.P2", "cat": "degasification system", "sub": "gas well", "d": "Service borehole"}, {"t": "pt", "x": -708.4, "y": -3582.3, "id": "M0017.P3", "cat": "other", "sub": "dewatering station", "d": "Dewatering and service borehole"}, {"t": "pt", "x": 605.6, "y": -2778.7, "id": "M0017.P4", "cat": "degasification system", "sub": "flare", "d": "Goaf plant flares"}, {"t": "pt", "x": 1848.3, "y": -1596.7, "id": "M0017.P5", "cat": "degasification system", "sub": "flare", "d": "Goaf plant flares"}, {"t": "pt", "x": -3199.5, "y": 1780.2, "id": "M0017.P6", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -3279.6, "y": -599.3, "id": "M0017.P7", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -3145.1, "y": -1510.7, "id": "M0017.P8", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -3123.3, "y": -1524.5, "id": "M0017.P9", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -3166.3, "y": -1513.0, "id": "M0017.P10", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -3094.5, "y": -1524.6, "id": "M0017.P11", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -3166.4, "y": -1603.8, "id": "M0017.P12", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -750.0, "y": 148.1, "id": "M0017.P13", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -344.6, "y": 100.8, "id": "M0017.P14", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 52.6, "y": -351.6, "id": "M0017.P15", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 436.8, "y": -678.9, "id": "M0017.P16", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -59.6, "y": -1246.4, "id": "M0017.P17", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2657.4, "y": -1475.8, "id": "M0017.P18", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2566.6, "y": -1618.6, "id": "M0017.P19", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2431.8, "y": -1716.4, "id": "M0017.P20", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2499.6, "y": -1973.9, "id": "M0017.P21", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2706.3, "y": -2153.3, "id": "M0017.P22", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2037.3, "y": -2101.6, "id": "M0017.P23", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -1626.6, "y": -2116.2, "id": "M0017.P24", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2194.7, "y": -2338.1, "id": "M0017.P25", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": -2341.7, "y": -2143.5, "id": "M0017.P26", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 1672.3, "y": -3242.3, "id": "M0017.P27", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 1530.5, "y": -3366.9, "id": "M0017.P28", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 2840.9, "y": -4864.1, "id": "M0017.P29", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 2542.5, "y": -4900.7, "id": "M0017.P30", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 2617.0, "y": -5064.0, "id": "M0017.P31", "cat": "degasification system", "sub": "gas well", "d": "Goaf and seam drainage borehole"}, {"t": "pt", "x": 550.8, "y": -2875.6, "id": "M0017.P33", "cat": "ventilation system", "sub": "vent", "d": "Bypass vent"}, {"t": "pt", "x": -3082.3, "y": -1950.5, "id": "M0017.P34", "cat": "other", "sub": "dewatering station", "d": "Dewatering station"}, {"t": "poly", "pts": [[2680.9, 6117.9], [2594.0, 6131.5], [2008.6, 6223.9], [1551.5, 6296.0], [1521.2, 6300.7], [1465.6, 6309.5], [1465.6, 7995.8], [684.8, 11680.5], [-95.9, 11680.5], [-1657.4, 11680.4], [-2520.9, 11680.4], [-3218.9, 11680.4], [-4421.9, 11680.4], [-4780.3, 11680.4], [-6341.9, 11680.4], [-6341.9, 9838.0], [-6341.9, 7995.8], [-6341.8, 6153.4], [-4780.3, 6153.4], [-4780.3, 4311.0], [-4780.3, 3389.9], [-3218.8, 3389.9], [-2646.6, 3386.3], [-1002.7, 3392.8], [-127.7, 3392.9], [698.0, 3393.0], [757.3, 3393.0], [1433.9, 3393.1], [1942.1, 3391.4], [2023.6, 3391.2], [2080.3, 3391.0], [2262.1, 3390.4], [2340.3, 3891.0], [2681.2, 3834.3], [2689.5, 3858.6], [2710.2, 3919.3], [2751.3, 4010.0], [2801.2, 4096.5], [2846.6, 4168.5], [2962.0, 4304.0], [3016.5, 4378.7], [3063.6, 4458.1], [3109.0, 4547.0], [3247.2, 4871.0], [2676.5, 5117.2], [2675.8, 5117.5], [2667.2, 5113.9], [2517.6, 5050.1], [2537.0, 5177.0], [2613.6, 5677.7], [2680.9, 6117.9]], "id": "M0078.B1", "cat": "mine boundary", "sub": "surface", "d": "Mt Thorley Warkworth Coal Mine"}, {"t": "pt", "x": 718.8, "y": 8950.7, "id": "M0078.P1", "cat": "other", "sub": "preparation plant", "d": "coal handling and processing plant"}]}, {"key": "canada", "id": "emi20240811t173205p12004-A", "variant": "facility", "correctSet": [], "minePrefix": "M0142", "mine": "Fording River Operations (open-pit) · EVR", "flag": "🇨🇦", "label": "Canada — open-pit (EMIT)", "loc": "highlat", "mtype": "opencut", "geo": 60, "brief": "An EMIT scene over an open-pit met-coal complex in the Rockies — diffuse emissions mean attribution lands on the facility, not a vent.", "detected": "2024-08-11 · 17:32 UTC", "instrument": "EMIT (NASA, via Carbon Mapper)", "emission": 3621.9, "unc": 812.4, "wind": 1.46, "windFrom": 238.3, "place": "Elk Valley, BC, Canada", "anchorLat": 50.1829657, "anchorLon": -114.8984075, "img": {"x": -2876.6, "y": 2738.6, "w": 4802.9, "h": 4737.8}, "png": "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", "feats": [{"t": "poly", "pts": [[-2721.2, -4080.8], [-2798.4, -4585.7], [-2403.3, -5037.3], [-1986.4, -5195.2], [-1105.3, -4995.2], [-801.0, -4925.1], [-1047.7, -5257.5], [-704.7, -5192.5], [-512.9, -5379.8], [-686.1, -5592.8], [-339.8, -5666.5], [-452.6, -5922.6], [-298.8, -6089.1], [-488.4, -6410.8], [-96.4, -6307.8], [-183.9, -6807.8], [-537.9, -7178.3], [-994.9, -7291.4], [-1205.5, -7681.9], [-1237.7, -8221.2], [-1103.1, -8456.3], [-1085.5, -8682.3], [-853.2, -8894.2], [-924.2, -9384.3], [-807.5, -9758.9], [-577.7, -9843.4], [-424.2, -9962.7], [-221.4, -10290.9], [-126.0, -10250.7], [-209.9, -10594.3], [-31.7, -10314.6], [27.8, -9908.9], [-91.9, -9491.3], [497.3, -9551.1], [743.1, -9655.4], [1093.7, -9896.7], [1219.3, -10159.4], [1012.0, -10239.8], [777.2, -10599.2], [566.2, -10855.5], [273.6, -10776.5], [313.5, -11089.1], [624.1, -11577.7], [717.5, -11263.0], [936.1, -10814.1], [1124.5, -10764.3], [1266.4, -11216.5], [1538.7, -11449.3], [1665.6, -11912.3], [1750.7, -12350.3], [1793.1, -12788.9], [1579.2, -13474.6], [1175.5, -13788.4], [1348.8, -14191.4], [1533.7, -14474.8], [1332.4, -14718.6], [1921.1, -14806.0], [2280.8, -14952.0], [2645.3, -15152.2], [2662.1, -15298.5], [3032.4, -15393.8], [3055.7, -15557.5], [3385.0, -15310.7], [3851.2, -15744.5], [3649.2, -14724.3], [3906.2, -13855.7], [4159.9, -13087.5], [3881.8, -13373.4], [3431.4, -12789.1], [2910.9, -12404.9], [2686.5, -12280.4], [2829.6, -11969.8], [2912.4, -11589.9], [2709.4, -11652.0], [2559.0, -11448.8], [2625.3, -11043.7], [2926.9, -11183.0], [2989.8, -10826.4], [3338.7, -10655.9], [3632.3, -10830.8], [3830.3, -11347.8], [3915.2, -10699.6], [4210.4, -9930.3], [3857.8, -9282.6], [3501.8, -8821.2], [3097.0, -8477.2], [2871.6, -7408.9], [2866.9, -6661.9], [3068.7, -5543.0], [2762.7, -4659.9], [2746.3, -4972.7], [2868.9, -5803.3], [2684.7, -6389.4], [2405.5, -6417.4], [2431.5, -5922.7], [2214.1, -5226.1], [1957.0, -4870.1], [1478.2, -4360.1], [768.7, -3139.5], [408.6, -2422.8], [60.1, -2499.6], [-392.3, -2663.1], [-482.8, -2257.4], [-684.6, -2156.8], [-921.4, -2245.6], [-612.0, -2551.9], [-1079.1, -2627.5], [-852.1, -3038.8], [-1196.7, -3595.3], [-844.0, -4240.8], [-1543.7, -4991.2], [-2465.8, -4846.9], [-2721.2, -4080.8]], "id": "M0146.B1", "cat": "mine boundary", "sub": "surface", "d": "Greenhills Coal Mine"}, {"t": "poly", "pts": [[2592.8, 4423.7], [2837.2, 4618.3], [3051.8, 4734.5], [3256.7, 4829.7], [3920.7, 5160.9], [4349.7, 5578.3], [4348.9, 5827.5], [3943.8, 5559.5], [3398.8, 5549.0], [3707.9, 5788.8], [4192.9, 5954.5], [4970.7, 6115.3], [5563.6, 6197.1], [5888.8, 6459.9], [5787.7, 6694.0], [5461.6, 6765.0], [5059.1, 6757.7], [4915.2, 7169.8], [4615.6, 6900.6], [4196.4, 6651.3], [3842.9, 6715.6], [3674.9, 7043.9], [3129.1, 7091.6], [2297.3, 6537.5], [2122.8, 6087.8], [1892.9, 6042.4], [1666.4, 5765.2], [1518.9, 5465.4], [1636.6, 6137.5], [1083.1, 5951.2], [296.4, 6850.9], [-265.1, 6996.9], [-783.1, 6593.1], [-1459.1, 5719.0], [-2070.9, 4973.7], [-2382.6, 4095.2], [-2329.3, 3742.7], [-2438.2, 3449.8], [-2386.5, 3099.5], [-2435.0, 2596.0], [-2435.1, 2104.7], [-2258.2, 1862.7], [-2432.3, 1436.8], [-2349.3, 1147.6], [-2186.6, 969.9], [-2140.1, 439.4], [-2028.7, 282.9], [-1780.9, -234.4], [-1017.0, -1070.7], [-1021.1, -1554.2], [-819.4, -1956.0], [-463.4, -2221.6], [-260.4, -2604.6], [723.8, -2691.1], [1235.5, -3928.2], [2119.3, -4676.9], [2713.0, -4595.9], [2432.2, -3688.9], [2323.1, -3178.0], [2322.1, -2849.9], [2647.3, -2592.9], [3033.2, -2254.2], [3039.6, -2053.4], [3707.6, -1297.3], [4814.9, -995.9], [6106.2, -1111.2], [6662.7, -1446.8], [6779.5, -1310.3], [6856.3, -1235.4], [7255.9, -511.9], [7762.8, -694.6], [7926.4, -635.2], [7829.1, -354.9], [7241.4, -438.9], [7324.7, 180.8], [7170.9, 794.2], [7494.5, 1042.5], [7898.3, 1292.9], [7890.9, 1433.8], [7904.2, 1530.0], [8162.2, 1785.1], [8828.0, 1821.0], [9168.6, 2063.6], [9081.3, 2215.9], [8875.6, 2094.9], [8271.7, 2312.1], [7701.7, 2338.7], [7371.0, 2570.4], [7311.5, 2848.9], [7049.4, 3370.7], [6708.8, 3349.7], [6360.1, 3033.6], [6036.8, 2885.5], [5634.6, 2816.3], [5246.0, 2888.1], [4784.9, 2723.6], [3294.1, 2937.2], [2488.6, 3473.4], [2666.7, 4196.7]], "id": "M0142.B1", "cat": "mine boundary", "sub": "surface", "d": "Fording River Operations"}, {"t": "poly", "pts": [[3076.6, -1930.5], [3113.4, -2087.1], [3255.4, -2223.7], [3355.9, -2392.2], [3415.0, -2667.7], [3524.5, -2913.5], [3673.5, -3013.6], [3868.0, -2979.0], [4092.4, -3370.9], [4224.8, -3719.1], [4306.0, -3831.7], [4308.6, -4077.3], [4433.7, -4299.7], [4453.3, -4371.0], [4323.6, -4322.7], [4136.8, -4267.5], [4105.6, -4499.5], [4295.2, -4686.3], [4531.2, -5240.9], [4746.8, -5292.0], [4852.7, -5351.9], [4833.9, -5532.2], [4961.3, -5615.4], [4919.9, -5748.2], [4866.3, -5990.6], [4967.2, -6146.2], [5065.3, -6255.2], [5196.2, -6238.2], [5275.4, -6304.5], [5287.5, -6522.2], [5446.0, -6729.5], [5567.5, -6865.9], [5667.6, -6782.7], [5797.7, -6584.5], [5793.9, -6475.1], [5751.2, -6249.7], [5857.2, -6062.5], [5959.2, -5688.9], [6041.5, -5654.0], [6168.4, -5428.0], [6298.1, -5349.9], [6473.1, -5374.0], [6631.9, -5366.2], [6720.0, -5484.8], [6832.0, -5419.1], [6780.5, -5254.8], [6891.1, -5303.5], [7004.2, -5431.2], [7065.3, -5347.1], [7212.4, -5263.3], [7341.4, -5289.2], [7377.0, -5035.4], [7290.4, -4801.2], [7327.1, -4596.0], [7349.1, -4508.8], [7483.5, -4713.7], [7610.8, -4559.9], [7539.6, -4302.7], [7534.8, -4122.2], [7418.6, -3929.0], [7518.8, -3781.4], [7516.8, -3505.1], [7416.0, -3229.4], [7181.5, -2856.1], [7116.1, -2715.4], [7178.0, -2508.1], [7098.5, -2176.1], [6910.2, -1888.2], [6646.3, -1726.6], [6654.0, -2080.8], [6509.2, -1759.8], [6208.0, -1282.2], [5899.1, -1035.2], [5386.7, -968.4], [5029.0, -1007.1], [4619.3, -1105.8], [4374.1, -1231.4], [4200.8, -1153.4], [3792.3, -1385.4], [3583.2, -1579.5], [3428.9, -1632.3], [3279.5, -1731.7], [3109.3, -1844.5]], "id": "M0142.B2", "cat": "mine boundary", "sub": "surface", "d": "Fording River Operations"}, {"t": "pt", "x": 1385.3, "y": 580.5, "id": "M0142.P1", "cat": "other", "sub": "preparation plant", "d": "Coal wash plant at Fording River Operations"}]}, {"key": "india-kaniha", "id": "tan20241126t051150c00s4001-A", "variant": "gap", "correctSet": [], "minePrefix": null, "mine": "Unmapped site, Talcher coalfield (Kaniha, Odisha)", "flag": "🇮🇳", "label": "India — unmapped site (gap)", "loc": "china_india", "mtype": "opencut", "geo": 50, "brief": "A strong plume in the Talcher coalfield — and the GEM extract has nothing mapped nearby. The data-gap case.", "detected": "2024-11-26 · 05:11 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 1374.9, "unc": 248.9, "wind": 1.47, "windFrom": 351.2, "place": "Talcher coalfield, Odisha, India", "anchorLat": 21.0778965, "anchorLon": 85.035029, "img": {"x": -966.3, "y": 675.4, "w": 5492.3, "h": 5486.5}, "png": "iVBORw0KGgoAAAANSUhEUgAAAL0AAACxCAYAAACRFbxLAABH3ElEQVR42u29d5xmaVkmfN3Pc/J5c+XqqurcTOyBIQ9pcEBEBEWCYlplE6iLGFYF+a2KGFZXWcO3+u0u8IGIgIDCSk4iA8PMwBBmmNixOlR+83vy8zzfH/fpHlYFEXW6e/pc8+vfzFR1Vb1vnes85w7Xfd1AhQoVKlSoUKFChQoVKlSoUKFChQoVKlSoUKFChQoVKlT41wFdDC9iPtjzGim9tpSeNLqQMIXcjFb/e6qi+6tLVOFfGtaFfgEL4b5fmw33vtJ2p2vC8qDSHnQRwRXegTOTIz8fF+MvVZepwr8k5IX84cutR/7ObP3AK5xwKXSnr4JVmwdggXQBh+R+XwbXJSq6N9fpqepSVbjkSb9n9ql/uDj7xJfZwazvzh6Gc+jJkHuvgz3/CNjhIqAJVp4s+8J7TKbjY6mKj1aXq8IlG97s6Tz2fy3M3vAjdmuPQ8KBvetqFFcfQPdggsyVaJzeBf+zC8AdCmarOGzHp5erS1XhEiU9iT3Nw2+eqR/6fum1LVmbh/BbEJ15pFMOBntWodqbyKeWsbC1AuvkfuT9Y6ALHIZVqEj/z4DRU7V9LxLStUi6EH4DojkDOB7sRMLrtxEJwB01IDUBTg3SaYKkU5G+wqVHegLJg3NP/0vpNC0ZzsNq7oJoz4Om5wDHgTMmzBydQ3FmGu5AwN4+i1wbkOVBCNuqLlWFS4r0RNK5+tBL/zrU1k1WOCecuWth7TkMvbKIZE4CELBjCWcCuAMBMUqBKAO0ASAAiOqkr/AvBvkQkV5eefWPvwEQwqotwFq8CrS0gmSXh+F8jLSWg4SELASEIlCugSwDohH0ZBsh7Bu1yrJx1v1sdckq/HMhHpofowtYvpJeCyRsIM9BWQEqANIEoUrCFwAZAK4FajQgOkuQzRVY3pS33Ln+t5Zah38dF0kXuUJ10v9jCazZ3rz13dO1Az8CnbkECWHXQI0milAAgpj0RkBbBOUJkLQglQDlCshzQCuqe3NPsaU/M4zPfsJAF9Xlq3ARkx7I8+HWrDv/s8iTgIQNWZsFZmcxXEzQX9jEYG4b/YUueot9jKbHyGsSllWHbU1B+rOQbhtCOAjtzmMd4ewdRKc+YYxOqktY4aKt3gBAHq0raQiAAbk+Cl8gqU9QTJ9Bo3kKbXcbnkyQKg9bg904O30VWtNLqK8dgnVmDmJ1Gubk59GJln9QNa4Wx/tf+oHqEla4qEkv3FYhvDZEbQ6oNUBaIOy1kLSmUARbmA57eLRzNxawg1PeHD5bfwyOTz0Go5kDaHemUfMeATsZoRicBJGsKjoVLn7SW7VlZQfzkH4LKDTstRFmxgHC7iFs7m/g/v0ulma2cH2xjuvyI3iEv4n3zI3xxSxAMqjBr7uwWnOwaouQTqMifYVL4KT3O5nwOsaonPTOGqi/BQiBYGMWS71ZbKSPxp2Hd7C/uY25fBVLNMG0HMCLLdTWHNgbI+hohEIlO0k+vl8KuxPYrUcK4UgNPRnFa1VJs8LFk8gCwNn1v/2D6fa1L7KlP2uyMfRkByYeAYWChA/ptLEehNhpppDNLhJP455sP7ZOXo/WnS7M0ftRbNyPwdYdn9/Y+cJb2t7C8/ZO3/CWuenH/HCrfuAZcbp1T5IPKjVmhYvnpJfCbhfjs1QID7K2AFmfh/DroFoTRctB2kqgjY37h9cgdPu43r8Lrh3DaXaRNqfhOQ5ISDTCladesfDsj3DItAiruQLH6N0HndpbTm586hdIK0kkJIRN61u3/k/AmOpSV7ggpL9i+qk3O0V6lc6GsP0rYC0cALWnkc/V0D3cRXLwPgh/DCOAVLuwjcIVzlFsLH8Bp65exPxgLyxtYADAABAC9tRBWDP7gSKH8FqzVzT3v8no/NxfMJZ022c2bv49Y1RWXe4KD3l4M+3tepkl7DnhNGFPHYBY2Au9MI2dK2KYaz6Pg7s+g06whVwIOCJDRw7gixQ7VMNavgx7tAB3ZAFxDKgCsrEAZ+FqFq5ZZafXciGDKQi3AYCo6c4+g1TmjOO1z1XEr/CQk75uN250ZLDHcluO1VyBrE8Djou0pWGmu7C8IWLlY5DMYJK1MDA1bJk21tJFjAdL8Lan4PcIiCIQWZCdZYiZJQCAHvWBLAI5AYTXgHACEElAK9ScmSdLg6lRvPY5bYqouuwV6R8y9NPNd7l2fbnWOnTADuY8KjRoNII38ZAVi9jKVjDs7YXZWIHZXsKwtxtbw72IeitwNxdQ36rBHiogK0C2B9mYBlwXZtiF2joBUyQgrwERtiDCOsivg9w6iCwEVvMxvj+3Mpqs3qpUMqwufRXTP2Q42f/Sy0VrX38h3ftSu5fNomtgjXvoZFehubkb2rNAygDawAiN3DfQDmBlEs4AgNIACRAJmCwFsgS6twY1XAcJAeE3AcsGGm2QlJBBAyQkTB5hxq59/+m1T/52mvVPV5e+Iv1DiuMn3vOqooj7C7M3/IQXzC2bPAGGQ8h+E6IuWEeZK4hMwQFgLAmYHJRkwGQCE4+hJ11AKw5toi50OgRJGyaLQULA1ELAs0CuA5GnEDsh1HgDgKmaWlV4c2EwHB75TOjNXl+rrRwmywXZHiisQ7cDpG0BFQqQkKBUgQYjYGcHGA2APAPyBCYeQid9mGwCk0cw2Qhk+7BaSxBzy1CzNeQNAePaEDnB9LdRDM8gsJvXjOP12/Nislld/uqkf8jR79/z8dDuXB+mK1fpIobl2KC6C9RDFB5AhYDsa+jeFvTWKkAE2VoEhS0eBBgamCIFSEICEOE0xOwK1HwTyRRQuAWsTEJGNYj6DKQ/hYbKb7ClP/P1XtPi9ON+Zq51+D/AaLk1+OqbT2/f+rqZqeu/f/+eF7weJGSvd9fH7zv6Zy+pqFOd9N8SJsnGl7JkZ8NW+T6ryBfJCEhRgzQeZEqwJgWoPwb6W1DDDZicqzMUNLgyowqQG0I25yDbi5ALe2F2zaNou1CuAQQBhmClEmKcAmkGkyfY3LnjbUna/Xud25Xl7/zF3Xu+59VefXnJrS11Gs1DT1icefwrp5pXvMAiqyO0Dn2rfmXdX3zyVv+uPwV49pdI2kJYtjGVxr866b8JdCfH310Uk/GuIn512w6eKpw6ZJJCeh6gNUxeAFqDvDpM3IcebYGEBKQNslxQvQ3MzkLVXeQtCeNYsBPA3yFoSSAQ5DABlIawfZAdYN/s0/4kCw9EQjhS+jPy9PatvxzUVw4tLT3rZ22vXRdeE2R7sNJxIMebgU4HICKQ04AAySm3/czr7PptR0+97yev3fOSW2U4i1xnm3fc+dvXwBiRq3ijotbFi4tm9K7mzjxpef7GV88s3/SdMpyFURlMNgKEBeG1ASKYqAejMohwGrI+C2p0QLPzyBcaiGYKjDpjOImHznEf1lofRhWAUkB/B2rnDEzcRzHZRNE7DpX2IJwGZDANI50BCceW0glEbQZWexlkuVDjbaj+GZg8hginYHV2g2wHqr+BfPs+5P3jEJYPEc5BWB5UtIl8fDb/yupfXJ1k/SOV/KEKb74hMhWdSvL+PZZdawfezNWDrS9+duv0J/6PV6jHIk8QjU/dffr0h17f9HfdBAOI2hTE9CJMqwEVWkiaOYYzXShLob4dQpw4BbV6N9TaAyg274canoHOYhBJCK8Fu7kCe+oQrOYSLKfmQSubLA9WewmivQhICTPpw5RVIVmbgegsgtwA0AVXiYyC8FqwwhmQx/0AIWw537r2P/Unxz+SF5M1wOiKZtVJ/w0RBAtX1Gu7HxNHG0eTeONUzZt5PKSrCp1taZ1n1z3iZbcJrw1n8RrIlSuBVgPat5HMANtLXZCSWLizBnzmb5Acvxk63oHROUi4sJq74cxfCzm7BxTWAEMw0RhmuAUd9QHLhZxZBrVngCSG2jgJ3V8HCJC1GVDYAgxgkjF03IdRKcitQdSmAK2he2egkyFU0oeOdnDPiXc8rz964KNaF9VYYxXTf31E0dq9UbR274Mx/8nzjaSav3A9jAKKBCYewYyHIMeBAODt2JjWbQAE2R0in/SgJusook2QdHnG1m1A7NqH/BErMI4NezsCbRYgzEA2ZkDSAoIQkBIgAgmLS6nSBiwHyFOYIoMBIKdXQPUmTK0GeA4oSkFeAJFGEOMeVHcVV1/14+974Pg7f2xr6/Z3KZWMK7pV4c0/Cb7TuerA4rP+1HU7cyCC0QUEJEi6IANQWsCKAHtsQIMxzGALyFNIuwGrsQK7uQfW1D6IuRVQrQaRGchBDCoUyA9A9Qbg+YBjc9UnjmEmA5gi48SZJIc1RQZyXIjpXTDz01DtALpmg1yXZdL1FleYIEDCxszcE78nS3a2o2jtfq3zuKJcRfpvLuRxOocPLTzrnfXmwWukPw3h1iCcGoTtAxBcvsxyUBSDogQoCpDtQ4ZzsOqLsKcPwJ7aAxF2QNKGiHKIwQiIE4AIsCz+tzGAFHzSFwooFMhyQLYPMgomi2FUBlguRFAHfA9UaIi0ABWKjdhcmwl/zrqEBNr1A88q4q00Sjbu1TqvTvyK9N8YoTv96EOL3/EXtfahR1iNZdhTeyHnDkIuHoSodwCSLCsOggfJa1mgsA4RNEDSAVku4PqAtIAs5c5uPAFgOHQhwY5qWcb/TYJ7ANoAFg+uIE+5+1ukgC7482kGGgxB3R4wnoAKzV+TpMB4AJNOQMICVI5Qy6f1hw98KM2HxyvaVTH91y9jerNPODj/zLf7teXdVmMZVnsZorMMLC8hW/AhI8Ba63OBpFGHCjk0EYUBcg0aRUBxjswEqAImGnLSCq4Ake2yHCdLYLIEyBIWqGUJa3ssB9AKpkigk1L6oDJQfxXCCUHS4bJq0IFozYFqLf46EiAn4IEXafNMC6jS/VSk//pohMtPObj4nLfboEWyAgi/AwqnQPUG8hkfO8tjOKmNNrUg+wmMayHtAEktgywkvIGEYzyQaQF5ARQKZjKAjgcoeqsgIUCOC8hZVmVKi8ObeAydc+cWUoIcD8hT6MkO1OgsVLQFUyQwRoOEDem3YTX3gGqCbyzHAsgBoc03zKQHnY2xPbj7z9N8eKKiXEX6f5jw/uK3HZy58e2WMTMQkk9UJ+BTWUiInGDnNoSSMBaLyowUgDEw0kCRhrYljGuBlM/xeRTB5Bl01IWKNiCcBiAE4LiA6wBGg5SCMRGTnwxQ5DDxGCYZQI02oOIujFYgywOKBDAKIAlRmwE1Z0G1Bsf1xgCOC9IaerABNd7AZv/ONyX5oNqWWJH+76PpzX3Hvs7j3mZJty2cBqxgBrK5BHJDAAZIYsidCTomhMg1KMuYZEJD5hIyKyMIgwe7EGkGM+hD98+iGJ6GToeQfoe/p20z+YXk0971QH4I0gomGsHEQxgQyG/Ctl0+zcmGycbQ2RjCqXPVxq8BJGAGPSCZAG7IJVAYmCLGtL/879Nkey3Oh3dVtKtIfx4tf9fz9k098c9sp1GzW/thdfZDtnZBNKZZhzPpQU/6kFpDJilLDADAGJDrwrLrcKUEQLBiAJkC0hyYcAmz6K1Cjdc5gfUaoKDBpIfhONxoDnn8gOv0rgfjeqBaG1KU4YtSPLgS9aFGm5zkGgCqAIocursOM96GaM6D6lMgy4WwQ0w3r3pRd3LiHRXpK9L/XyAiaVlBTQazsNp7YS9fA2pOAbYN092BGm4AxkDUp0F5cT5hRJEDeQ5pWfAKn8mb5ECugKKAgYGBZj2PURB2yF3UeotDm7xgQtsO4LpALYSRAuS5IMcFKcUfFwJIEpjJGOJciRPgJ4RSfPMYzU8NpWAKLlnKYBpGKyw53/MT6vQH1geDBz5TUa8qWQIAPKt+aKq+/yXCa0MG05D1GVC9yWSbjKAHmyCvBjm/BwgDJtq5014rwIBr5HEGRDGT0LEB13mwlq81ZDgDe2Y/RHsWsCSPIIL4j+RaO1wLpDUwHsNMRiAYfh2qjP2zFFA51/0dnxNey+GubNAE2T6XNrMYIAHhtRA09+wNa0vXpsnWyTjeqEypKtIDSTG6b5is/W3bnnoxGdgkHAgrABkCojFMnkC25kGz80zOQR9m1AO05nBEWvzxLOPGkO9BdQKolgdyA0i4EFYNsjYHEbRAICDLgaLgECXPuH6fF/wz4xh6ewO6ewYmGoPynH8WDJCnQBZBZxOQEIDlgjwfVGuA6k0QCGbch0nHIGmDnAAgAdeq7xr277ttNDx6W0W/ivQAgKyYnBhMVj/ckOELhBYBaQnSAHI+ManWBvkBkKbQOxsw0QDkBayr930mZVRWYMIAquFAeQTSBJkRhPRKpaSCmQxLkudAGsEMu9DjHpClIE1AlnEym06APILJEpAqzj9ZTDKCGq1DJyOO6SG4UWbZMGkC3T0NPd4BUZlYqxynT7zv99fOfPKNSsWVI0NF+geR6+RsPz7zvqasP88SfpPI4rU9jsu2HrYNpCmfzF4ImluEmWnxx5MEJp7w4InglT5yUkAMU1Ac88dhgCzixDgZAekEetyFjnrcabXcsqGkmeQkAZ3DpOUNkIxh0hFU1IOebEBPNqHjHntzJhEoy2BGXej+Weh0xLlEOsbq8ff8zqnVv/5vWdo9W1HvAuaOF+0LI+E2vIWnX7X7xR90Zq+FNbUXojnLia1j84leFIDnQXdqMI5gYveGMJMxn7xEeNAD0HD8rxWMLmCSMZcjVX7+V0GWA3JDCK8OSIsbVHkKo3Lk443Bsfv+9LX7dz//dwEAgsuROh1Cx13ofAKAILwWRDAFEjaOH3/3q4bDo7cARhmjVZxsHc3zUTWQXlVv/mG4Vrjn0OyNH4QsS4ogbk65DpP+3EySY7HKcpyB+gMmfFFweKMVoHIYrUFEMFqzUlLlfANIG0RcoycnALkhSEpuYo23YeIBjFbI0373+PF3v6oZrjwdQoLsgBtmfh0wGmq0BTU8y/IEacNkEYxKMdO86keGwwduHQyPfqqiWhXe/KMQwvFb7aueHE5fs0uGs0xKxwNZFpcpLcl/DHhT4WAMs70OPewC5+TA5d8lY1gdqXKu6Vs2yK9xlcXx2QrQr3OsTwSkE6jhGvRkB2m0uXn86Dt+sWG3nz0z/ZgXCbcOUZuBaC1Atuchah2+CewQMpiCbCzyk8IYWKCZZrB8Y5L2jsXpzn0V3SrSf0MonQ370an37z74fT97bneykA5XXFDKgQGO4YcDmP42dH8NerwFk6d8elsOICSM1jDpmONxgE/0WosrLa7PN5Ex/FTIE/76ImWZgcqAIvY7tf3fDRCk14JszLEjg+vzazGAkDZE0IZozULUZyDsgFWW6ajVGz7w0Sjd+lJFtyq8+UehVRptb9z6fzqNg88lK+DTnkraS8ENoGEXarAJk4w40cxTwM5hLAdGWCDH5yQ0Z5WksH2QVyubUTZg2+fr7jo+JweWELVp7tqOvXCaHvccGAPhhKyzqXdAnl/aCsYweQ6SFsgLgbAOSAlBBDFYA7rHQEZX6sqK9N8ciiIafPXO33/Rgd3Pf8PszONfQrYnEHugoQ0a1lk9MNyAGq7BwEDYAYcWlsfN0Sx6sGuqFVdtzuW1WvPnLItFZylXdqCL0oGhzrp8aQPShrA8wPEga1OgoM7fJx3CJOPyyVPjig/R+RIoigzspl9Jiqvw5p8AA612+ne/x5LOdC1YepRJx1INz0JP+kAyxtrqh99EyXBKQjSF34ZszEN4DQ5NtGbSCgEeGHFAQYuHS2yX5QNSAkKAyn+4imPz522PrQW1AdluqfYsewHJBCaLAZQSZcvhJDhLYfqb0L01vulUhqY3/yylktE42fhcRbnqpP+mcezUX79CC9kjY1ydT5QRUpF0FHQhQ3cXTJFy59Nv8MF6rhRJAqZImYDSYsmA6zPZVQHk4NO+VuMhc8cDJkOehZVWKS2o89efG0TJErYAsbnRRY7H+p4iZ+39uAeTJxB+E7blQjihfaC+/HpnbbG1euYjv24erJNWqEj/jXHi5Ht/+e9+7PCVP3GzK2orZHmgUnfPIUbK9fgihRpvQo03QNKBVYY457T5sGy2A6nXYGo+SAqYNIFJhiDt8E1kABjN5lEgfjLYPsivcXdYa35KSP5+Uk1DWy5PYBkDOD5M3MeevS/8ZctptE6c+MvXKJ1Vs7IV6b/FZDePFNyQh8W9OsiyYYwuh7tTmHSMzbVPvzMfrUXzs0/8UTXagikyCMsDuTWQX4exLFC9BtgWqynP7WV2fCDk2r2Oeqyj8ZsQYYedE4LgXPJRCtUcDo/qDcg45ptPSIg0gumtQ/XOYHHmiT9l0pE4duYDr6joV5H+WyttJjuFkTWWKUgbxhiYLIFOxkCRYv3MJ996/Ni7XquLJNVCDpa8Z/5U0TvJb76+AGHmIUjwiV+ELFYTAmR5rKNxHJ68UgU3n1wfmJqGaYT8xND85DC2ZOuQQoMsyV9nSRjXBiW1Uu48BiV9kOV9y7/3qdZVzydjHEDI7uj+92puBVe4zEivtD0FUzoUIGPvehP1sHb6Y288eeIvXxdHG8cB4NSZD/3m5vZtf2ZUrhrh8tP27fne37ONgUknEPGQp50IHLOrAibLQAULzMjxQXnM8gPJAyWUl9JmKYDcgAp9XvEJy4KxBIdFWQaTTGCyCEU23mG7v28eRNKamXvC90IreWDpu95EKnMBgZObn3r1+ubn/qRQca+i8sOoevOPIcnHRwO7fo3ndpaEU+fENR3jzIn/8ycnjr3715Jk++T5G0Slkyzrn83y0VqUbN4VJ5sPdILd32PyGCaLoaMe9HgHOh6CiMqOrcuzt/EEUJzckhHsr9Pvw3S3gUEP6PWB7hYvgSslTRTHoG4XZuMU1NYJJP3jm6dPf+i/nTrzkd/8JxDemZ1+9A9ddc1PvnVm6lEvAJEl7ADCbaLduvImkKAoOnun0ml14n+zv9OHw5sI7NZ1u+ee9rtT8zfcZLX24MyZj/7ByWPv/q0s7X3DE1WQ5VqW3w5ry9dc98hXfZQsl58YQsLq7IaY3sUNrCSBGfeg+usweQKyXZCwobMIJh1wD8DyAdsFOSFE2OaKTpHBjHdQ9M8gGRw7e+rsx3/77OZnf/+bfV9CWN7c7BN/bN/is/6HKB0hhO0Bjg8iCyabQMU9fPFLv/mE0fjErRWdLyPSA4BnNw5Ydr1D0lFp2j2VZYNvWs1IRCKs7Tn82Cf93hehCsByYXWWQbUWd3jTCUyeQQ3WUPRXYXQO4XCDymRjQNiQjQXIoANyfBgSnETH7KJQjNdweu2Tv3ty429+7h/6+bZVm2k1D92kVDLs9u/+ABPeCRYXn/4f9+1+/u/ppA8ZznAPwm9yE0xr6KgHNVzHF7/0608aDo9+tqLzZRLTPxjmDI8g/9bmMowxejw6/qXPfvLf7n7c9a89It2GrYcuEA9gklFZ4gy4uWUHQNoHdAHh1oFy0YNoLkC0ZjnRNRp6MmRHNJXA5BFcGewP3Olro3T7zr9D+PnF2Rt+YmXlua/Jst6Zkyf+6teMSqRl15v7dj//N8hyYXf2QTQXIYIm5wu6gEnZCJmEBJGoOr6XU0z/L5oUq2S4uXnLW+dbh38KqmCPnPEmUCRcEq3PQDhhaSXoQXhNLnu6NcjGFKjRBsIQCELuA2hwEqsVAm/2iiCYP5jkg/vTrHfGtRvLU60rvneqfe3zlhdvepX0GrDsWqMd7vmulrfwnGZtz01kOZBeE7I+B/KbrItLI5h0ApOM2HEtnUCqYiqK1u/MVbRVXcWK9P+USE8E/uyVj7725+4XTgPCrbEGX6UwWvEW8sYMKGhCWD43p4jK7YYxhOOx941tnzeDJU0gYmdl4dYRNPbuC4KFq6FzTLevecHe5ef+Rmv68JOEW4MMpyD8NsjyIdw6pNuEsGuQQQtke0CeQE+6vD406kMnAxbYqRie9B/hkn1lnO7ck6voTHUtL5OY/p/1SyCSob/wyEcd/sXPS78N8pqs37FsIIughmuAsGFN74aoTcGAYNIIuncG+c4DMHkMq70H1vwjIJrTpcRB8xBLkZ+XLZh4CD3ehkoGAAjSb7FrAhH/PDfgsqsuytVBBWt9SPAiiHTIk1+qYKsRAoxW0MkAaryG4eDe21a3bvnFYbL+yeqqXgYx/T8HjtVYPrz3hz4Po0C2X+pzQlZT6jZMkbGtX38dkA5Erc11+CKBTocw2Qhq5EMEndL5wGeJg20Dng9CAxRPoLUGktF541fht1jURoJ9L0nwDAB5PExOkvU/QkA7HmTqwxQ5jC54YYQbAELAxEOoXgNNy3ucNzqyZ5isVxe1Iv0/+rxTwm1C2AEgHcD2+eNalS4HKPdMjdn1WEgeStdsHIUyJAEAoxRbggQBEHis5EwzmDiCUTmL34qU/26RgqQFI6xSl5+ULms+yG+AHBeGBHvrBE3ADbjJVeQgL2TvTGnBRE3AGOg8AlleFbJWpP/6ENJxg8aeRzjCnxP+FCen0uZTVBC7HEc9dNdv+1QRb4+azYNPIctrki44LhQSVnOFnwperZyz9QHPA8IAJnABbUBpVur3dWn7nfKEVpGCEpfDF5VBJwOQkJCNJUjbhwHx5JblAl5QnvoSEKWLGpVWg+c89UmCSP490i8s3vjSlT3f80tbm7e+69iRP/+FivSXL+H96YUbvuPw03//PXpnFWp4FjqLgMk2RBnm6LiPnTOf/ui997/pR30ZXu3sfsGVUjhNy3JhbA/Ca/CJHDZ5EMWUSZLSvJgBBkTEp7ftQPhNbm4JCyod8s9LBpwsK35yWI1dbETlBTBJBD3a4qGW+jTgeBzPa8XDK0UG2C4rSvMYpohBRsuV3c/9hYXFp/9bk0fSpCNpe52m48+1lvd97yscf7p9751/+B8q0l8upSrp1nxv5hEEIf3a0v5rHv2at+nBBnvTaAVTxFAqhSkSQDrY2bjt/fcdectL83y0eXDhhvfbRbrf5DFPUrk1nsN1Qz7dHZdDoTiCSWIgiUGOw3G9ZPUmNTuQQkBLB5A2byjMJzBFAiIBUZ+FtXAVxNxuHn4ZdIHxNvvhZ1F5Axmck02AiG3DdcEq0CzC8uxTflX6Hduxm03IEEoEEJYDEhak1/QWdz/7xyyn3rnrC7/xwvNpPAlJRBIQQussrkj/sCG815idfvQPHNj74j/mS21BjzZ47tVvQYRtVlIWGcfeWYTe4J6PdppXfCd0Li3ptcvKJv85t3xN5TBJzHO2eQo96gJ5wsmsWyvDnXMhTw0kLTZ/FRJk+zB5BEpHIBKwZvdD7DoA02qwZ6bREPk8TBrxnIDjgc69vjzhx4oxgCqXSACwnea0kD7fmH679OCxQH4LZDkw8dCaaT/yBddd/0sfP3ns3a+77pqf+YTOeftKLnHm87e9+pF5NtiuSpaX+p0tnPZM55H/5uChH3u9DDusoCwSkOXB6qyA2vM86F0UQMpbBfVoC2qyDZ2OoNMBdDrg07K2AKuxxCGIEzCRyqRUT7rQow3AKIhgGqI2zaOJfh0Ia0x8pdiDMxrDQHNokkYgx4OYWwE6HRhbgPIyREpiIElK/3wJE0+gh9tAMuapLscH8hRquAEdd2FUAbIc/vnhFEgIGCIujRoFPdqGjnv8lCCLVaDlZhXhNaEtq3/rJ/7do5J480R10l/CCN3px+7uPOb1gOHpKmGxSMzxmfCdKS4XniOX1qBkxIktDMgJIIPpcvk3QcddzgsEL3bT6Rh6tIlitAYdd0GWC4vKk9z2AFexRLm0IjQZn9JkeYCw+PVYpYHVeMInkW0DngPju6CkTISlBHkupGVBj/o81euH/NrDFndr8/R88stEZ6MrEoIXrDgBBAwbUp0vfdZBMNyAA1qPf+Lv3vOpT/ywX5H+EoZhWz3obMRTU/VWWfJrglptnngaTYDxiAfKy8QQKmObvloHcDwgz6AG69BRl+PqPGGl43gDarINkw7RG9z3QSVEdz6c+0Gu0qSgNOaxQRCXJrOoJKXL1dA8BpIRKItZqSkkqN6G8adgfJtvgiwvJ7u440tKAUnEN0qrBdQWIcA3jeluw0Tj0snZ5hvZ8SBcD2Z2kV0attagBxulB1CbQ7Ushp70YLJYEglpjFYV6S9R5CpZG0ZnP9r2p5+p4y5vFQwaoM4UTD0ApQXX0nPeKGiyhCsrRoPcGkR7EdRssYW35UKVazgJgE55JxU/Oerwa0t7tUrnTTaBSYcwwoIqSnGYtEGWyy7LtTbguWxUVXZqya1DBG0YAgRJULPOLm5a8/SWNkz8c87IpiwX+Q6KKRfaJlh9AZkmHKapAiCeKINlQ0+1kC3VoEUB/0Qd8mwNCGsw01MgpYHTZ2AGayBpy/KRV5H+UkWc9e4+1b39l9pTh5+p0yFMNACac1wfJ/Cpee76as2aeqP5KVGkQJ5wGdJxQPUOpDHnJ6SEEOy5UxrG1pzwCjXZglFpmTLxZJbJI5AbwpreA5pdgGk1YCRBlD9bJQNIafOIorB4eIUEoMyDJrR5zvF9UQBpUnrlo9T5gC3NpeAusF8H4jE/VZICUDVoaiGtFciCDPakBlvtgq57SOZtyMTA7Tf42+WxICJ5zjLoYVfUuFyqNySkdN3ObOjvOgzwY1/YLBegNAOiCUxcuh0XGa/00TlMOoaOB0Ce86IGzcawJC1Q2ADVOpBhhyUITljqbTIIvwmrvZs7qYbHCEV9GmJxD/RcG0XDhrEEZGqA0RBIxyCnBlnrQLRmgakpmJoPiDKU0SjJnpY5AS+hIItvFGEskCGQAaAByguYeMSTYJMuUOQQXh0yaEIWEvYIENrA+DaUB4gckIMUevs0VP84Tm98+reMUVl10l/CSLPBqdX1v/m1uYUbfxBGQUcDiP72+dE+E4+gJzxqSrbHwrLYQjHagB5tli7IbB5l8hRwfQjXYxu/ogDFcXnTZKVsoAU5swIjLYihB+MEEM05mFYd2pUwkrd2wnUgOouwRBmr1zpAqwXdDKBdCREVoELxz5cSsB2u/ztO+cZSIC6fKjKEDmxQ6EBEDvcHABidA/EQZmcLzukmbN/j5BgGlEi4OwIU50A0KR8cBkTiYcuNy6sja0xBlgNhh1xqTCMgnoBsF6Yoym6pAAWc6BrLhYSByVMIh/1tdD6CyWIIITjOTlMgTfh7aQURtiEas5wDtFqA0hBEMOdclJVhaYImQBOMY4GmpiH8gCs2gQ9j86ktcgMSBPg8p4tCMdmF4K9T7OIGVYY8SkO5gK5ZsGUL0hiIIuNKTZHAREOY7g579RSKbQuV5vWh4xH0YBswBtuj+99mjC4etj2by4r0ZcDemr72qWT53OU0xPYfmldiku3xBJQXwhQFSKtykRoPjyCPgIwXMMCAa/r9dejxDqAUyKuDmh2g3mBSnVseUe61IteD8V0Ym0MRKs2jEPrQ7RC6ZjPZE96Pqz2Jom6VtfvSccFoTjzzguP8PAfyDKT4aWBcAUgBWRAvnctikLAh/BbnDEnMH1MKyFKYYQ+qexZ6sIa1M5940wMPvPVlWmdRddI/DFAU8eDk6vt/o9Bpb//BH/rdc9Uacc7iT1qgoAkKakxqlcMUZVhb5Nzuj/uclJ4Tj6kUKurBqBTCbcISggdKtH5QZAbi7YM2V32EMtCqDKsEQDafPUYSTOlEzkeSQBEQspqGMyFIVbAvz4NvCMhKvX40APoGctSGbLEWiHIFYzmgsMM1/aDOXedoCKNzkHRgjIIeb6Hon9Zra5/+n0dPvvunHq6x/OUZ3pQ087T1SB31eCKp3ENr8gRGZRDinGkTy4rpnAIy7kNNNrF65iO/sdO/+11Le573ioVd3/ajOp3A5BNWOMKw507PgnE8rqpIC1RvAY0G9wOkLMMbQNuAkmUYkxaQSpReOYaNoizBLoIKoKKs81usrwcBcCzAtkAqZ5OreAg96YM2JU9xBU2uBJU+/SQkW50kI6BIYIyCirrIB6eKtc3P/NGJ9U/83MO1Nn8ZhzeAEHZwaPl7/hyWA8vvsOaGiMmaR1xHtxyYPOOQoTwNi+FpnDjxl79ydvOW/56kO8cHg/s+Q1q7dX/+CSQtWK0lWO1lkBPAGC5DEhEvXw4bQLPOUmPJhNWeQB5qaNtA5gQR56Bc8Z8Ha04QBWCPDGQvAU1ijudDD6bmQocO4DmA5UDYHt/EuoCO+jDJGATJIrWCQyU2nkrPb2TR6QhF9xiywZHi7tPve+r5Om1F+ofdSa+iZPMr062rXyj8Fgnbh0lGKEYbXHkRvHPKRH0WjgkJk8dQw9PY2rr9baP4zGcAYGnl2T++a+nbX0lau8JrwGrvAtWnOGbWhk99Xe61CmswjRDK56cIGQ5rjCRoCyAjIAriOL1QZSOK43aKc9DOANhahxlsc5jlODC+De0Qfz/b4mXStQa7NpD1oD8OeKSQYPjJQ8RzvrUW+/uP1qHiLUGAHGfbn1mee8qrOq0rvqvTvuY7JtHaV5ROxxXpL33S6zjdvmc0PvmZmdnHvwB54hSjs7jn3v/14tCdud4ip6Mm21DDdZg8BkkHMAbHjr/n5ze2PvcmY3QGAJ2pw9/eaV357SDBaka/yRqac/Or5fofcjyQ64N8j5tRiQJNEogoh5UJkLSgXAOChCwAZKVGJ0u5J6AUzGQEvXMaavs4zLgH0gQBG0JJiFyDlOFQyLHYbtwNyqEWls+QKbedG1PqdOq8eogsLrcaooa/+FTbn20v7brpFe3ONTc2W1c+0fOn94zGJ24viqj/sOrZ4DJGvb73sQDIqExF8cZdrttaJmE7xihltFYH933/H08vPfUZDzzw1p86e+pD/0urLN578Adeu7z/Ba8QIF9Pth2onI2eGvNcwy8yTly9kKedHI9HB12Xb4YoZlIrBTQaUPNNZA2CHRHkKAeNI7YLTGMmrR/ARCOoM/ci27gbpoghm8uw5w5BtBdAng/YDuA6ML5TljLL6s9oDDPo8ZJolfNWRRKsOwp4kwuSCdR4G6p7EjqLIJzS/VnY0NkE22s3fzibbPSgc0lkybWd218/jE7fXCWylyhGo+O3f+3/x8n2ka/9/3seeMOL6OhbbFXEQ63zdN+Bl/zXlb3P/xlh1yyTTXhhcjYqk0WPjaCAMomscRXILjehFAUTPc/ZqEnlIF3jRLUgUGFgJIHs0nk5HsNkKYvIlGYZsSCopAddRCAY2CRBnQUmb5aBcheoh+cNZnHOwXm8BZ0My82KHiiLIIoCojEFTM3BCpv8PbonWVkaTnPvYryNduuqZ2l3HkblICJ4duPAyY1P/nx/svrhKrx5WFb1i0SrNDJGq30r3/37u+ae/NNCuJIsnpIy6YiVmMIqJ5oiLkl6DQgv5EZSud4HQrBCUghQxhtLqFaHbrJ/jlCAdnhARUQJ9LjHq0FJ8ItROUye8s8wCsJrQU7vBk3NlsPnKRNfG67XF5rDozwvF0UPWEpsBxBueF5liiDghlkaAypnSUVzlpPiImMnN68Jq7EEWZuD63Xmau7sE7Ksvxan23dXJ/3DFAf3/8CfzLWv+48mT4GQSW28BiwCj+npAirp84zqxGUfy2wCUe+w8MtzAc/jTqsQQMQqSOQ5RKJgHN6HayRxz6u0G4fWvKjNcgEQZDhd3o05ZHsF1JrhBDbh9Z8mTbnh5AeA78PUA8B3IAMfYqcFEw0By2Ujq3MbFicTmMmQh0hq02xoFTa4cuXVIM0cIB3++0ZDTxqoWcEBr/flXRjci127nvGTu3Y98z9BF3Jj/TNvO3n6A/+lIv3DIfGxXCWckPdQ2R4obEG4Pp+W4yZM1IOabEGlI+jRaajxBmQ4D6u9AtlchGh0uBsrxNc0rABEEcTAhwk8QAhITaBhBDPqwiRDQEjoRAAYlcmxBau5xKOAtTYviI4SIJ7ARBN+GgjBAyO+A9VwOEme8WC1W5DbPZjRkEuX52TU8YhvMGMg/AYorLM1YWaBigaMUuXSOsW7dfMUq6fe/7qNrdvesrzynJ/dc+DFr7G9TssUKZbdzs/NTz/25cgnsju4/4MPnH7fD1akv0ShoMZG2DFJ+Fzv5v4NSQvCsmGCFmA5MCqBijdRpAPeWiItrvtLi+UGWnHtIGOnBJMloPG4tBMRoELB9Hagx31A2uhuf/EDUbxxpBXufUbgTV8lvBaoPgfh1wFhwYwGwLAPpGXDyQDCcUvNveSnhiSYwIJWIUSigDiGGff4tUgLJougY77ByKtxJxlgebI2EEVeTmQl0JMdqP4q0tHprfnO9S9f6jz2F0WR1wECuXXYgC9J+jodYs6f+X6vsdK58+4/enYV01+C6O18+WNG5ape2/MYKW0P2rBNXzLmJpTfgAzbAIiXOBcxSHrsSenU2UAqT1gSnKUwacwxvdHsZQPJ8oLREGawA5NF2Nm8/a+O3f+nv7R++mNvDu3WowO78ygiAeHXQW4NgOZkd9KHjoccs2cTfhL5DV4OGmeQkxwi0pBxDpokwHgAPdnh16kVm1jFfZh0yNohU64WtWzWDjkub1AUfIOoyQ5COE+uyfBpZExNODXIYIonsGyPxxHtAEI65AdzBzqda5+5vv7pN1Yn/SWIU2c+/FtFMRnsXvqOX3ayyZywXIAsiKANCtuA7UL4LchwFiodlG1/joXJcmAmXZhB8jVyXwVxfgM6gbQp3ctSwBjkaX9kVKYAYLv75ff4VvPKpnX4iSaLeJTRgJ2Ly2Ta5AknqkMmHkYOkKeA0RDSAiwXRpf+mlpBp2NAsdOaSnrQSR8i7vJ8LRGEZXNuEIQsdYhDSJTyasuv62gbAEG4DR6yArgcWrpL6GwCNTgDk41dywraRRH1qpP+EsR4svr5NNlac4S3K026q0onkW3Xp0mwYM0kI3YVTvn6ymCa3Ra8EHrcRTE4DR13oZMhTNLnXbSQIFD5FIjLIZYUoTN1naXUUhyvHxlOTn0qTneOuFZtyZX1fRySDNDbuO2TJ46881e3Nm55d5p2V5udq57Ae25jmBHX3lV/jSUJZJUxe43POl1q9FXBRFd5aSTL2xPJDXBufSgsyeXWLAcZgF2WZyHr85BhecqfG7YXsnwysD2KI4PFTvva71xb/9QfV6S/RBElm3dubN/+v9e3bnljlGzcVWvsu851pxZMkSIdndnZPvvpDyTx5knf7RwUTh3Sb7MBa9zXp4/91Z8MB/d/bjg6dkvgzV4rSDokJCepRXY+WaUy1nbz4orR+OTtk3TrjjQfnIySjXtFHs3YaXRFd+sLHz5x6v2v7na//IHJ+NRXxpNTX1E6H7eah25UozXk/eMoesdQjM8CecZkbs0BtTrP6gqH8w3bY+99twHhdyBrM+XGdQMkESjLWMk5mcCM+zzo7vgQjRmI1ixbnFg2l1ZJsvTBC84P5wjLgzZqtLN5+weLYtKtSH+JI0m2Townq3fYbrs9GRy5c2fjtg8eOfEXPz6MT3/CdZpLgdO5hsiG0bo4dew9f3Ds2Dt+uje47wNBuHxFe+rwjZbbcIXDprFkOSA3YBJ5NZAuoKIuuv27PzBJNr4AAFk+OhvF63cNxyc+td2/+x2TeP2O88m2SsaT8ck7u92vfGh9/dNvXN+69Q29wX0facB5IcFA2A0Itw4iCZOUzTHLAbkhhM/W5LIcnoHRHPOnUfnkyTl3GHc5XAqboDpbD0JaLHPQCiSIJRe2c963E3kKC7Iz3b72Rb3unR/Pi/EFt1Su/On/tZIl6bWXZm74ZeF3FGw/O3b/n77q3OdueNL/s+7YtTlywnK2lh3JSFolkWzo/jqyU3fg/vve9BPrO5//H9/SxSXh1p3OU65YePZH3bnrYc9eySrQpLRC8Ztcl3f983G5UTnMqAs93ITRBecsTsA5Q9xnX83WPERjuvTqMWwpkkw4hxAW25gQsaf+aAc6m8AkQ6T9Y/2vHnnz84bjE5+uEtmHIQqV9E6sf+KV/yAZ3bBgmaXhTYVuwJaAkx4oj8tGkClPJfqWn8bG6HSU7vzNV9c/9KhHLz7xi9CKm2nJsDSMzQEhIIp66Yps86meTli2oAseczx3M+iCX1eesl24kECZ3J4fZCEBKhdamKIAHB8ybMEkLVjJsHX1/h/50C1ffm1Ykf5yg+0p5IoNo0o5M4xmu72YIIopJpxRmA6WX5ZMTm/0krV3fkvEhykmyfaXb7n952cBUsYoZYxWj7/h9UedPJnNN+5lP8/GAoRbg9E8KwwhQHYNsIPSAlAAwubPZzGoyNijU2uuOo270PGArQ6lzX5A50qotQ5ISK5WJSRxzhuliukvH2Rpd63uzj+JsqhOwgZ5daZnNODhdMspXRdiiCyeieK1L4/SrX9WSKB1FmmdxVrnqTFFdmr1/f9tpvPIH6JsXNPpkEjlxEMmMVCkPFMbdiAbM6CwdISTNld5ipxvAmkBRQY92kbaX92JJ6eOOm5nzmQTqOFZqOFZmCLlxRVaQcf9YnPzc+/o9r/63gtJ+uqkvwDYOP2Jd+Tj9eGe2af+USjtfeQErNA0+nzLn2wXsj4Pa7IAsRX+qxxOt9/xywcB4NpH/MePh0SHKR0o2202yRiP9TZ1nrVtdthHM6qzd+eYbQ0pnrDFeRojjtaObG99/r1huHxtNjzV7259/pOki6Az/ehnCa8F2G62fvZv3nz/sbdfcG/8ivQXCN3+3R/Ms8G/OWi5f1yzvGuk3z5vCsXzumwhKNwGhOX/q16nO+/7f28699/XXP2K93WaVz6XUA7DSAk4pR+mZXOFSSlOYl0PlGcgIdBoHXp8o/2Ix+tkgCxa723t3PEXjt1cbHUOP2Xt1Ef+XAuK7r/vTa+4KIoMFf0uHEbRmZuzZGdLJ32QdHjjuFvnRk9RsDWgcECW/5CFoUneP6Yt2bedeouExfaBw2G50C2CSWMYoyAsXkbBfj4uh2MgQFhwnfbeg0vf9TYiG7Cc4ah77IvCDuTynuf9NFQhz5z5yB9oXWQV6S9TqHxSnNPhU9hmG0CtWf2Y5Vhb/9s/OLP+qd95qF7Pkfvf8soi7fcXl779Za6w54zOIaI6yPFh8hRq0uVGGgjC8diDR9qA1ywtwSVABKvYxRtdDBqHDv2bPyK/xYl7OoJt16aNUTm0kqfPfuz1eT7eqkh/mfG+rE2W5csQOh5Bx33oZIRCxaNCxf2H8gWdOPm+X8nz8WDX3NNe6bmdFRFOQdbnYIxmYVuRsp5I2uc7PeTXWTwXNiHM4vm9WHrSLfOUgm8Oy8PKnuf9Qpldw2/uXTn2wFtflcRbp6rqzWWC2enHvCQIdx0SbpMdyADowRqKnWM4efRdv716+oOvvRAWe6PR8c850lup+wtPJMsB2SGf4uVLIbe0RiyK0mGhDvJ53RB5Na72uAFvVhcsrRYuPzHYD8iGcELU6nsOu1bjwGh0/AtFMdl5KN6bqGh3gUFQvCnZlLtqY95skg2h8nGmdblM6oK8NqmEUwM5NXZ18OoQzXnI9jJEbZolzC53kEHlis9zSk6UrspOwNtfbB+wPQi/wX+8BsitwRBhqnPdc12ntViFN5cJdB4rUyTsOJZOAFkAqsCprVt+9dTWZ37lQrymerjyWN+fu0LDxONk44uNcPpRKHKQK0Beq1wS57ALQ57x6KNW7NqsVbkLyzu/fNrkCc/2pmPevvI1xvdkeTix+t5XT6Izd1XhzWWC7uiB9/nezP4w2HUNtIJJRzh25O2vXj3116+7EK+nUd93w97d3/0bS7ue8TPa5AOls4nvdA4ZXbo5nJMk2w6rKW0bpDVMEgHlXC+5Pi+VKCXXerSDon8SerLFQ+qlFgdG4+i9b/zZtTMfe0Oej3ceqvdYCc4ujhiH9i995/+Y61z/706sfewXzm7d8nsX4lU0Gweftmflub/Wal/1FLJ9LkOW87wkbB4+14oXz7UWQc0Z/tioB9U/C5OMIMIpyM4SD5eTgEkmKNbuR77+Fdx/8t0/qnTWM4CC0coIqUbDo7cVRTSoqjeXHYw5evr9Lz96+v0vv8BJ9Q83anufAiEhvDpgeTzSWK7uNFnE8mKV80qiZMzbEsc70KNN6KTPJrhuyM0rEMykDxMPoLMxeoP7PpwXkwsuLa5If5mj07ryOX6wcJBAMnA610CzaS15DZDlsQOEECDLBaQDAVHamjsP7ryyPIigw6pNrWBUwYsokgiqu4q8dwT3rr7re5VKLoqRwYr0lzPhG4eev2fXs19ba19xDQHQ2ZgdzvwWhN9gbbwuoLMJSBflsmiX6/PlrC+kBRG2uLrjsCJT1KcA24UZ9VCM1qCiLYwmpz+rTTmUW5G+woXAdPva71uZe9qvhOHyFcIJeXTQCQBhcyhjNDs45Oz6YGQCoRUbRIGAQrCbgiltTUhA1qcBj93TTBJDDzegxuu45/R7n1HotHuxvPeK9Jcp5mdv+JGwuf8K4dS4/u6XWxCLgmPxND7vssDmrxlrgSUveDvn2nDendn2Aa8GajSBJIXeOYVs4yu48+ibnzyO1269mHZYVc2pyxTrO7e/IVbjL5Plla5rBlSe8uSW3VQ3BLk1/re0ubx+bu1QUW4ntNwHvTHLmVkz6SNb/wqy3gOIk627L7albVWd/jJFFK3dk6Q7Rz27dcCGWDbJkBctk2DbwrAJ2C6fi6Zcy1maU5Gw2EXBb0HUWiw/kBYAAzMZo1i7F9nmXfjK6tuvzYvoNC7gwEgV3lQ4j6WDL3xZPVx5nNQ0k/ePsyDMrsFqLsF2fRhhcViT8bZzqJy5Sz7gBBDnPO4dr3RLGECnEXTUQzFaxxePvelAkg2OX4wrfSrSX4ZYPvDCn1o58OKfdo29O9u6D3l8Alv9r75ZOnVvVljfR8KGiAaAyqGzCa8lsgN2RrDOyQgIsByO/5MYetyDGm/BpCN16xd+aSXLBmsX2wlfhTeXKXYf/L7/vLz7uT/tWvUV9rLMQSBYTjMcxWc+GcebD4TO1KPZpThjC0EAsjYD2d7FRI+H0OmEpcKGPTWRTaCzSfqZm18++1Dr46uTvsLXxZ79L37N4sK3/bht5AKMgahNQQQtyHge1mTnoOW1XmpUboTbYlNWy+WVPdKG6CyBOrMsMMsT7rKOe6UnTgz2taxJpZLRxf57qEh/GaHmzT1R5tmCoZyT1dkVkOdDjAdQ68fgk1gGSYigDeHW2GKQBM/F1ttAEIIQsuHs0OOQpn8GJo+h80nyt5/+9+F5sU5F+goXA1TcU8afgMJpiFob6LRhfJ/t+Pp1iGCKtylKi+vwVPCmQos/BkuW3vdTvPhh0kfRPY5sfHp0692/27hUfg8V6S8j6HSgdNKHTtrQkx7kTgjYHsyox177ANZPf+zNo52779q39wW/Q07I21OKlPdfFQrGc3gQPAshPC5V6qQnAcCSfpOEZYGELPLRzsW6fbwi/WWEE5uf+hnozO6o7Dk66UKsdyDsAKYoO69CohPse3FLdl6ooh1Ylld2YIldEeII5Ngwlizt+2qQ4Qyk27RsK5x93PW/dtJp7/EAwh23vuopw8GRW40p8qp6U+HChTc67Q/jsx+3yVlyNa5RozMohqehJpswRczjinlkkyoc6bcg2yuQtQ43noTgaSjL5mVuoxHMcJulxkUqlxZu/M9WMG2RtGF0hoWFG186Hh3/QpJsrxqjqo5shQsY4phiMojPfGx9cOfrz/a+/F9NMdE1p/NkGUxDhvMQtl968Ex/zULonD3ovQAQBEQT6I1VZOt362j7zlWhspYMZmE1d7ESs/Sqn519/PfH49NHBaimdDrSpkguht9BFd5clid+NjgXbGsSE+E2If1pWK0lkFsvmVEmtGnEI4JOqdGJJtDbZ5Cd/qLqnfn0nXetvvOxj9330kSG8xIEFq5JmwdORus4uP8lbzTZBCfPfuyXNrZufUOWDzeqk77CBUWjtufJ7c41N4lgCrK5ADG/F2IXL2Umj09tsh2WHBBBD7vIT9+J6Owtwy+deOtewJhWsPQsr768KKxAkO1DuD5ABJNFIGFBOHW0O1ffBGNMFK/fp1Q8qEhf4QKAxO6lZ//K3r0vfK302rwJsT4NmltAsdRC0XEB34d0WEEJl7ek6+0zSNfuKPrbd9y+E63+fwCwNbrvjY32FY/xw4W9RJYkGG5qkeTt6W4AaI1mfe+TpOWFcbxx/0M5CF6RvgIAYGXuqb+6sutZ/0WG0xBBBzLsQNQ6QKMJXXOhHAMIgtAEyg2QZTCjPtT2caS9o4OvrL7jyq/9fptbt/2578/u94P5gyRsh2drbZYmS4t1ZyTQaBx4tG3503G0fuRChTqVnv5yhbALYXnlmW+B3JD9apIc9mYEby2Ds5NBDCKg34PZ2YTurkFNtvNRdPrmf+hb3nv3n/xYlo/OQOXl2k/DFiG2C+HVzhs8zc4/6SW7dz3rdfVg1xOrRLbCQxfceA0lgikAhtfqCMFGTHEM0+V9U2R7MEUOPdiAjnpQcT/d2rztffec/IsXf93v6wYFhITJc95F63gASmNXOwPlKUyRYmrquu8aDo/eOorO3FKRvsJDdNJbimyf6/NELDMggokGKM7ex8uU/TYAIOsdnwx6d98aOlPXr5/95J93wj3P705O/OU/+H09XwmnBg2Udn8CRALGDUC2CwPwAEo4C+m3L0h4XcX0lyn8YH5/vbb70ZZwm8J2QU4NAKCHG8g37kHSP9Ifj1Y/75C7kk3Wu2c3bv7DTrD8oqnGoe+bal39whzFqShev+vvDolIpxbUWgevtYRbJ2N4EKXIQTCl9R9PaHW7X/7A2tlPviFNds5UpK/wkGA8Ov7lNNk+WW8eeJRt16dIFTDpBGq0gWJwEvHo5Knt4b1v7XSue5bltWtTzUc8l+wAMpyFVV8Q051rv1updDienPrS187ADja/eIvKxoMwXLpWFEVbT3agJz2YdMSuCskIW+uf/asTR975q6PBA7dfkNCuuvyXNzpTh5+578AP/na9sfeRsFyYdAQ1WoNKh5BuA1ZzGRwG8UZz8pv8RBhtQiV9rJ7+wK8bEhFJV5KwpLBcSbYnVTaZqGSQTPnLPxwGC9ed0+hv7dzxFyePvft14/HqVy5YPlNd9gozs49/0TWP/M/vFF6dF6cVCS9eIAlyGxB+/UG/G8eHiYdQO8dQRDuA0ZBeG+SEvHpTOiDbw8bxD77vxPF3/RfLiBnX7ewh6SrYnhqPT35+Mj5194V8v1UiWwHGKGVUzsvdbA9ULofgHbcWqNZ+UIZQ5DAxlRUZmzuubp19bwBOhvMUnXDP88zUE2qrmze/ZrN/5/++qHL46pJXMCovTDqCTgYwKi/X5NggkmzmJCTIcUGuBwgBqBSAgbA8yHCaxw79JkRjBqK1wDZ/bh3tzuFv8/25gxfb+60S2QogCMtxGvNhffeVZHkgIWFUwcMj+txqTRvkuqCi4Lp9PACExQ0n22MPy6AOqnd4dxZJCMtDUFvam6bdU3G8/kBF+goXDfJivDWenPq87TZb9fahR5o85hIjAJ1FQJ5wrO74vCUoGgBFXNr5BSAQYFQZGtVYoAYJMoAjgvlauOuxWTbciqKzX61IX+GiQVFMeqPh0duKbLizs3H7R7pbX/jwoPvVm5u1vU832QRQOS9mAECq4PhfWBCWw170ZPHmERD74mjFOYDKYQlvqtm+8vFaF+PR8OgdF/q9VolshfNIk52zJ4684zfPJ3zC9rLxem/f4rP+UMVdmCKDbC5wWOPWobMJdJFBWC7IsnmFZtQHSfbEhBNAdDxQXIeftpfdYGapSmQrXNTQOk/W1v/2jSodQEfb0FEPJk9ZPekEvE1Q5VzOJAGdDFBsH0G+cTeK7imYdAzo0g1NFyBtLorIojrpK3z9E1E6/lXXvOLPpNvhWDicAtXa7F+vNY8FShsQvGpHp2MUw1XoIoZM+jDZCMLyoYsUp0998PUnV9/3X6uYvsJFC2kF9cNP+NV3Ts8+/rlkeZB+hyerGlO8SrPIgTKuJ9uFKVKo0VkcO/neVx5f++hPOm5rJgwWryUinDr1gd86ceKvfkWrdHJxVKsqVPi7j3+n3jp8w2++qxXuvQlFBtgelyWlfb47a4qcvS4VW3ibNMK9X/69l6+f/dRbtM4jKd2GELZjjFFap5HWRXrRvL/qElf4eychSasz97ibVG8VJo8hPe646tEm8t4qyPYhnBDGGJhkAJPHuPfe//1jm5ufe/u5DedKpUOl0ovzpq4ucYW/C2N0QX4IMQmhVApIC+R4MEZBjdYAEMgOYFQGNV7D/af+6iU7w/vfY4zKLomburrEFf7+SS9EvXPFIx/79P95u+qfEsJrQjZmodMJVHcVKtqGzsa45+hbnzuYnPi01vnkYluxU530Ff6pJ70ede/9ksnGyuSJ0KqA8BqQzTn2r9x4AMXgFJTJJ0qlg0vt/VV1+gpfl/g3f/gHVtLekaGKutDpBLBtUK0NUZuB1d4HYdcuyepfRfoKXxdZ2l1XSS83KgF0DpPGMFnKcgNpg4S8JElfhTcVviGKZEfZbpvX7UyGIGnBFBl0PolgtLkU31N10lf4hvji6jvmJqOT96nJptajDZhJFyqfDL/ypd96Tnfnyx+5JBP16rJW+GZw+NB/uDlsHTxItq++etcfvGgwuP8z1W+lQoUKFSpUqFChQoUKFSpUqFChQoUKFSpUqFChQoUKFSr83/j/AXc73UIdPjHXAAAAAElFTkSuQmCC", "feats": [], "gapNote": "Zoom the satellite basemap: the plume sits on visible open-cut workings in the Talcher coalfield. Verify in Google Earth Pro (historical imagery shows how the site has changed), then report the site to GEM — that's how the map improves."}, {"key": "china-shanxi", "id": "tan20260705t043904c73s4001-E", "variant": "point", "correctSet": ["M1199.P2"], "minePrefix": null, "mine": "Shuangliu Coal Mine · Lüliang, Shanxi", "flag": "🇨🇳", "label": "China — Shanxi drainage station", "loc": "china_india", "mtype": "underground", "geo": 50, "brief": "A Tanager pass over a longwall mine in Lüliang, Shanxi — the mapped gas drainage station sits 19 m from the plume source.", "detected": "2026-07-05 · 04:39 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 1821.3, "unc": 534.7, "wind": 2.63, "windFrom": 255.1, "place": "Lüliang, Shanxi, China", "anchorLat": 37.5278763, "anchorLon": 110.8036681, "img": {"x": -1485.3, "y": 1724.7, "w": 3033.8, "h": 2995.4}, "png": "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", "feats": [{"t": "poly", "pts": [[4589.4, 2444.7], [4591.6, 1023.5], [4336.7, 1139.6], [4338.0, 317.0], [3079.5, 314.9], [3081.6, -910.1], [2282.6, -911.5], [2285.4, -2390.6], [4851.4, -2386.3], [5959.6, -2324.9], [6229.3, -2349.4], [6820.4, -2365.7], [6858.8, -2742.1], [7936.9, -2531.6], [7935.9, -1650.2], [7985.8, -1650.2], [7984.0, -1.8], [5611.9, -4.8], [5612.7, -539.7], [5243.1, -540.2], [5241.7, 442.8], [5541.3, 443.2], [5540.6, 916.3], [5955.2, 916.9], [5953.1, 2446.8], [4589.4, 2444.7]], "id": "M2011.B1", "cat": "mine boundary", "sub": "underground", "d": "Jude Coal Mine"}, {"t": "pt", "x": 6291.5, "y": -2261.1, "id": "M2011.P1", "cat": "other", "sub": "slope access or production shaft", "d": "Main Slope"}, {"t": "pt", "x": 6306.8, "y": -2344.5, "id": "M2011.P2", "cat": "other", "sub": "slope access or production shaft", "d": "Auxiliary Slope"}, {"t": "pt", "x": 6415.6, "y": -2145.9, "id": "M2011.P3", "cat": "ventilation system", "sub": "shaft", "d": "East Return Shaft"}, {"t": "pt", "x": 2751.7, "y": -1507.1, "id": "M2011.P4", "cat": "ventilation system", "sub": "shaft", "d": "West Return Shaft"}, {"t": "pt", "x": 6394.0, "y": -2338.7, "id": "M2011.P7", "cat": "other", "sub": "slope access or production shaft", "d": "Pedestrian Slope"}, {"t": "poly", "pts": [[4710.9, -11452.6], [5425.8, -11058.6], [5479.2, -10971.6], [5504.2, -10944.0], [5646.6, -10836.7], [5660.3, -10828.0], [5957.1, -10672.0], [5960.4, -10670.3], [6103.1, -10602.1], [6094.7, -10372.0], [7461.4, -9586.5], [7319.1, -9108.5], [8139.3, -9107.6], [7792.4, -7659.8], [7163.7, -7660.6], [7164.1, -7955.4], [5957.7, -7956.9], [5753.8, -8355.6], [5724.1, -8552.8], [4706.5, -8554.4], [4706.4, -8554.4], [4710.8, -11452.7], [4710.9, -11452.6]], "id": "M4817.B1", "cat": "mine boundary", "sub": "underground", "d": "Shanxi Liulin Xinfei Hechang Coal Mine"}, {"t": "pt", "x": 5704.2, "y": -8911.2, "id": "M4817.P1", "cat": "ventilation system", "sub": "shaft", "d": "return shaft"}, {"t": "pt", "x": 5693.6, "y": -8882.1, "id": "M4817.P2", "cat": "ventilation system", "sub": "vent", "d": "ventilation fan"}, {"t": "pt", "x": 7470.3, "y": -7350.2, "id": "M4817.P4", "cat": "other", "sub": "mine entrance or exit", "d": "main slope"}, {"t": "pt", "x": 7495.7, "y": -7370.4, "id": "M4817.P5", "cat": "other", "sub": "mine entrance or exit", "d": "auxiliary slope"}, {"t": "poly", "pts": [[3664.8, -2720.1], [2400.9, -2661.9], [-95.3, -2646.9], [-2592.4, -2214.4], [-3890.5, -2217.6], [-1874.2, -10519.1], [-484.4, -12366.7], [2160.4, -11896.3], [3248.7, -12038.8], [3959.9, -13348.3], [4211.9, -13228.4], [4261.8, -13237.2], [5418.1, -12383.9], [4710.8, -11452.7], [4387.6, -10512.3], [4700.0, -9989.4], [4708.5, -9975.3], [4702.7, -6243.8], [4403.4, -6244.1], [3664.8, -2720.1]], "id": "M0335.B1", "cat": "mine boundary", "sub": "underground", "d": "Shaqu No.1 Coal Mine"}, {"t": "pt", "x": 2663.1, "y": -6494.1, "id": "M0335.P3", "cat": "ventilation system", "sub": "shaft", "d": "Xialonghuayuan intake air shaft"}, {"t": "pt", "x": 2583.6, "y": -6413.6, "id": "M0335.P4", "cat": "ventilation system", "sub": "shaft", "d": "Xialonghuayuan return air shaft"}, {"t": "pt", "x": 2615.6, "y": -6449.2, "id": "M0335.P8", "cat": "degasification system", "sub": "drainage station", "d": "gas drainage station 2"}, {"t": "pt", "x": 4057.3, "y": -4839.7, "id": "M0335.P10", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": 3964.6, "y": -4781.7, "id": "M0335.P11", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage station"}, {"t": "pt", "x": 1990.2, "y": -3527.9, "id": "M0335.P12", "cat": "degasification system", "sub": "drainage station", "d": "possible gas drainage infrastructure"}, {"t": "pt", "x": -43.3, "y": -7842.6, "id": "M0335.P13", "cat": "degasification system", "sub": "drainage station", "d": "possible drainage station"}, {"t": "pt", "x": 1973.0, "y": -5632.7, "id": "M0335.P14", "cat": "ventilation system", "sub": "vent", "d": "possible vent"}, {"t": "poly", "pts": [[-3895.4, -2114.7], [-2637.4, -2111.6], [-140.0, -2603.9], [2356.1, -2599.0], [2353.0, -905.9], [3152.0, -904.5], [3149.6, 489.9], [4348.1, 491.8], [4347.1, 1139.2], [3547.1, 1635.9], [3047.7, 1635.0], [3046.3, 2431.7], [-1599.3, 2422.6], [-2045.4, 927.5], [-3189.9, -768.3], [-3895.4, -2114.7]], "id": "M1199.B1", "cat": "mine boundary", "sub": "underground", "d": "Shuangliu Coal Mine"}, {"t": "pt", "x": 236.8, "y": 88.2, "id": "M1199.P1", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}, {"t": "pt", "x": -18.9, "y": 3.9, "id": "M1199.P2", "cat": "degasification system", "sub": "drainage station", "d": "gas drainage station"}, {"t": "pt", "x": -84.8, "y": 13.9, "id": "M1199.P3", "cat": "degasification system", "sub": "gas to electric station", "d": "gas to electric station"}, {"t": "pt", "x": 237.3, "y": 152.3, "id": "M1199.P4", "cat": "ventilation system", "sub": "shaft", "d": "ventilation shaft"}]}, {"key": "indonesia-tabalong", "id": "tan20260620t040717c65s4001-A", "variant": "gap", "correctSet": [], "minePrefix": null, "mine": "Unmapped site, Tabalong district (South Kalimantan)", "flag": "🇮🇩", "label": "Indonesia — unmapped site (gap)", "loc": "tropics", "mtype": "opencut", "geo": 50, "brief": "A cloud-free Tanager scene over surface coal workings in South Kalimantan — and this asset extract, which covers gassy underground mines, has nothing mapped nearby. The tropical data-gap case.", "detected": "2026-06-20 · 04:07 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 965.2, "unc": 190.9, "wind": 1.38, "windFrom": 136.0, "place": "Tabalong, South Kalimantan, Indonesia", "anchorLat": -2.2205022, "anchorLon": 115.4851117, "img": {"x": -1658.4, "y": 1611.0, "w": 3003.2, "h": 3002.2}, "png": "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", "feats": [], "gapNote": "Zoom the basemap: the plume sits on visible surface workings. This extract covers gassy underground mines and has nothing mapped here — verify the site in Google Earth Pro, then report it so the map improves."}, {"key": "south-africa", "id": "tan20241019t082845c00s4001-N", "variant": "gap", "correctSet": [], "minePrefix": null, "mine": "Tweefontein Coal Mine (open-cut) · eMalahleni coalfield", "flag": "🇿🇦", "label": "South Africa — eMalahleni (resolved gap)", "loc": "aus_sa", "mtype": "opencut", "geo": 50, "brief": "The eMalahleni (Witbank) coalfield on the Mpumalanga Highveld — 682 kg/h and nothing in the loaded asset layer. This plume has a documented ending: run the workflow to see how GEM resolved it. Note the wind, too — at 3.7 m/s, the breeziest scene in the set.", "detected": "2024-10-19 · 08:28 UTC", "instrument": "Tanager-1 (Carbon Mapper)", "emission": 682.4, "unc": 139.6, "wind": 3.74, "windFrom": 318.0, "place": "eMalahleni, Mpumalanga, South Africa", "anchorLat": -26.0313292, "anchorLon": 29.181258, "img": {"x": -545.5, "y": 3465.4, "w": 6918.5, "h": 6907.4}, "png": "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", "feats": [], "gapNote": "Zoom the basemap: the plume sits on visible open-cut workings on the Highveld. And that is exactly the call GEM analysts made in real life — reviewing this very plume against Google Earth imagery for the Global Methane Emitters Tracker, they attributed it to Tweefontein Coal Mine: origin within the open surface mining operations, with no visible point infrastructure in the immediate surroundings.", "gapSource": "Open surface mining operations (GEM visual review)", "gapEvidence": "Plume within open-cut workings; no point infrastructure visible", "gapCaveat": " · facility-level only (diffuse source)", "secondaryNote": "Attribution per GEM Global Methane Emitters Tracker: Tweefontein Coal Mine (gem.wiki observation, 2024-10-19)."}, {"key": "colombia-cesar", "id": "emi20240127t164546p11002-A", "variant": "gap", "correctSet": [], "minePrefix": null, "mine": "Unmapped site, Cesar coal basin (La Jagua de Ibirico)", "flag": "🇨🇴", "label": "Colombia — Cesar basin (gap, EMIT)", "loc": "tropics", "mtype": "opencut", "geo": 60, "brief": "An EMIT detection over the Cesar coal basin near La Jagua de Ibirico — 1.6 t/h, and the loaded asset extract has nothing mapped here.", "gapNote": "Zoom the basemap: open-pit benches and spoil heaps are visible around the plume. Nothing is mapped in the loaded extract — verify the site in Google Earth Pro (historical imagery shows how the workings have changed over time), then report it so the map improves.", "detected": "2024-01-27 · 16:45 UTC", "instrument": "EMIT (NASA, via Carbon Mapper)", "emission": 1635.0, "unc": 765.2, "wind": 1.34, "windFrom": 115.0, "place": "La Jagua de Ibirico, Cesar, Colombia", "anchorLat": 9.5436462, "anchorLon": -73.5025801, "img": {"x": -2130.6, "y": 2683.4, "w": 6118.5, "h": 6115.5}, "png": "iVBORw0KGgoAAAANSUhEUgAAAGcAAABmCAYAAADWHY9cAAAl5UlEQVR42u29ebTlV3Xf+dnnnN98xzdW1asqlUYkJGQcCEZJHMzQDCF4SBDBBmdlrRh33O32guC2HSftXsvdDcaYEMft7k7b3UnAsd3IEOw4cnBADjEIjB1WBAgkNJRU85vv/JvP6T/OLYHd7rbjJqiE3l7rrld13313OPu3z977+/3uc+HIjuzIjuzIjuzIjuzIjuzIjuzIjuzIjuzIjuzI/iwm30gfZq3/3O8+eewlP6aSoVNRz+3ufOaeJ89+6B3P1M9jvlEcc2zrpW+6/rrveLeuyuMq7KDiIdHJ4UnXFJw7f+8z0kH6G8Exx8+85m/edPv3vzs03eMSxKgwQ3SAOJt20hPfJCo04/GXP3EUOV+vSFm/62+fPPaXfwRwYXdrGFjZQBlU2kHCBJRGigkieu3k1sv/Lq7l3Pl733kUOV9j2zr16h+8/bk/8AFxLpxMH//ksfUXf/+ZU6/9qTDonNLImkZnYiJU1EHCFEm66OEGkg0RFMq6NIs3vmm1e8sbN1e++ftPbL38LWE0XPuTomk4vP2Vt9zwxl8MJNqazM/97lHk/BE7efKVP3T9Da//Sa3T/qmTr/nxzdUX/p0g6vfD9NiKALYpEB2AMri6ANsiUQJhjCiFFAtUtSCoF2tZtL7mmhwdrRAfe8l1ztacv/CRPzaa1ra+9dU33/5f/qNgMX9OZOU21yzcrNj+zNbai39MJUOnsw03nj7+75545Ffe+ayMnK1j3/a260686ie1CvqiFMokcRBkQ2OyRMIUFffR/ePoldOobAVRBlwLyqCCCKyFqoS6XDquRpRBVIAOOlm3d8OdYiIzHj38hyJodf2Fr735uW/5R1nn1HPEOZSOOknQv72XHP+2bu+Gb0n7N97YWb31xs7abbcrk4SjvQc+8axzzrB/y6sGndOvwraodBWdrfpf2AZRAZIO0L111GAN6Q6QKEWcQJVDXeDqGnCICDiHClJ0ZxOdrSFBggmyrLty253KxHq0//lPAKz0bnndDade+94k3rwZZ5Goh477aAk6gcnWVTRAJwMIUrSOO2m8fru0Tfifo+C4prc1ES2IAWV89RWmiG28c7RBTAhBBKLAOkRpCELsosXOD1FhiiR9MAEEMaJDVJwhJsRVBTafEOpgPe5snbn6mmG0spmkJ27CNoBDJV1QBu0sKu75vBb3EFHYxQhTN8fSaPXOZ1XOOXniFT+6dewlPyzKIKJxTQGuRUUdnLNL5wnYFoocV5W4poKmhLaBao5tKpQoxESIDsEI6MDfTItrS7af/K1fe+LsB7+SN0QpEe0drkPQIWICVDqEuIeEMaKMfy3c8ibuWeOc06de++MnN7/176u2TtExKu6jkqGPAlEAfnGcwy2muLbGlnNcW4OtceUUW+WIUrimQKIOKu4hYQdRCtoWV0xpJ5coDh/ZLhZXnrz62q7Jpc330VoDDtcUuGKKK6beqc5imwJXznHVnNHooY+dv/jb73hWOOe603/1vzt5/GV/T2ybqKSL7mygsnUkGyBhDFUBQYTKBhDEuMUYuzjEVnMEAVGIjtCdDmIiaGtcU/kFbipEG1AaW+XYakpf999w6+pfvEtU4Ebl9j1tk4/bfBcVZmAtLp/Qzvew+aHfFsMOrsmxxZjD8cP/9uyFe982X1x68FnhHCUm0zpOJDSoZAWVrSJZHwljXJXjFmPfZA5WvbOUQDFD2gaUQkQjQYwMNlH9Ic5amI6wkz3a6S7YxucNUaiwQ5Ssrwc6Xhcdk7rrT++Ov/j+S/t/8K5T8fBH7Xwf0QF727/3r+bTJx88ferVP7a/8wf3njv/r38a20rVTLfzYu9L3/B9zuljL/0fTm79F/+N6RyPddQF0T7hL6stCUJcPsHO95EqQScdaB1Yi4jCuRbaFsIASbpIfwW7uQpGIeMuIoKqclzttzkJYnRbEiJgIlTUxeaH66LD793e+/33X9j55LtOh70fPZg99uHHzt7z9rYt5wfjh36zbmY7eb79yLOmCT1z4pXv2Dr2krfreBjqIAVlwFlclYNtcGGCpD0kypAg9veVuf83Alr7is5EqO4a0h0iSeLzkxP/uzhD9zchCJHein/hIETFfaS7gnSG2MNLJPVi3Uweii/sfvpdB5Mvf6huFrtFuX8WoK6n288qhOC6Yy9914m1b3mb0mEgKvBJuV5A2yAmwjmDqwpcmYNS6P5xiBNY2/ALPR4jdYkOUyTrIlnPO6VpkWkORvuIEsEFEXQHsLoCRQGH2hdbyiBhgsRdVLKCBB1XN/OdupnvPKuBT7FNhGsDCRJ0uoKEGbZeYNsJ1AuwDda2uKb0vY0Okf6Adi0DYzBNjaoHEIbQ74IxMM9hsYCmgSz19ynlo035SHPzKXa8g8vHKBPgTOh/r0PEJPYI+AT6ycnX9DqnvkV3T2BWTqP6m377si3tfI92voOrF7hiQju+SDu9gjiFTleRJPVFgAkhiiEKcIHx5XJVQVmA0hAEUFXY8R52duAdMz/Ezvdx9dz3QSqCuoCmIo7XbxBBxuNHPvknvf+143e99tY7f+gXNwZ3/q1Ags3J/MlPfuPkHNeKaytcvcBWOTrpI3EH1dtEVXMfXSbB2QZbTbHFCLBIbwUVxhBHEBjIS6gryFJcaJA4hsUCd7CHzCIPiCoNKEBQYQcyi8sNiPbNbOtRgTDsrm8de9kP27p0Fy5/7N1/9C2vDu/4ztNnvv2/VZ1NF0aDjdj0b3bhJpGEz7H1zF06+OxPP+Mj57rVF/3ssZUX/Nc6GijRIWKtzzWikChFhRkq6qGyNd93NAWumiM6RKdr6KiLWAezOYwOoMgRpRHRfksrFrjJLnay6wFQHaCizGNwxiAeIvL5RmlfaDQlNBXK2SwNB8/HNUzn5++/+p5XOjf+9TMbf/k9nc6pO+Nk83SAWQWHBAka1YmceR5tqWflziefsc451bv95zcHz/uvotXnaDO80UMi1cznFhOh0gEq7SJxB8l6qLjrQZK2QkyKztZQJoa6hbrCNbV3SL6Aydj/bFsoF7h8gnOtx+aCCNf6ppS6BLnauGq/vZkICSJEBShRWRoMno+tmS4u3r82vOPu67de9TNRvHZGxwNU0PGkXtRFpQMPrtZFpyz3zx/Ozv7GM3dbs43CWUWQonubftuaHyA6QAUxojWkGRKGvuJqWlS9QM0PwNklBDNfVnUhknZxbQOLCS6fgQl989pZQWzjfwceMZiPsPlo6RgNziJB4i+IKPXFgY5AhKjO18OgdxIgNN3NODl2nURdzPAMqruGqytoa38DRvnF3/xabWtPm3NEBQIOV0yw1RzdWfdogAlAmyXSbEEr38cUxRJK8dWtJAOkXnI1QYQS8YttIiQzYAIk7fjHlnPcbOlU8Y2tqxbYJvfbmon99bLA907OeqhHDHuzR//Fxb1P//T66gu+++TWK36EqxWjDhEdQVPTzPaw+QH7e5/9jcef/PUfzqvDR54RzhFRBhCcc4Bz4E737/gnm4PnfZ/JTiBB6he4rVFxB4IQ6go7H8NshBx6ysDO9qkuf5Fmch4Je+imxFWeQKOtcaK8c/yLQlNBmXuwUsTnlGWESVvBfB+X73tiLh0iYQpNia3muLYCB9s7n3rf44/96t8bDm9/6fVn/tq7wqC75ZpyCbT66LSLA5rRE7SzKyxGj17Oi52vGXpg/vM5RYeC6Bs2X/q/D6ONN9tqgm2XsH/YxWTHCddvR3c2cU2Bne6As6i4i2sr7GKMnR949tLESyR4AipAR11UEHsnKOOv9ijxkVYucOV8CdRpJE6R/ppHHRCfm5Y0ggqyJVcUen7GtthqxuWL9/2fFy/d9966me2tDG9/5ZlTr3tnoOIToj3Ms7zocOUcuzhYVpCOtZU7v6Oieezi9u+++5p1joiKb9x82T9d693yRlvPaKsxiEaZBGdbRPxCSZCgki620th87Lc45zwVUOc4W0Hb4Nra/51JCAZ9zNoN6LUzPrmXOWjttzClcHNfddG2vsdJYqTbAdviDveWzxOhBydQycBvdeApgDrnyuWP/8LZJ/7lP6jr6Y5fILOh6/KEsw7VO4HuHfNSTOt8lNkGFXaRzjHCqHfsVOf438W27uLu/T9zzTlHiUmu69/5z3uEdzfzi6igS9A9jU43n+L43ZJmdm2Fsy0qGSz3ffcUX6OyVVS64he4zrHzA2wVoJIBeu065NgJ34Au8q8gAUmEZCmYADfew83HvqDIutDU2Hzki4eVLdRg1V8E8wl2dAVbTrHllKo43LvqGN+GlWLLsXdAmCCdIa4ucYsRrvY5S2cbqGwNMSER9lgcDW+8JvucGzdf+kur2XVvUCYhHNxMdPLFJLe+kvC2byU4dhumt4XJNlFB5sUW3VX0YAPVW0X11lD9NdRwHbV6zP9Mu4gYXNv6bS9MUZ0hEqce9BSBIMBFIQQGaVsP3VS+23dNA3WNW0xw+QjaBhUmSNKBKELaFjcfe7SgmpEEg9udberp/PynAYpy/8s4Z7rpybvEJIgT7GSb5vActhgDCp0MPVPqHC4/RFf5SdfkMit377+mnDPs3vBX0mjtDpNu6GjrBYS3/kUWf/46Du80SL9P2KSIU15PFvdQq8eR4Yrv7LsZdFNcL6VZT2hXUyROkKpF8oXnYLIVVNoH63xj2TTQWqS1yHyB29/FTfZ96aE9kCpN7XshZz3tHCZIEHrnti00tb/ZFgVJJ978887Zejo//2nrmsW83PmsgOmY3l3t9ArN+EnaxT7YChUkvudK+v5CaRuUtZ1EZ3diG5kV2/dfM845nJ399Sjo3dBJt2436brW3XXa9Q75ao04TTgGdTDCVQWqtwLrG9BNfS8jgrQWrKNNhKrnKy81XuBGyx5o5RikGW4+xh1u+5+zQ+xoD7t3Abt/DrcYIUp5Ui1KfDnunFfsJF2kv4r0+v7+tvH5MMp8kyoa5VyShasvdK6pp4sLn7auWcyK7c/S1ibT3btwFjExKshQyRDd3Vj+rcf5lI5RqE6Rbz96OHv83qfVOVoFPa2CrlJholQQj/OL/yaJhrfFhLe5+YRoHtGdrpHugFy+gj28DE3lt5aVAc0wAgFVtFDWfmvSBt1qzLhGDseQz5cEXIQrC+x4B4q5L6OLKXa6jZ3t+jJYxDeFDkQHnqauC0/aRYl3TCfzLGrT+kUNE1Ta89WYGKSp00x3XmhtVc/yy59e693yPceHd77VmKxjOscxg+vQ6bqPmmzoS3URX0WaEJqKwMop1xTMiiufeloKAqOjwQ2rd/3yoHP9a0y64SGNqz2HCnxPMNpGB4nvvKeHuKb2FLM2OIE6sUgohI1BaUWbaaqeYAqHzEuvReuteVSgKnHVwkfBxiYSJdjJPm7vCV92hxmIwRZjbDVD5SNfLouCpP+VJtc6sMueqG1xbe2Lhc4Qo7RfbGdXt+oX/H3XFk6QRNtmExFUZwOzegZxgrON55ucRYII4g7iWlSYEsWrx+JwcP3TUq2ZIBvecvLbf6Vr+q8SFBJ0vJxIFCrsekVmbxO1dSOsrSEWCAN0vNxusg42DCiykrJTY9YCxAnTlX2KbM7K5TVWZxGm6SHOQd3gZhPP66QZdnMVl8bIuI9JMtz00IsymtKLMBYHWNt6BDruLWW7GtTVhtXT3K5c4OYjnNJIlEEQoodbuDonKg5Xg8Pu2uXD//jeQKcbW/HqW7GNb5Rt4zE623hQtbOKRKl/TtuyN3n4A5cO/sPPPC3Oue22v/O+frjxqna+g0pWMP1TT5XEgt9/Jenhhn2a9RhdOnThr2y30qMdJuTDlvGxXWbrOzgcqg1w8QyrGupxgo0TyBKcVkhVI8bvxC6Jsd2INlWopIPOYtR4HRY51DUq7dMeXsIWEw/pBIlnTuVqEdBAnuNGe7SjK9j5vqcioq5HDHSIsy1e1KhdY8v9S+PP/Y86WeFU//q3tpPLvi1or0p8tW+C62q5jeZUxd6Vsp488bTknPXhN70pcvoW0QHRxnMxx29DD7fQnTVEh9hiCm2F0gmmCVDz2pNgUUR1PGJ0umR0/IDF+hXoHoCyOOs5l3C6wuoT66SXAQsu1rjIeMYzCiE02ERR9Cx1atFOo1rlt61uhnR6iI5QTvzimcjLokR5CVVVY/cv0Vx+iObgMex8G1tMcOXUN6TlFJsf4OoFnd71dzhR5Xjy6O/M88v/Qakg7HWvf/GV7U/8H+Pp4/++N7j1xbLE9RCFK70mbnz4xU+NZmc/8rREjs33xbYK3TmB6m6ihus+35QFrlp4Ad5sFy4KajZDdYcQJ7gkpOxaZsMxeXeMVRaXdzB5F13FSKsZ7KySbQdI1eAij4+1icJ2FdKCqh1N5CjTCpQjmoRI47t9mwaQRai28TLdYoFrG5y1fs5SBJoaV1ceOion2HLiO//CoKopOt1AmQTpbWGUXjmTbfwESnPx4kd/9tyFj/xPl3c+9QtNM9t3YF1TsnX8ZW9VtkHCBa4u2D383L+4tP/7//BpQwhcUwqhu/pvL4ttW1yx8Ek/6njZUdpHdQeQphBFuCSkjiuauMAGNaqOUXVIUKSIFYIqIh1F6Nz5/ABIbSEU6p4FB8FC00QtZZZjtSNODKFyqLKF1oJRyytoKd3VBoII6fYhScE5tFZeIdpWONdiyymiLCrsYAYnkWSwJPhyJNcrgU5WAepmtlc3s72r63Du/G+9A+c4efKVb8W2bG/f/76zT374x6t6evFpcU5gsg0dpKmKh54oyyfYwx2vHL5aUiZdJM6gP4As8RVS0y6vcIsNC2w0R5cppowJihhxQlhE6FpDLLgApG6gbJBIcDicBhs66qShCRrECdI6ZJ7jDseoeQxRjMvnnn42ocfe0szTD875n2kHtXaaQDQqSGkmFxBlCNZuRh+7CUSwox1cMeHCxX/7cxcv3fezf9xa1M1s99zFf/OOK7uf+qeCkrqZ7pbl6NLThq3dcvq73r+y9s0vkSD1vIaIx5qWbKMkHUgy6GS4TuqrrbKAsgKjCMoAXcRIMkPVAfE8Iygj6rCm1S1V2qLrEJM7VCMQG+quAEKQC+K8JC2ep6TjiGS7hdEIe7jtJxLSjq+cVjZwnZS2G4FWqHGOTBb+QgkMknVQ7QaunKObwhcEwy0k7eAKP0piiwl1frBfN/P9/7f1qOvZbl3Pdq8JaZTpnRTdPe6h96jnO28T+h5CBz73FAtoaqSq/ZWKgzjCpSHKQbjIaMIGU8bo2uBwWNPQRC1Fo4jmGjWtkKKh3oh94q8U4dQ7JpUI1UQEhzVqlOOUQaU9z07WFUQpLo1phzH5msNqS0pAkBtfmNjW425l7nOkDlHddSTt+62x8Eg1TYmzzdddLvVndk5Ns+2czbFtglKeU9GBzxHOYudj7GwfV81R6Qrq+PW4kxs0/ZAqsywGOXVU4YDWNFRJSVCFqFajWo1YhTRAWUNeYA41mU0QB6pscdahc0Hq1itvRCGDISQpkue+dykWyIFgHMQ6pU00qvU4mhsdeEJOa480WIsKUpSJYClidPkUV+Wcv/jR91y68vGfO7H5rW89vvqCH7TV3OEahwrclcMHfv7y3u/942tKt7Z75f5/2VXdl4ZO34CzTxFWtA2uXGBne7TjizSTC76cXtuivK7P+GTJ4fF9xscuU/YPsFGONTWmjkjGXZJFjKkDwjLAlBpTKw9qVjWqdh6SwfkcUzZQLMFPtaSzjYEg8OVyWUBVIkqjXYCZ1Ki9EXb3EnZ0Gdrad/XK6xZU3MMhvpQu5rh8RDM+x/7OZ/51EvTvPLX6op+Iwv4Jo6MVI3rVqHC1k554kXO2mOWXfu+aUny2+Z600T4qyHDVwosilMLmE2w+whYjr6gxCcwm6IWH/a2pQRxiA5xqQLc43aIbRbAIsMGyJA7AJgZdhj5XKXkKxATnkeT5DFeWiDEQRl5AKALaeGluHOEGPS80PBjhDpbCwmrhEQMdIkHgJ+TaGvKJ/yzOYosJ5y997KdcOUpPDO78kSBe7ZvhGSTIcLWfz9HVfPWUjn8CcJf3/+DnrhnnVM3isrVN7myTeHSXJb8+ppxd2qMYdZSoWHSIm00ILk0ZxKsE1SbzXo/5yj5V9wCnWsChGyGaC22gqbKGNrTYUKGMQhoN6iuoNW4JvRQLT6yBF7t3B1+hAuIYu9LDdiPUokbqGtc0qLgL2YovGtLuErMb4fIZtpj5515S4MfXXvQDbXJatEl6pneCYOt2ZLjpHzMd0ew+juyb1SDsrV5TkfPYzu+8WYXdX9robv01Z5vELjn14uDh3Ucf/8APbA6e94OD4XO/TYLEJ9a9HcIsA5XRGst8vYJ4gapjwjwhGmuCUYuKFW2osBqaBBhG6IXx2JwDlFvyNAaMwdnGS2mDCCkLL/xoakStAj2/0EuHShhDNPBS3iz1uunRyKtx8rGfjvMUKKIMUe90vw1SXFshQeLHDgcDrzINQtT8AJkkINpdMznnqh1MHv5Qp3vdbXG8erOb7QaLnc9tf+mx9//1rc2/9Pbh6vNfrpO1p6bEEL/VSJjQxkKVNrQozLxHMu0TlhEu1NQdRxNbrLY0kaXqODAahcIFGhdpCBRifXMqTevphCDC1RV2fAU72YGqRLUaXYFM5rjDXchnHjhNUlzqCwxGh9jDK7hi/BWqXMS3BDr0GoamBKU9hxMkvlwsctzCb+Gp6T2vbcvFbHHhM9eU+uZLD//im59TTn4pM927Hrl47/dO88v3m2xTgv6p5Z6e+LJVgKZBlS3pYYA1G8TTHta01FHF7pldnLKIE4I8Jl7EiFU45QiMr96kdTgtnh2dLHCHB9jFdMmnKGgKTxdjaQ7PIeOLXqMQdTxIaa0XhGQdpE58LisLz46a0Dt5iUo4a7H5CNeWXCXYQOEmI5iOfSQuB6+CaLgaBJ2Va2Zb+2p7+IkPvPkP56P5TtssCtXW8dUxdRVniDY4JX7mqfHNaNsqmqCi6B/QZGOkTOhf2SKaBZjSYEOHsoITh2qdj5bRFHvhUZorX8bVuS/X27WnpFLKWZr8kGaxi1700MPrUEkfiWPUcAO3vuqn4Ao/96MGm0iSgW2x4z3c9ABXF9jFsniIuujOOhKlvhqdHy5hoQBRZimzCtw16Zz/RzQ9+PNv0jf/7Y8O+je/3DiLjjoQJhAEWCM4B+Fco2uFNRAWAapVzGtDUMb0L3fpnLOouqTph9QZtKnCBWBmfrLNTvdoZ1ew1QzdLEXsS7mTqxbQVuh46NUxJvKTcqJwYUDbCUErtPaogyivMHWLGe3+OZrR+WVhUXmWNvIot8unXkg4voBrcu8UHXLhwm//w0tXPv4/PyOcA1BMHt+udadQQSfWbe0T9cE+uijQcew5mU6IjRSRCkkP12iiFYK5EF4Yw/4IwhDtVnA6pkmcFwbaFrHWT6Klqzjn/K2tkaUODdsgJkFl6+jums8bs11cOUP2UowJPUKeewrb5VNoG9rJZeq9L2PLMSpe8VMOZojurEMQYWd71PuPcu78ve8wKhwe3/xLP3Bp//ffff7yx97RNPnoGeOcR7d/500gv7weZt8lQRrL4nCp+MxQgxOo7go6TdFh5JtHrTxsMpngDne8rGm47odyW4dqFbpwyKzw/x8cJ0j6mMXEHw7hrO9dTIxSGub70BTYxegp7bWt5rjtx9D5bKkurX2U2RZX5bTzfWy98FGD84qfuI9KeiAat5TsNvV0dHH84Lsv7n/mp5q2HLdtMb7mqrU/sZqbn/1gTHC7aqsexThuJxeMbwBjpLW42RjmM6Tx3b6bjmE+8VuQ1qgwQpRGNYIuLHpSwGjkUYP+ANnYRK0d83KptgUnS8WN9uXx4nA5RRAvldqtZ++a5fkE1cKLTUzob7YB53jy0m//WJHvnM3izReoqOtPDrENrphw7sJv/eTl3U//bGurSduWY+ea8prC1v7TIui+72H7Pm47+Z0f62enXuZLIfcUn2+rHKlynrr/qzTQrmlg57K/PwhxSnm9WhiDVtgsAKMRLchiipuOltLawm99QeJZUFH8oWytFKI0rrVLibBenpGTooIMC7PHL/7W22y94ASvfIsYP1nwxBMf/u8vXL7vPa2t59cs8PlnsaZdbKOCQoIkFh1AFKPSPq7KseMdL22q5mASzHDLHwwh4sUX5dzTESbyOaJc+AIgDGiHKaobozY2fU6a7PuepLuOVBm2ymkXh7hyysOP/PO37Oz+3vt8IyPq5hve+L9sbtz1t2grP/YuGom7iAmdtfX8iZ2Pv02UluPwfee2P/4PLl766Hvbtlx8Pdbr6zrZdjB77INJNLwjDvo3KeeMWHxf0Ta4YobNxzTTS7h6gUpXkN6ql92GMZJ0UVnPB1c+xeVjKHOkcWirECtLUNQPREmUorIBYiKvwpntgW3YO3jgQ7PZuc86Z1vn2ubg8Av3Bk19KlHp82kbcJZHH3nf2y5f/Ng/8Y+x9Xh+7r5L27/73vHkkX9v7dUQ/wZzDsDB9JEPpuHwjjgc3iRODFWOLWfYygsEbTn2KHYyXB740EX6/SVkEsBsQrN3lmZ0gXa2jR1dwu1vI/PcU9lN68WDSQq9HhInUPjcI0qztv7Cby/y3Sfm8wsPLPdRezh7/N4oXjuVpSee/9ijv/xDly7d97+6p3AccM7W1tYL52zz9Vyrp+1c6W963tvvGwxvf6lXYfaWM5WWZnQBW80x/ZOYrVuR9U1cN/VvdrrAXb5Ade4/Uu8+SFscLsXtXYKVmwk2bkVlQ4+x9frQWYKaO5dpth/1kwFtja0X1lbT1jW5e/Tcr79l5/CB94noUEQb59rKPTWj+PTa0zawO+zd8upYZzfRVkZ1N9AbZ1D9DZRJvdY4GyKDVSTLEOv8qEdReuCzqbDzPWx5iG18XtbZOnqw5SfXTOC5HeugLBHETyfocFluh6LDjka0Xulc/7qyPHhynl/+rI8Wd00cEPG0Omfv4IEPdlXnFaEEZ3Q0QA+Oe/heFOKch0UQpCw9jjWfQ+PH4HEWm4+x+T6uKdFRH9PZQveOoborXshhAt8z2RbCCOn0vDy4mD81sb088ksN4mOvK8vDJxfl7gNcQ/a0HhJR1dPttpoWzeRirLaHqMVSD137htJOd7zQr619ZRYkfobUtVjbzq0KGjFZJtHAqHTF0+R15ScWwgjCAHSMy2JfOjuL7AXQlEgcoZIN3/+IMmLia+6rA55W5zy6/bE33qzMr64o8x2unscqHnoMK0gBRzm7fNBMz9e2GIlzVoyO+yZeCV2QTB86+8t3H46//JGbj7/qV9Y7x1/vmsLY0SXs6BKS9FH9DSTrLjmbrxrkDSI/nBskHoluSlTYQb7GoOUz3jkAj1z+yBtvaov/q5ue+hZV7IqK+iImEZyVhx57/3dPpmefOmz7TO+OXx1k17388cM/+O5Jsf1RgMeufOz7tAr6q659jZjE79XJKrqc+aMjowTJ+r6BLQtEDBL3EcTT0dXcIwXOHjnnj42gnY//jT/N456YfOGNTL7wlYSpws6Na3/hg13dfWVbjtAIYmLacoI7eMKLTpTxdEJn1U9A4HzkOOs1A8u5mqUw4ZqyZ/QXTdx68ts/3E+Ov1qZjHDlFoKVG/x8ECyHgpcTa8uTCYElllYuD4y4KtltWene/J15sf3YIr/y+SPnfA1svX/bm5N4/SaTrhGs34oenEKiDKX9CYRm7XrMiVtQK8eRtAc47OwAO9322JvSvioMElQQy/r6C78zz688Op9f+PzRtvb/02w1FVKHzjbQvQ2kM0BsC9nAA6fdPlyd/bQWCQJU4acAaGt/7o2JPBJNBwlShYmumartGe0c1xZylW/x1Vfk5zGvHrMSRz6VlJWnE6xDuiuYpRBERDw/s/BFwRcfeM/3bF/+3V89cs6f5c3qaE3wbX5jywOnozFBVrm2Dt38EBeE/lAibZbabPykW1Uu9dNeMkUQofqrflzl4CLtbMdzP/XiqvjqKOf8aS3Q8aZR4crNGy/90Jm1v/DeY71bfjivDj9/afy5d2ad626PTf9m6ly7cgFV5Uceg9Czq1XpT21fTHDTPdrxJVwx87BiXeHmh9j5LrYcs77y/Nfn5d5Di/zyg0fO+dM4xqTHbjn2in91qn/Hz0Rh75ToCBHNSuf6u/N69LkLO594Z9Y5eUcY9NZpqtCVM03b+sUvS9zkADcfQe2R6Wa2DU2BLD+6KIXSy3FBW7G2+udenxc7Dy0WT7+DrultLQw6J56z9brf6MSbL0AUEmR+MtpZXFNwW+9v3vPwk79290Nf/mdvcq6pbr3pe+9ZHTz3O2jLwFPh4fIgomB5vudSY73UWosOIEz9t3okfdrRedp85Jy9NhrSazpynnv993ykP7ztRTrdJBicIVi7mWDzVszwNMpkiBg2Nl78htHk4X9XFHtn9w4+d08WrtwZBr3Ntl4UbTUrBGfEtto1JU1+kDf5XumquRbbKlmi1FQLP3rYVu2XHvrf3rC3/9lfOyoI/j+jpntKh91Ewq6nA7I1VG8d6a/6ZB/EsGv9oXRflcQfeuKeu3ninqee5447337PYPjcV9CU8uAXf/4Nh4cP/vYtW3/1njX3574LES0m8UO7bd186eFfuHvv4IEPH1Vrf4I958Rrfy1x6vmuzj28H3e8D8ocosR/mUSYItWC5SmIf6x94XPvufuP3vfli795t+kcv2cl2/grlGNxTSFfeuSf/Y2D0Rd/41pag2vWOXl+5Xwk+k6JBrHna53/FpC68mfjLE+A8iOO/+nl7xcf/oW7r/Vi6JrNOQfzJz6Qmt43Rya9QTllWJ4pgDZeczYf4fJDqsXOzvb2/e8vq8OLfIPZNV0QHCzOfyBR8Te7chxInWeCGEH8l+VVC8rF9pXPf/69r5tOz36Gb0B7xnxx+M0b3/bBTu/GO3WyISrqiApSefAL//j10+nZz3JkR3ZkR3ZkR3ZkR3ZkR3ZkR3ZkR3ZkR3ZkR3ZkR/ZV9n8DDIWu6Lr5s7EAAAAASUVORK5CYII=", "feats": []}];




/* World totals: reported = sum of all national UNFCCC-based priors in
   Supplementary Data S1 (computed from the file); satellite = the paper's
   stated global coal posterior, 23 (21–24) Tg/yr. */
const WORLD_CMP = { c: "World", iso: "WLD", rep: 30.3, sat: 23, lo: 21, hi: 24, year: null,
  note: "Bars show coal mine methane as reported to the UNFCCC and as estimated from satellites — East et al. (2025), with Shen et al. (2023) and Worden et al. (2022) shown where available. Whiskers span published ranges. Pick a country in the left panel." };

/* ————— filters (Step 1 questions) ————— */
const FILTERS = [
  {
    id: "objective", label: "Objective",
    opts: [
      { v: "screen", t: "Screen a region for hotspots" },
      { v: "monitor", t: "Monitor & quantify known assets" },
      { v: "inventory", t: "Compare reported vs satellite" },
    ],
  },
  {
    id: "mineType", label: "Coal asset type",
    opts: [
      { v: "underground", t: "Underground" },
      { v: "opencut", t: "Open-cut / surface" },
    ],
  },
  {
    id: "location", label: "Location",
    opts: [
      { v: "china_india", t: "China / India" },
      { v: "aus_sa", t: "Australia / South Africa" },
      { v: "highlat", t: "Canada / North Europe" },
      { v: "tropics", t: "Indonesia / Colombia / tropics" },
      { v: "other", t: "USA / other temperate" },
    ],
  },
];


function Check({ id, label, ck, toggle }) {
  const on = ck.has(id);
  return (
    <div className={"check" + (on ? " on" : "")} onClick={() => toggle(id)}
      role="checkbox" aria-checked={on} tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(id); } }}>
      <div className="box">{on ? "✓" : ""}</div>
      <span className="t">{label}</span>
    </div>
  );
}

function Acc({ n, title, openId, setOpenId, id, children }) {
  const open = openId === id;
  return (
    <div className={"acc" + (open ? " open" : "")}>
      <button className="acc-sum" onClick={() => setOpenId(open ? null : id)} aria-expanded={open}>
        <span className="stepn">STEP {n}</span>{title}<span className="chev">›</span>
      </button>
      {open && <div className="acc-body">{children}</div>}
    </div>
  );
}


function CoalCompare({ d }) {
  const sh = d.shen;
  const wo = d.worden && (d.worden.sat > 0.005 || d.worden.rep > 0.005) ? d.worden : null;
  const max = Math.max(d.rep || 0, d.hi, d.sat, sh ? sh.hi : 0, sh ? sh.rep : 0,
    wo ? wo.sat + wo.satU : 0, wo ? wo.rep + wo.repU : 0) * 1.15 || 1;
  const fmt = (v) => v < 0.95 ? v.toFixed(2).replace(/0$/, "") : v.toFixed(1);
  const ratio = d.rep > 0.05 ? d.sat / d.rep : null;

  /* one merged chart: rows grouped on a shared year axis; sources footnoted */
  const studies = [];
  if (wo) studies.push({ year: 2019, mark: "¹", repLabel: "Reported", rep: wo.rep != null ? wo.rep : null, repLo: wo.rep != null ? wo.rep - wo.repU : undefined, repHi: wo.rep != null ? wo.rep + wo.repU : undefined, sat: wo.sat, lo: wo.sat - wo.satU, hi: wo.sat + wo.satU, dim: true });
  if (sh) studies.push({ year: 2019, mark: "²", repLabel: "Reported", rep: sh.rep != null ? sh.rep : null, sat: sh.sat, lo: sh.lo, hi: sh.hi, dim: true });
  if (d.sat != null) studies.push({ year: 2023, mark: wo || sh ? "³" : "", repLabel: "Reported", rep: d.rep != null ? d.rep : null, sat: d.sat, lo: d.lo, hi: d.hi, dim: false });
  studies.forEach((st) => { st.hasRep = st.rep != null; });

  const yearAxis = studies.length > 1;
  const AX = yearAxis ? 54 : 0, LX = AX + 128, W = 560, BW = W - LX - 76, BH = 18, RG = 5, PG = 16;
  const x = (v) => LX + (v / max) * BW;
  const pairH = BH * 2 + RG;
  const rowH = (st) => (st.hasRep ? pairH : BH);
  let y = 8;
  const rows = studies.map((st) => { const r = { ...st, y }; y += rowH(st) + PG; return r; });
  const H = y + 14;
  const years = [...new Set(rows.map((r) => r.year))].map((yr) => {
    const grp = rows.filter((r) => r.year === yr);
    return { yr, top: grp[0].y, bot: grp[grp.length - 1].y + rowH(grp[grp.length - 1]) };
  });

  const Bar = ({ y, label, v, lo, hi, kind, dim, mark }) => (
    <g opacity={dim ? 0.62 : 1}>
      <text x={yearAxis ? AX + 8 : 2} y={y + BH - 4} fill="#B0B7C6" fontSize="11" fontFamily="Inter, sans-serif">{label}{mark && <tspan fill="#B0B7C6" baselineShift="super" fontSize="10" fontWeight="600">{mark}</tspan>}</text>
      <rect x={LX} y={y} width={Math.max(2, x(v) - LX)} height={BH} rx="4"
        fill={kind === "rep" ? "#37A6E6" : "#FFC400"} opacity={kind === "rep" ? 0.85 : 1} />
      {lo !== undefined && (<>
        <line x1={x(Math.max(0, lo))} y1={y + BH / 2} x2={x(hi)} y2={y + BH / 2} stroke="#FFFFFF" strokeWidth="1.4" />
        <line x1={x(Math.max(0, lo))} y1={y + 4} x2={x(Math.max(0, lo))} y2={y + BH - 4} stroke="#FFFFFF" strokeWidth="1.4" />
        <line x1={x(hi)} y1={y + 4} x2={x(hi)} y2={y + BH - 4} stroke="#FFFFFF" strokeWidth="1.4" />
      </>)}
      <text x={x(hi !== undefined ? hi : v) + 7} y={y + BH - 4} fill="#FFFFFF" fontSize="11.5"
        fontWeight="600" fontFamily="Poppins, sans-serif">{fmt(v)}</text>
    </g>
  );

  return (
    <div className="cmp">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8 }}>
        <h3>{d.c} — coal mine methane</h3>
        <span className="cy">Mt CH₄ / YR</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", marginTop: 10 }} role="img"
        aria-label={`Reported vs satellite coal methane for ${d.c}, by study year`}>
        <defs>
          <linearGradient id="cmpg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#E04B00" /><stop offset="1" stopColor="#FFC400" />
          </linearGradient>
        </defs>
        {/* merged year axis — only when several studies are compared */}
        {yearAxis && (<>
          <line x1={AX} y1={rows[0].y - 4} x2={AX} y2={H - 10} stroke="#626E88" strokeWidth="1.4" />
          <text x={12} y={(rows[0].y + H - 10) / 2} fill="#B0B7C6" fontSize="9"
            fontFamily="Poppins, sans-serif" letterSpacing="1.5"
            transform={`rotate(-90 12 ${(rows[0].y + H - 10) / 2})`} textAnchor="middle">STUDY YEAR</text>
          {years.map((g) => (
            <g key={g.yr}>
              <line x1={AX - 5} y1={(g.top + g.bot) / 2} x2={AX} y2={(g.top + g.bot) / 2} stroke="#626E88" strokeWidth="1.4" />
              <text x={AX - 9} y={(g.top + g.bot) / 2 + 4} fill="#B0B7C6" fontSize="12.5" fontWeight="600"
                fontFamily="Poppins, sans-serif" textAnchor="end">{g.yr}</text>
            </g>
          ))}
        </>)}
        {rows.map((r, i) => (
          <g key={i}>
            {r.hasRep && <Bar y={r.y} label={r.repLabel} v={r.rep} lo={r.repLo} hi={r.repHi} kind="rep" dim={r.dim} />}
            <Bar y={r.y + (r.hasRep ? BH + RG : 0)} label="Satellite" mark={r.mark} v={r.sat} lo={r.lo} hi={r.hi} kind="sat" dim={r.dim} />
            {yearAxis && i > 0 && rows[i - 1].year !== r.year && (
              <line x1={AX} y1={r.y - PG / 2} x2={W - 10} y2={r.y - PG / 2} stroke="rgba(255,255,255,0.12)" strokeWidth="1" strokeDasharray="3 4" />
            )}
          </g>
        ))}
      </svg>
      {(wo || sh) && (
        <div className="cmp-key">
          {wo && <span><b className="fn">1</b> Worden et al. 2022</span>}
          {sh && <span><b className="fn">2</b> Shen et al. 2023</span>}
          {d.sat != null && <span>{(wo || sh) && <b className="fn">3</b>} East et al. 2025</span>}
        </div>
      )}
      <div className="exp">
        <div className="exp-k">Notes & sources</div>
        {d.note && <p>{d.note}</p>}
        {d.rep != null && d.year && d.year < 2020 && (
          <p style={{ marginTop: 6 }}>In the 2023 comparison (East et al. 2025), the reported figure is based on the country's UNFCCC submission for <b>{d.year}</b>, the most recent available to that study; the satellite estimate is for 2023.</p>
        )}
      </div>
      <div className="src">
        Whiskers show each study's uncertainty range. <a className="lnk" href="methodology.html" target="_blank" rel="noopener noreferrer">How this chart was prepared</a>. Sources: <b>2023</b> — East et al. (2025), Nature Communications,{" "}
        <a className="lnk" href="https://doi.org/10.1038/s41467-025-67122-8" target="_blank" rel="noopener noreferrer">doi:10.1038/s41467-025-67122-8</a> (reported = UNFCCC-based prior; whiskers = inversion-ensemble range — the central estimate is itself an ensemble member, so it can sit at the range’s edge);{" "}
        <b>2019</b> — Worden et al. (2022), Atmos. Chem. Phys.,{" "}
        <a className="lnk" href="https://acp.copernicus.org/articles/22/6811/2022/" target="_blank" rel="noopener noreferrer">acp-22-6811-2022</a> (satellite estimate for calendar 2019; reported = GFEI v1, built from UNFCCC submissions available up to 2016; whiskers = ±1σ);{" "}
        <b>2019</b> — Shen et al. (2023), Nature Communications,{" "}
        <a className="lnk" href="https://doi.org/10.1038/s41467-023-40671-6" target="_blank" rel="noopener noreferrer">doi:10.1038/s41467-023-40671-6</a> (satellite estimate from a May 2018–Feb 2020 observation window; reported = GFEI v2, built from UNFCCC reports for 2019 or most recent; whiskers = 2.5–97.5th percentiles).
        The studies use different priors and methods.
      </div>
    </div>
  );
}


function RelatedStudies() {
  const [open, setOpen] = useState(false);
  return (
    <section className="relsec">
      <button type="button" className="relsec-head relsec-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <h3 className="disp">Related studies — reported vs satellite</h3>
        <span className="rcount">{RELATED_GLOBAL.length + RELATED_NATIONAL.length} SOURCES</span>
        <span className={"rel-chev" + (open ? " up" : "")} aria-hidden="true">▾</span>
      </button>
      {open && <div className="rel-body">
      <div className="rel-k">Global comparisons</div>
      {RELATED_GLOBAL.map((r) => (
        <div className="rel-i" key={r.u}>
          <a className="lnk" href={r.u} target="_blank" rel="noopener noreferrer">{r.t}</a>
          <span> — {r.w}</span>
        </div>
      ))}
      <div className="rel-k" style={{ marginTop: 12 }}>National findings</div>
      {RELATED_NATIONAL.map((r) => (
        <div className="rel-i" key={r.u}>
          <span className="rel-g">{r.g}</span>{" "}
          <a className="lnk" href={r.u} target="_blank" rel="noopener noreferrer">{r.t}</a>
          <span> — {r.w}</span>
        </div>
      ))}
      </div>}
    </section>
  );
}


/* ————— Try-Me: learn attribution by doing it on a real plume ————— */


const BUILD = "2026-12-10-tiles3";
if (typeof console !== "undefined") console.log("CMM Satellite Playbook · build", BUILD);
/* Satellite imagery: Esri World Imagery (© Esri — Maxar, Earthstar Geographics).
   TILE_KEY: optional ArcGIS Location Platform API key — paste it here and rebuild
   (or leave "" while the account is being set up; the service requires attribution either way). */
const TILE_KEY = "AAPTa4XljvThVFoXwm8YawSoECw..hLbynxH7fkM57KDnIKU1NFiFDDY3R00NVR9pbXcErlwCnyPLOTR19CHxhcbD2gwQ57BHNL_P9m8hgGA56V8DRB3wOngq1tVK7fClD4-5XxtAorvbQrBduVcRxZynxTHW0V5DNRhsem8a7N1G0F3RlMhiEjQE6uDqlz766RktCuMvmelmesqSzqQl_zTK1TKCRnrILOWl3RYpAv_T3BeIOZRBWRs8k8SxXI8uF9gJWewBybjA-mKzRs4ujuJdAT1_Y0qz4xjK";
const esriSat = (z, ty, tx) =>
  `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${ty}/${tx}`
  + (TILE_KEY ? `?token=${TILE_KEY}` : "");
const BASE_PREF = { sat: true, osm: false }; /* basemap choice persists across case switches */
function TryMe({ tryCase, onSwitch, onClose }) {
  const C = tryCase;
  const mission = true;
  const [g, setG] = useState(0);
  const [lyr, setLyr] = useState({ plume: true, gem: !mission, buffer: false, wind: false });
  const [baseLyr, setBaseLyr] = useState({ ...BASE_PREF });
  const flipBase = (k) => setBaseLyr((o) => { const n = { ...o, [k]: !o[k] }; BASE_PREF.sat = n.sat; BASE_PREF.osm = n.osm; return n; });
  const flip = (k) => setLyr((o) => ({ ...o, [k]: !o[k] }));
  const on = (k) => setLyr((o) => ({ ...o, [k]: true }));
  const [pick, setPick] = useState(null);
  const [windAns, setWindAns] = useState(null);
  const [conf, setConf] = useState(null);
  const [gapAns, setGapAns] = useState(null);
  const [tileFails, setTileFails] = useState(0);
  React.useEffect(() => { setTileFails(0); }, [baseLyr]);

  /* camera */
  const [cam, setCam] = useState({ cx: 0, cy: 250, s: 0.16 });
  const [size, setSize] = useState({ W: 800, H: 600 });
  const mapRef = React.useRef(null);
  const ptrs = React.useRef(new Map());
  const anim = React.useRef(null);
  const camRef = React.useRef(cam);
  camRef.current = cam;

  React.useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ W: Math.max(200, r.width), H: Math.max(200, r.height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const flyTo = (target) => {
    if (anim.current) cancelAnimationFrame(anim.current);
    const from = { ...camRef.current }, t0 = performance.now(), DUR = 420;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / DUR), e = 1 - Math.pow(1 - k, 3);
      setCam({
        cx: from.cx + (target.cx - from.cx) * e,
        cy: from.cy + (target.cy - from.cy) * e,
        s: from.s * Math.pow(target.s / from.s, e),
      });
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  };

  const STEP_CAM = [
    { cx: 0, cy: 250, s: 0.16 },
    { cx: 0, cy: 20, s: 1.1 },
    { cx: -70, cy: 220, s: 0.48 },
    { cx: -40, cy: 260, s: 0.42 },
    { cx: -40, cy: 260, s: 0.42 },
    { cx: 0, cy: 250, s: 0.16 },
  ];
  const go = (n, fx) => { setG(n); fx && fx(); flyTo(STEP_CAM[n]); };

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const zoomAt = (px, py, k) => {
    const c = camRef.current;
    const s2 = clamp(c.s * k, 0.02, 7);
    const wx = c.cx + (px - size.W / 2) / c.s;
    const wy = c.cy - (py - size.H / 2) / c.s;
    setCam({ s: s2, cx: wx - (px - size.W / 2) / s2, cy: wy + (py - size.H / 2) / s2 });
  };
  const onWheel = (e) => {
    e.preventDefault();
    const r = mapRef.current.getBoundingClientRect();
    zoomAt(e.clientX - r.left, e.clientY - r.top, Math.pow(1.0016, -e.deltaY));
  };
  /* React attaches onWheel passively, so preventDefault can't stop page scroll.
     Attach natively with passive:false; keep latest handler in a ref. */
  const wheelFn = React.useRef(null);
  wheelFn.current = onWheel;
  React.useEffect(() => {
    const el = mapRef.current; if (!el) return;
    const h = (e) => wheelFn.current && wheelFn.current(e);
    el.addEventListener("wheel", h, { passive: false });
    return () => el.removeEventListener("wheel", h);
  }, []);
  /* lock page scroll while a mission is open; in embeds, the mission becomes the page */
  React.useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const root = document.querySelector(".v2-root");
    if (root) root.classList.add("tm-open");
    return () => {
      document.body.style.overflow = prev;
      if (root) root.classList.remove("tm-open");
    };
  }, []);
  const isControl = (t) =>
    t && t.closest && t.closest(".tm-layers, .tm-zoom, .tm-wind, .tm-legend, .tm-tilenote, .tm-cases");
  const onDown = (e) => {
    if (isControl(e.target)) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false });
  };
  const onMove = (e) => {
    const pts = ptrs.current;
    const prev = pts.get(e.pointerId);
    if (!prev) return;
    const total = Math.hypot(e.clientX - prev.sx, e.clientY - prev.sy);
    if (!prev.moved && total > 4) {
      prev.moved = true;
      try { mapRef.current.setPointerCapture(e.pointerId); } catch {}
    }
    if (prev.moved) {
      if (pts.size === 1) {
        const c = camRef.current;
        setCam({ ...c, cx: c.cx - (e.clientX - prev.x) / c.s, cy: c.cy + (e.clientY - prev.y) / c.s });
      } else if (pts.size === 2) {
        const other = [...pts.entries()].find(([id]) => id !== e.pointerId)?.[1];
        if (other) {
          const d0 = Math.hypot(prev.x - other.x, prev.y - other.y);
          const d1 = Math.hypot(e.clientX - other.x, e.clientY - other.y);
          if (d0 > 0) {
            const r = mapRef.current.getBoundingClientRect();
            zoomAt((e.clientX + other.x) / 2 - r.left, (e.clientY + other.y) / 2 - r.top, d1 / d0);
          }
        }
      }
    }
    pts.set(e.pointerId, { ...prev, x: e.clientX, y: e.clientY });
  };
  const onUp = (e) => ptrs.current.delete(e.pointerId);

  /* tiles anchored at this case's location */
  const MPX = 111320 * Math.cos(C.anchorLat * Math.PI / 180), MPY = 110540;
  const lonOf = (x) => C.anchorLon + x / MPX, latOf = (y) => C.anchorLat + y / MPY;
  const tiles = useMemo(() => {
    const srcs = [baseLyr.sat && "sat", baseLyr.osm && "osm"].filter(Boolean);
    if (!srcs.length) return [];
    const z = clamp(Math.round(Math.log2(156543.03 * Math.cos(C.anchorLat * Math.PI / 180) * cam.s)), 11, 18);
    const n = 2 ** z;
    const t2lon = (tx) => (tx / n) * 360 - 180;
    const t2lat = (ty) => (Math.atan(Math.sinh(Math.PI * (1 - 2 * ty / n))) * 180) / Math.PI;
    const lonW = lonOf(cam.cx - size.W / 2 / cam.s), lonE = lonOf(cam.cx + size.W / 2 / cam.s);
    const latN = latOf(cam.cy + size.H / 2 / cam.s), latS = latOf(cam.cy - size.H / 2 / cam.s);
    const tx0 = Math.floor(((lonW + 180) / 360) * n), tx1 = Math.floor(((lonE + 180) / 360) * n);
    const lat2ty = (la) => Math.floor(((1 - Math.log(Math.tan((la * Math.PI) / 180) + 1 / Math.cos((la * Math.PI) / 180)) / Math.PI) / 2) * n);
    const ty0 = lat2ty(latN), ty1 = lat2ty(latS);
    const out = [];
    for (let tx = tx0; tx <= tx1; tx++) for (let ty = ty0; ty <= ty1; ty++) {
      if (tx < 0 || ty < 0 || tx >= n || ty >= n) continue;
      const w = (t2lon(tx) - C.anchorLon) * MPX, e = (t2lon(tx + 1) - C.anchorLon) * MPX;
      const no = (t2lat(ty) - C.anchorLat) * MPY, so = (t2lat(ty + 1) - C.anchorLat) * MPY;
      for (const src of srcs) {
        if (src === "sat") {
          out.push({ key: `sat-${z}-${tx}-${ty}`, url: esriSat(z, ty, tx), x: w, y: -no, w: e - w, h: no - so, src, op: 1 });
        } else if (baseLyr.sat) {
          /* transparent Esri reference layers: true hybrid over satellite */
          out.push({ key: `rd-${z}-${tx}-${ty}`, url: `https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/${z}/${ty}/${tx}`, x: w, y: -no, w: e - w, h: no - so, src, op: 1 });
          out.push({ key: `lb-${z}-${tx}-${ty}`, url: `https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/${z}/${ty}/${tx}`, x: w, y: -no, w: e - w, h: no - so, src, op: 1 });
        } else {
          out.push({ key: `st-${z}-${tx}-${ty}`, url: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${ty}/${tx}`, x: w, y: -no, w: e - w, h: no - so, src, op: 0.95 });
        }
      }
    }
    out.sort((a, b) => (a.src === b.src ? 0 : a.src === "sat" ? -1 : 1));
    return out;
  }, [cam, size, baseLyr, C]);

  const feat = (id) => C.feats.find((f) => f.id === id);
  const distOf = (f) => Math.round(Math.hypot(f.x, f.y));
  const hasWind = C.wind != null;
  const toDeg = hasWind ? (C.windFrom + 180) % 360 : 0;
  const rad = (toDeg * Math.PI) / 180;
  const wdx = Math.sin(rad), wdy = Math.cos(rad);
  const weak = hasWind && C.wind < 4.5;
  const mr = Math.max(2.5, 7 / cam.s);
  const catColor = (f) =>
    f.cat === "degasification system" ? "#E04B00"
    : f.cat === "ventilation system" ? "#FFC400"
    : "#B0B7C6";

  const corr = C.correctSet && C.correctSet.length ? feat(C.correctSet[0]) : null;
  const corrDist = corr ? distOf(corr) : null;
  const inBuf = corr ? corrDist <= C.geo : false;
  const pickOk = C.variant === "facility"
    ? !!(pick && pick.startsWith(C.minePrefix))
    : C.correctSet.includes(pick);

  const vb = `${cam.cx - size.W / 2 / cam.s} ${-cam.cy - size.H / 2 / cam.s} ${size.W / cam.s} ${size.H / cam.s}`;

  const pickFeedback = () => {
    if (!pick) return null;
    const f = feat(pick);
    if (!f) return null;
    const d = distOf(f);
    if (C.variant === "facility") {
      if (pick.startsWith(C.minePrefix))
        return { cls: "good", txt: `Right — for an open pit this is as precise as attribution gets. Emissions rise diffusely from exposed seams and spoil across the whole operation, so the finding attaches to ${C.mine.split("·")[0].trim()} as a facility, not to any single asset.` };
      return { cls: "warn", txt: `${f.d} belongs to a different facility. Follow the plume to the pit it overlays.` };
    }
    if (C.variant === "cluster") {
      if (C.correctSet.includes(pick)) {
        const other = C.correctSet.find((x) => x !== pick);
        const of = feat(other);
        return { cls: "good", txt: `Reasonable — but notice its twin: another ${f.sub} sits ${distOf(of)} m from the source (yours is ${d} m). Five metres of difference can't separate them from a single scene. The honest attribution is "one of these two boreholes", pending a repeat detection or higher-resolution tasking.` };
      }
      if (f.t !== "poly" && f.cat === "degasification system")
        return { cls: "warn", txt: `A plausible type, but at ${d} m it's beaten by two boreholes at ${corrDist}–${distOf(feat(C.correctSet[1]))} m. Check closer to the crosshair.` };
    }
    if (C.secondary && pick === C.secondary) {
      const d2 = distOf(f);
      return { cls: "warn", txt: `Sharp eye — this ${f.sub} at ${d2} m has its own enhancement in the raster, and it may well be emitting simultaneously. But this plume's quantified source (the ${C.geo} m buffer) points to the flare station; log this shaft as a probable second source in its own right, worth its own quantification. The workflow's checklist calls this the "simultaneous sources" situation.` };
    }
    if (C.correctSet.includes(pick)) {
      if (inBuf)
        return { cls: "good", txt: `Strong candidate: this ${f.sub} sits ${d} m from the plume source — the only asset inside your ${C.geo} m buffer.` };
      return { cls: "good", txt: `Right call. Nothing sits inside the ${C.geo} m buffer here — this ${f.sub} at ${d} m is the nearest credible emitter of the right type. Geolocation accuracy isn't a hard wall: when the buffer is empty, the closest plausible asset just outside it becomes the prime candidate (note the caveat in your report).` };
    }
    if (f.t === "poly")
      return { cls: "warn", txt: `That's the ${f.d} boundary — useful context, but attribution needs a specific asset.` };
    const better = corr ? ` The ${corr.sub} at ${corrDist} m is a stronger fit.` : "";
    return { cls: "warn", txt: `${f.d} is ${d} m from the source — ${d > C.geo * 3 ? "well outside" : "outside"} the ${C.geo} m buffer.${better}` };
  };
  const fb = pickFeedback();

  const LAYERS = [
    { k: "plume", label: "CH₄ plume" },
    { k: "gem", label: "GEM assets" },
    ...(mission ? [{ k: "buffer", label: `${C.geo} m buffer` }] : []),
    ...(hasWind ? [{ k: "wind", label: "Wind vector" }] : []),
  ];

  return (
    <div className="tm" role="dialog" aria-modal="true" aria-label="Attribution exercise">
      <div className="tm-head" onClick={typeof dbgTap === "function" ? dbgTap : undefined}>
        <span className="badge">TRY-ME</span>
        <span className="pid">{C.id} · {C.detected}</span>
        <div className="tm-cases">
          {TRYME_CASES.map((cc) => (
            <button key={cc.key} className={"tm-case" + (cc.key === C.key ? " on" : "")}
              title={cc.label} onClick={() => onSwitch(cc.key)}>{cc.flag}</button>
          ))}
        </div>
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <div className="tm-body">
        <div className="tm-mapcol"><div className="tm-map" style={{ minHeight: 240 }} ref={mapRef}
          onPointerDown={onDown} onPointerMove={onMove}
          onPointerUp={onUp} onPointerCancel={onUp} onDoubleClick={(e) => {
            if (isControl(e.target)) return;
            const r = mapRef.current.getBoundingClientRect();
            zoomAt(e.clientX - r.left, e.clientY - r.top, 1.9);
          }}>
          <div className="tm-tilelayer" aria-hidden="true">
            <div className="tm-world" style={{
              transform: `translate(${size.W / 2 - cam.cx * cam.s}px, ${size.H / 2 + cam.cy * cam.s}px) scale(${cam.s})`,
            }}>
              {tiles.map((t) => (
                <img key={t.key} src={t.url} alt="" draggable={false}
                  referrerPolicy="no-referrer" loading="eager"
                  style={{ left: t.x, top: t.y, width: t.w, height: t.h, opacity: t.op }}
                  onError={() => setTileFails((n) => n + 1)} />
              ))}
            </div>
          </div>
          <svg className="tm-svg" viewBox={vb} preserveAspectRatio="xMidYMid slice">
            <defs>
              <marker id="tmarrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#37A6E6" />
              </marker>
            </defs>
            {lyr.plume && (
              <image href={C.png.startsWith("data:") ? C.png : "data:image/png;base64," + C.png}
                x={C.img.x} y={-C.img.y} pointerEvents="none"
                width={C.img.w} height={C.img.h} preserveAspectRatio="none" opacity="0.9" />
            )}
            {lyr.gem && C.feats.filter((f) => f.t === "poly").map((f) => (
              <polygon key={f.id} className="tm-gem"
                points={f.pts.map(([x, y]) => `${x},${-y}`).join(" ")}
                fill="rgba(55,166,230,.06)" stroke="#37A6E6" strokeWidth={2.4 / cam.s}
                strokeDasharray={`${8 / cam.s} ${6 / cam.s}`}
                onClick={() => (mission ? g >= 2 : true) && setPick(f.id)}>
                <title>{f.d}</title>
              </polygon>
            ))}
            {lyr.gem && C.feats.filter((f) => f.t === "pt").map((f) => (
              <g key={f.id} className="tm-gem" onClick={() => (mission ? g >= 2 : true) && setPick(f.id)}>
                <circle cx={f.x} cy={-f.y} r={mr * 2.2} fill="transparent" />
                <circle cx={f.x} cy={-f.y} r={mr} fill={catColor(f)}
                  stroke={pick === f.id ? "#FFFFFF" : "#000000"} strokeWidth={(pick === f.id ? 3 : 1.5) / cam.s} />
                <title>{f.d} ({f.sub}) — {distOf(f)} m from source</title>
              </g>
            ))}
            {mission && lyr.buffer && (
              <circle cx="0" cy="0" r={C.geo} pointerEvents="none" fill="rgba(19,206,116,.10)"
                stroke="#13CE74" strokeWidth={2.4 / cam.s} strokeDasharray={`${7 / cam.s} ${5 / cam.s}`} />
            )}
            {hasWind && lyr.wind && (
              <line x1="0" y1="0" x2={wdx * 260} y2={-wdy * 260} pointerEvents="none"
                stroke="#37A6E6" strokeWidth={3 / cam.s} markerEnd="url(#tmarrow)" opacity=".95" />
            )}
            {mission && (
              <g stroke="#FFFFFF" strokeWidth={2.4 / cam.s} pointerEvents="none">
                <line x1={-mr * 1.6} y1="0" x2={mr * 1.6} y2="0" />
                <line x1="0" y1={-mr * 1.6} x2="0" y2={mr * 1.6} />
              </g>
            )}
          </svg>

          <div className="tm-layers">
            <div className="tm-layers-k">BASEMAP</div>
            {[["sat", "Satellite imagery"], ["osm", "Streets & labels"]].map(([k, lb]) => (
              <div key={k} className="tm-lrow" onClick={() => flipBase(k)}
                role="switch" aria-checked={baseLyr[k]} tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flipBase(k); } }}>
                <span className={"tm-sw" + (baseLyr[k] ? " on" : "")}><i /></span>
                <span className="tm-lname">{lb}</span>
              </div>
            ))}
            <div className="tm-layers-k" style={{ marginTop: 10 }}>LAYERS</div>
            {LAYERS.map((L) => (
              <div key={L.k} className="tm-lrow" onClick={() => flip(L.k)}
                role="switch" aria-checked={lyr[L.k]} tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(L.k); } }}>
                <span className={"tm-sw" + (lyr[L.k] ? " on" : "")}><i /></span>
                <span className="tm-lname">{L.label}</span>
              </div>
            ))}
          </div>

          {(baseLyr.sat || baseLyr.osm) && tileFails > 2 && (
            <div className="tm-tilenote">
              Basemap tiles can't load in this sandboxed preview — they appear when the app runs on a normal website. All analysis layers still work.
            </div>
          )}

          <div className="tm-zoom">
            <button onClick={() => zoomAt(size.W / 2, size.H / 2, 1.5)} aria-label="Zoom in">+</button>
            <button onClick={() => zoomAt(size.W / 2, size.H / 2, 1 / 1.5)} aria-label="Zoom out">−</button>
            <button onClick={() => flyTo(STEP_CAM[mission ? g : 0])} aria-label="Recentre" title="Recentre">◎</button>
          </div>

          {hasWind && (
            <div className="tm-wind">
              <svg width="34" height="34" viewBox="0 0 34 34">
                <circle cx="17" cy="17" r="15" fill="none" stroke="#626E88" strokeWidth="1.5" />
                <g transform={`rotate(${toDeg} 17 17)`}>
                  <line x1="17" y1="26" x2="17" y2="9" stroke="#37A6E6" strokeWidth="2.4" />
                  <path d="M17 5 L13 12 L21 12 Z" fill="#37A6E6" />
                </g>
              </svg>
              <div className="wv">WIND <b>{C.wind.toFixed(1)} m/s</b><br />from <b>{Math.round(C.windFrom)}°</b></div>
            </div>
          )}
        </div>
          <div className="tm-legend">
            <span><i style={{ background: "#E04B00" }} />Drainage systems</span>
            <span><i style={{ background: "#FFC400" }} />Ventilation systems</span>
            <span><i style={{ background: "#B0B7C6" }} />Other</span>
            {mission && <span><i style={{ background: "#13CE74" }} />{C.geo} m buffer</span>}
            <span style={{ color: "var(--faint)" }}>{[baseLyr.sat && "Imagery © Esri — Maxar, Earthstar Geographics", baseLyr.osm && "Streets © Esri"].filter(Boolean).join(" · ")}</span>
            <span className="tm-credit">
              Plume data © <a href="https://data.carbonmapper.org" target="_blank" rel="noopener noreferrer">Carbon Mapper</a> / Planet Labs PBC · Mine data © <a href="https://globalenergymonitor.org/projects/global-coal-mine-tracker/" target="_blank" rel="noopener noreferrer">Global Energy Monitor</a>, Global Coal Mine Tracker (CC BY 4.0)
            </span>
          </div>
        </div>

        <div className="tm-panel">
          {mission && g === 0 && (<>
            <div className="tm-step">BRIEFING · {C.flag} {C.place}</div>
            <h3>A plume has been detected</h3>
            <div className="tm-meta">
              INSTRUMENT&nbsp;&nbsp;<b>{C.instrument}</b><br />
              DETECTED&nbsp;&nbsp;&nbsp;&nbsp;<b>{C.detected}</b><br />
              EMISSION&nbsp;&nbsp;&nbsp;&nbsp;<b>{Math.round(C.emission).toLocaleString()} ± {Math.round(C.unc)} kg CH₄/h</b><br />
              LOCATION&nbsp;&nbsp;&nbsp;&nbsp;<b>{C.place}</b>
            </div>
            <p>{C.brief}</p>
            <p>The magenta-orange raster is the real methane plume. <b>Drag to pan, scroll or pinch to zoom.</b> Your job: {C.variant === "gap" ? "work out what to do when the asset map is empty" : C.variant === "facility" ? "attribute the plume at facility level" : "name the source"} — using the workflow from Step 3.</p>
            <p className="tm-disclaim">Training exercise — this replays a published detection so you can practise the method. Site and operator identifications in these cases are practice material, not Ember attributions or findings. <a href="methodology.html" target="_blank" rel="noopener noreferrer">Methodology &amp; sources</a></p>
            <button className="tm-btn" onClick={() => go(1)}>Start attribution →</button>
          </>)}

          {mission && g === 1 && (<>
            <div className="tm-step">1 / 4 · BUFFER</div>
            <h3>Draw the geoaccuracy buffer</h3>
            <p>{C.instrument.split(" ")[0]} locates plume sources to within <b>~{C.geo} metres</b>. That accuracy is your buffer radius: any asset inside it is a spatial candidate; anything outside needs stronger evidence.</p>
            {!lyr.buffer
              ? <button className="tm-btn" onClick={() => on("buffer")}>Draw the {C.geo} m buffer</button>
              : (<>
                  <div className="tm-fb good">Buffer drawn around the plume source (crosshair). Zoom in to inspect it.</div>
                  <button className="tm-btn" onClick={() => go(2)}>Next: load asset data →</button>
                </>)}
          </>)}

          {mission && g === 2 && (<>
            <div className="tm-step">2 / 4 · OVERLAY</div>
            <h3>Overlay GEM's coal assets</h3>
            {!lyr.gem
              ? (<>
                  <p>Load Global Energy Monitor's Global Coal Mine Tracker features for this area — mine boundaries, shafts, vents, drainage stations.</p>
                  <button className="tm-btn" onClick={() => on("gem")}>Load GEM data</button>
                </>)
              : C.variant === "gap"
              ? (<>
                  <p>The layer is on — and <b>nothing is mapped here</b>. No boundary, no assets, anywhere near the plume. Yet the basemap clearly shows mining. What's the right conclusion?</p>
                  {[
                    { v: "dismiss", t: "No mapped source — treat the detection as a false positive." },
                    { v: "discover", t: "A data gap — treat this as a discovery: verify the site visually, then report it to the asset database." },
                  ].map((o) => (
                    <button key={o.v}
                      className={"tm-opt" + (gapAns ? (o.v === "discover" ? " good" : gapAns === o.v ? " bad" : "") : "")}
                      onClick={() => setGapAns(o.v)}>{o.t}</button>
                  ))}
                  {gapAns && (
                    <div className={"tm-fb " + (gapAns === "discover" ? "good" : "warn")}>
                      {gapAns === "discover" ? "Exactly. " : "The opposite — "}
                      The loaded asset layer has nothing mapped at this site. {C.gapNote || "Zoom the satellite basemap: the plume sits on visible workings. Verify in Google Earth Pro (historical imagery shows activity), then report the site to GEM — that's how the map improves."}
                    </div>
                  )}
                  <button className="tm-btn" disabled={gapAns !== "discover"} onClick={() => go(3, () => on("wind"))}>Next: read the wind →</button>
                </>)
              : (<>
                  <p>This is <b>{C.mine}</b>. <b>{C.variant === "facility" ? "Click any mapped feature of the facility." : "Click the asset you think is the source."}</b> Hover markers for names and distances.</p>
                  {fb && <div className={"tm-fb " + fb.cls}>{fb.txt}</div>}
                  <button className="tm-btn" disabled={!pickOk} onClick={() => go(3, () => on("wind"))}>
                    {pickOk ? (C.variant === "facility" ? "Attribute to the facility →" : C.variant === "cluster" ? "Log the borehole pair →" : `Lock in the ${corr.sub} →`) : "Find the best candidate"}
                  </button>
                </>)}
          </>)}

          {mission && g === 3 && (<>
            <div className="tm-step">3 / 4 · WIND</div>
            <h3>Read the wind</h3>
            <p>At acquisition the wind blew at <b>{C.wind.toFixed(1)} m/s from {Math.round(C.windFrom)}°</b> (blue arrow shows where it blows toward). What does that mean for this attribution?</p>
            {[
              { v: "strong", t: "Strong wind — the plume shape clearly confirms the source direction." },
              { v: "weakOpt", t: "Weak wind — the gas disperses in several directions, so plume shape is less reliable; the buffer carries more weight." },
            ].map((o) => (
              <button key={o.v}
                className={"tm-opt" + (windAns ? ((weak ? o.v === "weakOpt" : o.v === "strong") ? " good" : windAns === o.v ? " bad" : "") : "")}
                onClick={() => setWindAns(o.v)}>{o.t}</button>
            ))}
            {windAns && (
              <div className={"tm-fb " + ((weak ? windAns === "weakOpt" : windAns === "strong") ? "good" : "warn")}>
                {(weak ? windAns === "weakOpt" : windAns === "strong") ? "Exactly. " : "Not quite — "}
                At ~{C.wind.toFixed(1)} m/s this is a <b>{weak ? "weak" : "strong"}-wind scene</b> (threshold for a well-shaped plume: ~4–5 m/s). {weak ? "Attribution leans on the buffer and asset type, and would ideally be confirmed by a repeat detection." : "The plume's downwind stretch independently corroborates the source."}
              </div>
            )}
            <button className="tm-btn" disabled={!windAns} onClick={() => go(4)}>Next: confidence →</button>
          </>)}

          {mission && g === 4 && (<>
            <div className="tm-step">4 / 4 · CONFIDENCE</div>
            <h3>Score your attribution</h3>
            <p>{C.variant === "gap"
              ? <>An unmapped site, identified visually on imagery; <b>{weak ? "weak" : "strong"} wind</b>; single detection. What confidence — in the attribution "this visible surface mine is the source"?</>
              : C.variant === "facility"
              ? <>Facility-level attribution to an open pit the plume directly overlays; <b>{weak ? "weak" : "strong"} wind</b>; single detection. What confidence do you assign?</>
              : C.variant === "cluster"
              ? <>Two near-identical boreholes at <b>{corrDist}–{distOf(feat(C.correctSet[1]))} m</b>; <b>{weak ? "weak" : "strong"} wind</b>; single detection. Confidence in "one of these two"?</>
              : inBuf
              ? <>One {corr.sub} <b>{corrDist} m</b> from the source, inside the buffer; <b>{weak ? "weak" : "strong"} wind</b>; single detection. What confidence do you assign?</>
              : <>Nearest asset: a {corr.sub} <b>{corrDist} m</b> away, just outside the {C.geo} m buffer; <b>{weak ? "weak" : "strong"} wind</b>; single detection. What confidence do you assign?</>}</p>
            {["Low", "Medium", "High"].map((o) => (
              <button key={o}
                className={"tm-opt" + (conf ? (o === "Medium" ? " good" : conf === o ? " bad" : "") : "")}
                onClick={() => setConf(o)}>{o}</button>
            ))}
            {conf && (
              <div className={"tm-fb " + (conf === "Medium" ? "good" : "warn")}>
                {conf === "Medium" && <>Well judged. The spatial evidence is strong, but {weak ? "weak wind and " : ""}a single overpass keep this at <b>Medium</b> — a repeat detection would raise it.</>}
                {conf === "High" && <>Defensible — but pros would hold at <b>Medium</b>: {weak ? "weak wind means the plume shape can't independently confirm, and " : ""}this is a single detection{!inBuf ? ", with the candidate sitting just outside the formal buffer" : ""}.</>}
                {conf === "Low" && <>Too cautious. A {corr.sub} {corrDist} m from the source, of a type known to emit, is solid spatial evidence — <b>Medium</b> is the fair score.</>}
              </div>
            )}
            <button className="tm-btn" disabled={!conf} onClick={() => go(5)}>Finish: attribution report →</button>
          </>)}

          {mission && g === 5 && (<>
            <div className="tm-step">COMPLETE</div>
            <h3>Attribution report</h3>
            <div className="tm-meta">
              PLUME&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>{C.id}</b><br />
              EMISSION&nbsp;&nbsp;&nbsp;&nbsp;<b>{Math.round(C.emission).toLocaleString()} ± {Math.round(C.unc)} kg CH₄/h</b><br />
              SOURCE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>{C.variant === "gap" ? (C.gapSource || "Unmapped surface workings (visual ID)") : C.variant === "facility" ? "Facility-level (open pit)" : C.variant === "cluster" ? `One of two ${corr.sub}s (GEM ${C.correctSet.join(" / ")})` : `${corr.d} (GEM ${C.correctSet[0]})`}</b><br />
              FACILITY&nbsp;&nbsp;&nbsp;&nbsp;<b>{C.mine}</b><br />
              EVIDENCE&nbsp;&nbsp;&nbsp;&nbsp;<b>{C.variant === "gap" ? (C.gapEvidence || "Plume overlays visible mining; no GEM coverage") : C.variant === "facility" ? "Plume overlays the pit; diffuse source form" : `${corrDist} m from source${inBuf ? ` · only asset in ${C.geo} m buffer` : ` · nearest credible asset (buffer empty)`}`}</b><br />
              CAVEATS&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b>{weak ? `Weak wind (${C.wind.toFixed(1)} m/s) · ` : ""}single detection{C.variant === "gap" ? (C.gapCaveat || " · site unverified") : C.variant === "cluster" ? " · candidates indistinguishable" : (!inBuf && C.variant === "point") ? " · outside formal buffer" : ""}{C.secondaryNote ? <><br />NOTE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<b style={{ color: "var(--plume-b)" }}>{C.secondaryNote}</b></> : null}</b><br />
              CONFIDENCE&nbsp;&nbsp;<b>Medium</b>
            </div>
            <p>You just ran the real Step 3 workflow on a real plume. Try another country with the flag buttons above — each case teaches a different attribution situation.</p>
            <p style={{ fontSize: 11, color: "var(--faint)" }}>Plume observation © Carbon Mapper / Planet Labs PBC (data.carbonmapper.org). Mine infrastructure © Global Energy Monitor, Global Coal Mine Tracker, CC BY 4.0.</p>
            <div className="tm-collab">
              {C.variant === "gap"
                ? <>Gaps like this are exactly where collaboration counts — <b>targeted tasking of this site can be requested</b>, and that's something Ember helps with.</>
                : <>That was a replay of a real investigation. <b>Working on a real mine or region?</b> Ember's CMM team reviews attributions and co-publishes findings.</>}
              <a className="cta" href="https://ember-energy.org/focus-areas/coal-mine-methane/" target="_blank" rel="noopener noreferrer">
                Start a conversation
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </a>
            </div>
            <button className="tm-btn" onClick={() => { setG(0); setLyr({ plume: true, gem: false, buffer: false, wind: false }); setPick(null); setWindAns(null); setConf(null); flyTo(STEP_CAM[0]); }}>Replay ↺</button>
            <button className="tm-btn alt" style={{ marginTop: 8 }} onClick={onClose}>Back to the workflow</button>
          </>)}
        </div>
      </div>
    </div>
  );
}




/* cinematic google-earth-style fly-in on live satellite tiles, then analysis overlays */
function FlyScene({ cse, kind, viewM, c0x = 0, push, caption, capDelay }) {
  const a = { lon: cse.anchorLon, lat: cse.anchorLat };
  /* opening frame: the plume core fills the stage (viewM metres across), then push in */
  const camFor = (W) => {
    const cosl = Math.cos(a.lat * Math.PI / 180);
    const z0 = Math.log2(156543.03392 * cosl * W / viewM);
    return { lon: a.lon + c0x / (111320 * cosl), lat: a.lat, z: z0 };
  };
  const [cam, setCam] = useState(() => camFor(760));
  const [landed, setLanded] = useState(false);
  const [size, setSize] = useState({ W: 760, H: 460 });
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);

  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ W: Math.max(200, r.width), H: Math.max(200, r.height) });
    });
    ro.observe(el); return () => ro.disconnect();
  }, []);

  /* hold on the full plume, then a slow push-in onto the source */
  React.useEffect(() => {
    const W = ref.current ? Math.max(200, ref.current.getBoundingClientRect().width) : 760;
    const start = camFor(W);
    setCam(start);
    let raf; const t0 = performance.now() + 900, FLY = 2400;
    const ease = (k) => k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const step = (now) => {
      const k = Math.min(1, Math.max(0, (now - t0) / FLY)), e = ease(k);
      setCam({
        lon: start.lon + (a.lon - start.lon) * e,
        lat: start.lat + (a.lat - start.lat) * e,
        z: start.z + push * e,
      });
      if (k < 1) raf = requestAnimationFrame(step);
      else setLanded(true);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* wind arrow grows from its tail once we've arrived */
  const [windK, setWindK] = useState(0);
  React.useEffect(() => {
    if (kind !== "quant" || !landed) return;
    let raf; const t0 = performance.now() + 1100, GROW = 850;
    const step = (now) => {
      const k = Math.min(1, Math.max(0, (now - t0) / GROW));
      setWindK(1 - Math.pow(1 - k, 3));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [kind, landed]);

  /* quantify readout ticks once we've arrived */
  React.useEffect(() => {
    if (kind !== "quant" || !landed) return;
    let v = 0;
    const iv = setInterval(() => {
      v = Math.min(cse.emission, v + cse.emission / 45);
      setCount(v);
      if (v >= cse.emission) clearInterval(iv);
    }, 34);
    return () => clearInterval(iv);
  }, [kind, landed, cse.emission]);

  const TS = 256;
  const worldW = (z) => TS * Math.pow(2, z);
  const lon2x = (lon, z) => (lon + 180) / 360 * worldW(z);
  const lat2y = (lat, z) => {
    const la = Math.max(-85.05, Math.min(85.05, lat)) * Math.PI / 180;
    return (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * worldW(z);
  };
  const toScreen = (lon, lat) => [
    lon2x(lon, cam.z) - lon2x(cam.lon, cam.z) + size.W / 2,
    lat2y(lat, cam.z) - lat2y(cam.lat, cam.z) + size.H / 2,
  ];

  const tiles = [];
  {
    const z = Math.max(1, Math.min(18, Math.round(cam.z)));
    const sc = Math.pow(2, cam.z - z), n = 2 ** z, T = TS * sc;
    const cx = lon2x(cam.lon, cam.z), cy = lat2y(cam.lat, cam.z);
    const tx0 = Math.floor((cx - size.W / 2) / T), tx1 = Math.floor((cx + size.W / 2) / T);
    const ty0 = Math.max(0, Math.floor((cy - size.H / 2) / T)), ty1 = Math.min(n - 1, Math.floor((cy + size.H / 2) / T));
    for (let tx = tx0; tx <= tx1; tx++) for (let ty = ty0; ty <= ty1; ty++) {
      const wx = ((tx % n) + n) % n;
      tiles.push({ key: `${z}-${tx}-${ty}`,
        url: esriSat(z, ty, wx),
        left: tx * T - cx + size.W / 2, top: ty * T - cy + size.H / 2, sz: T });
    }
  }

  /* metres → screen px around the anchor */
  const mpp = 156543.03392 * Math.cos(a.lat * Math.PI / 180) / Math.pow(2, cam.z);
  const [ax, ay] = toScreen(a.lon, a.lat);
  const px = (xm, ym) => [ax + xm / mpp, ay - ym / mpp];
  const [pl, pt] = px(cse.img.x, cse.img.y);

  const MARKS = kind === "attr"
    ? cse.feats.filter((f) => f.t === "pt" && Math.hypot(f.x, f.y) < 300)
        .map((f, k) => ({ x: f.x, y: f.y, r: 9, d: 0.9 + k * 0.25,
          c: f.cat === "degasification system" ? "#E04B00" : f.cat === "ventilation system" ? "#FFC400" : "#B0B7C6" }))
    : [{ x: -71.1, y: 11.7, r: 12, d: 0.5, c: "#E04B00" }, { x: -653.6, y: -77.1, r: 10, d: 0.8, c: "#FFC400" }];

  const wb = ((cse.windFrom + 180) % 360) * Math.PI / 180;
  /* arrow length in screen px so it always stays inside the frame */
  const wL = Math.min(size.W, size.H) * 0.34 * windK;
  const wx2 = ax + Math.sin(wb) * wL, wy2 = ay - Math.cos(wb) * wL;

  return (
    <div className="hsc fs" key="fs" ref={ref}>
      {tiles.map((t) => (
        <img key={t.key} src={t.url} alt="" draggable={false} referrerPolicy="no-referrer"
          className="fs-tile" style={{ left: t.left, top: t.top, width: t.sz + 0.5, height: t.sz + 0.5 }} />
      ))}
      <img src={"data:image/png;base64," + cse.png} alt="" className="fs-plume"
        style={{ left: pl, top: pt, width: cse.img.w / mpp, height: cse.img.h / mpp }} />
      {landed && (
        <svg className="fs-ov" width={size.W} height={size.H}>
          {kind === "attr" && (
            <>
              <circle cx={ax} cy={ay} r={50 / mpp} className="an-buffer" fill="rgba(19,206,116,.08)"
                stroke="#13CE74" strokeWidth="2.5" pathLength="100" />
              <circle cx={px(-13.2, 3.6)[0]} cy={px(-13.2, 3.6)[1]} r={26 / mpp} className="an-target"
                fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
              <g stroke="#FFFFFF" strokeWidth="2" opacity=".9">
                <line x1={ax - 13} y1={ay} x2={ax + 13} y2={ay} /><line x1={ax} y1={ay - 13} x2={ax} y2={ay + 13} />
              </g>
            </>
          )}
          {kind === "quant" && (
            <>
              <defs>
                <marker id="fswind" markerWidth="7" markerHeight="7" refX="5" refY="2.6" orient="auto">
                  <path d="M0,0 L5.5,2.6 L0,5.2 Z" fill="#37A6E6" />
                </marker>
              </defs>
              {windK > 0.02 && (
                <line x1={ax} y1={ay} x2={wx2} y2={wy2}
                  stroke="#37A6E6" strokeWidth="5" markerEnd="url(#fswind)" />
              )}
            </>
          )}
          {MARKS.map((m, k) => {
            const [mx, my] = px(m.x, m.y);
            return <circle key={k} cx={mx} cy={my} r={m.r} fill={m.c} stroke="#192238" strokeWidth="3"
              className="an-mark" style={{ animationDelay: m.d + "s" }} />;
          })}
        </svg>
      )}
      {kind === "quant" && landed && (
        <div className="hsc-read">
          <span className="hr-v">{Math.round(count).toLocaleString()}</span>
          <span className="hr-u">± {Math.round(cse.unc)} kg CH₄/h</span>
          <span className="hr-w">wind {cse.wind.toFixed(1)} m/s · two simultaneous sources</span>
        </div>
      )}
      {!landed && <div className="fs-alt">{cse.flag} {cse.place.split("—")[0].trim()} · {cse.instrument}</div>}
      {landed && (
        <div className="hsc-cap an-cap" style={{ animationDelay: capDelay + "s" }}>{caption}</div>
      )}
      <div className="fs-credit">Imagery © Esri · plume © Carbon Mapper</div>
    </div>
  );
}

const SHOW_SCENES = [
  { v: "screen", t: "Screen a region for hotspots", sub: "find plumes, name their sources" },
  { v: "monitor", t: "Monitor & quantify known mines", sub: "wind, rates, confidence" },
  { v: "inventory", t: "Compare reported vs satellite", sub: "national totals, three studies" },
];

function HeroMap({ onEnter, onOpenCase }) {
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const DURS = [9000, 9000, 7500, 9000];
  const DUR = DURS[i];
  React.useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => { setI((x) => (x + 1) % SHOW_SCENES.length); setRun((r) => r + 1); }, DUR);
    return () => clearTimeout(t);
  }, [i, paused, DUR]);

  const pol = TRYME_CASES.find((c) => c.key === "poland");
  const mor = TRYME_CASES.find((c) => c.key === "aus-moranbah");
  const chn = COAL_DATA.find((x) => x.iso === "CHN");


  const P = (c) => "data:image/png;base64," + c.png;
  const near = (c, r) => c.feats.filter((f) => f.t === "pt" && Math.hypot(f.x, f.y) < r);

  return (
    <section className="hero">
      <div className="hshow" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="hshow-rail" role="tablist" aria-label="What the playbook does">
          {SHOW_SCENES.map((sc, k) => (
            <button key={sc.v} role="tab" aria-selected={k === i}
              className={"hshow-obj" + (k === i ? " on" : "") + (sc.v === "collab" ? " co" : "")} onClick={() => { setI(k); setRun((r) => r + 1); }}>
              <span className="ho-t">{sc.t}</span>
              <span className="ho-s">{sc.sub}</span>
              {k === i && <span key={"p" + i + "-" + run} className="ho-prog" style={{ animationDuration: DUR + "ms", animationPlayState: paused ? "paused" : "running" }} />}
            </button>
          ))}
        </div>

        <div className="hshow-stage">
          {i === 0 && (
            <FlyScene key={"fs0-" + run} cse={pol} kind="attr" viewM={680} push={1.05} capDelay={2.2}
              caption={<><b>SOURCE FOUND</b> — drainage station, 14 m from the plume origin · the only asset inside the 50 m buffer</>} />
          )}

          {i === 1 && (
            <FlyScene key={"fs1-" + run} cse={mor} kind="quant" viewM={1340} c0x={-320} push={0.9} capDelay={2.4}
              caption={<><b>QUANTIFIED</b> — flare station, plus a second enhancement at a vent 658 m NE · confidence: Medium</>} />
          )}

          {i === 2 && (
            <div className="hsc hsc-chart" key="s2">
              <div className="hch-title">China — coal mine methane <span>Mt CH₄ / yr</span></div>
              {[
                { y: "2019", src: "Worden 2022", rep: chn.worden.rep, sat: chn.worden.sat, dim: 1 },
                { y: "2019", src: "Shen 2023", rep: chn.shen.rep, sat: chn.shen.sat, dim: 1 },
                { y: "2023", src: "East 2025", rep: chn.rep, sat: chn.sat, dim: 0 },
              ].map((r, k) => (
                <div key={k} className="hch-grp" style={{ opacity: r.dim ? 0.7 : 1 }}>
                  <span className="hch-y">{r.y}<i>{r.src}</i></span>
                  <span className="hch-bars">
                    <span className="hch-row"><i className="b rep an-bar" style={{ width: (r.rep / 24 * 100) + "%", animationDelay: (0.3 + k * 0.35) + "s" }} /><b>{r.rep.toFixed(1)}</b></span>
                    <span className="hch-row"><i className="b sat an-bar" style={{ width: (r.sat / 24 * 100) + "%", animationDelay: (0.5 + k * 0.35) + "s" }} /><b>{r.sat.toFixed(1)}</b></span>
                  </span>
                </div>
              ))}
              <div className="hsc-cap an-cap" style={{ animationDelay: "1.9s", position: "static", marginTop: 10 }}>
                <b>COMPARED</b> — reported <span style={{ color: "#37A6E6" }}>■</span> vs satellite <span style={{ color: "#FFC400" }}>■</span> across three studies, for any of 22 countries or the world
              </div>
            </div>
          )}

        </div>
      </div>

      <div className="hero-enter">
        <div className="hero-points">
          <span><b>Pick your objective</b> — the tool matches the satellite missions</span>
          <span><b>Follow the workflow</b> — data, attribution, quantification, communication</span>
          <span><b>Practice on real plumes</b> — eleven guided cases on six continents</span>
        </div>
        <button className="nextbtn" onClick={onEnter}>Enter the playbook →</button>
      </div>
    </section>
  );
}



/* pick the Try-Me case matching the user's selections */
function matchCase(f) {
  let best = TRYME_CASES[0], score = -1;
  for (const c of TRYME_CASES) {
    const sc = (c.loc === f.location ? 2 : 0) + (c.mtype && c.mtype === f.mineType ? 1 : 0);
    if (sc > score) { score = sc; best = c; }
  }
  return best;
}



/* ————— satellite (web-mercator) region view: real imagery + plume chips ————— */
const REGION_VIEW = {
  world: { lon: 20, lat: 22, z: 1.7 },
  china_india: { lon: 97, lat: 27, z: 3.1 },
  aus_sa: { lon: 82, lat: -27, z: 2.4 },
  highlat: { lon: -55, lat: 57, z: 1.8 },
  tropics: { lon: 27, lat: 2, z: 1.75 },
  other: { lon: -100, lat: 40, z: 2.9 },
};
function SatRegionMap({ f, showCases, pickMode, onPick }) {
  const view0 = REGION_VIEW[f.location] || REGION_VIEW.world;
  const [cam, setCam] = useState(view0);
  const [size, setSize] = useState({ W: 800, H: 420 });
  const [tileFails, setTileFails] = useState(0);
  const ref = React.useRef(null);
  const camRef = React.useRef(cam); camRef.current = cam;
  const ptr = React.useRef(null);
  const anim = React.useRef(null);

  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setSize({ W: Math.max(200, r.width), H: Math.max(200, r.height) });
    });
    ro.observe(el); return () => ro.disconnect();
  }, []);

  /* fly to the region whenever the location filter changes */
  React.useEffect(() => {
    const t = REGION_VIEW[f.location] || REGION_VIEW.world;
    if (anim.current) cancelAnimationFrame(anim.current);
    const from = { ...camRef.current }, t0 = performance.now(), DUR = 500;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / DUR), e = 1 - Math.pow(1 - k, 3);
      setCam({ lon: from.lon + (t.lon - from.lon) * e, lat: from.lat + (t.lat - from.lat) * e, z: from.z + (t.z - from.z) * e });
      if (k < 1) anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
    return () => anim.current && cancelAnimationFrame(anim.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.location]);

  const TS = 256;
  const worldW = (z) => TS * Math.pow(2, z);
  const lon2x = (lon, z) => (lon + 180) / 360 * worldW(z);
  const lat2y = (lat, z) => {
    const la = Math.max(-85.05, Math.min(85.05, lat)) * Math.PI / 180;
    return (1 - Math.log(Math.tan(la) + 1 / Math.cos(la)) / Math.PI) / 2 * worldW(z);
  };
  const y2lat = (y, z) => (Math.atan(Math.sinh(Math.PI * (1 - 2 * y / worldW(z)))) * 180) / Math.PI;
  const toScreen = (lon, lat) => [
    lon2x(lon, cam.z) - lon2x(cam.lon, cam.z) + size.W / 2,
    lat2y(lat, cam.z) - lat2y(cam.lat, cam.z) + size.H / 2,
  ];

  const clampZ = (z) => Math.min(12, Math.max(1.2, z));
  const zoomAt = (px, py, dz) => {
    const c = camRef.current, z2 = clampZ(c.z + dz);
    if (z2 === c.z) return;
    const wx = lon2x(c.lon, c.z) + (px - size.W / 2), wy = lat2y(c.lat, c.z) + (py - size.H / 2);
    const lon = wx / worldW(c.z) * 360 - 180, lat = y2lat(wy, c.z);
    const wx2 = lon2x(lon, z2), wy2 = lat2y(lat, z2);
    setCam({ z: z2,
      lon: (wx2 - (px - size.W / 2)) / worldW(z2) * 360 - 180,
      lat: y2lat(wy2 - (py - size.H / 2), z2) });
  };
  const onWheel = (e) => { e.preventDefault();
    const r = ref.current.getBoundingClientRect();
    zoomAt(e.clientX - r.left, e.clientY - r.top, -e.deltaY * 0.0022); };
  const srmWheelFn = React.useRef(null);
  srmWheelFn.current = onWheel;
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const h = (e) => srmWheelFn.current && srmWheelFn.current(e);
    el.addEventListener("wheel", h, { passive: false });
    return () => el.removeEventListener("wheel", h);
  }, []);
  const onDown = (e) => { if (e.target.closest(".srm-chip, .srm-zoom")) return;
    ptr.current = { x: e.clientX, y: e.clientY };
    try { ref.current.setPointerCapture(e.pointerId); } catch {} };
  const onMove = (e) => { const p0 = ptr.current; if (!p0) return;
    const c = camRef.current;
    const dLon = (e.clientX - p0.x) / worldW(c.z) * 360;
    const y0 = lat2y(c.lat, c.z);
    setCam({ ...c, lon: c.lon - dLon, lat: y2lat(y0 - (e.clientY - p0.y), c.z) });
    ptr.current = { x: e.clientX, y: e.clientY }; };
  const onUp = () => { ptr.current = null; };

  const tiles = useMemo(() => {
    const z = Math.max(1, Math.min(11, Math.round(cam.z)));
    const sc = Math.pow(2, cam.z - z), n = 2 ** z, T = TS * sc;
    const cx = lon2x(cam.lon, cam.z), cy = lat2y(cam.lat, cam.z);
    const tx0 = Math.floor((cx - size.W / 2) / T), tx1 = Math.floor((cx + size.W / 2) / T);
    const ty0 = Math.max(0, Math.floor((cy - size.H / 2) / T)), ty1 = Math.min(n - 1, Math.floor((cy + size.H / 2) / T));
    const out = [];
    for (let tx = tx0; tx <= tx1; tx++) for (let ty = ty0; ty <= ty1; ty++) {
      const wx = ((tx % n) + n) % n;
      out.push({ key: `${z}-${tx}-${ty}`,
        url: esriSat(z, ty, wx),
        left: tx * T - cx + size.W / 2, top: ty * T - cy + size.H / 2, sz: T });
    }
    return out;
  }, [cam, size]);

  return (
    <div className="srm" ref={ref} onPointerDown={onDown}
      onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
      onDoubleClick={(e) => { if (e.target.closest(".srm-chip, .srm-zoom")) return;
        const r = ref.current.getBoundingClientRect();
        zoomAt(e.clientX - r.left, e.clientY - r.top, 1); }}>
      {tiles.map((t) => (
        <img key={t.key} src={t.url} alt="" draggable={false} referrerPolicy="no-referrer"
          className="srm-tile" style={{ left: t.left, top: t.top, width: t.sz + 0.5, height: t.sz + 0.5 }}
          onError={() => setTileFails((x) => x + 1)} />
      ))}
      {showCases && TRYME_CASES.map((c) => {
        const [x, y] = toScreen(c.anchorLon, c.anchorLat);
        if (x < -80 || x > size.W + 80 || y < -60 || y > size.H + 60) return null;
        return (
          <button key={c.key} className={"srm-chip" + (pickMode ? " picking" : "")}
            style={{ left: x, top: y }} onClick={() => onPick(c)}
            title={`${c.label} · ${Math.round(c.emission).toLocaleString()} kg/h — open this mission`}>
            <img src={"data:image/png;base64," + c.png} alt="" />
            <span>{c.flag}</span>
          </button>
        );
      })}
      {tileFails > 3 && (
        <div className="tm-tilenote" style={{ left: 12, right: "auto", maxWidth: 300 }}>
          Satellite tiles can't load in this sandboxed preview — they appear when the file runs normally. Plume chips still work.
        </div>
      )}
      <div className="srm-zoom">
        <button onClick={() => zoomAt(size.W / 2, size.H / 2, 0.8)} aria-label="Zoom in">+</button>
        <button onClick={() => zoomAt(size.W / 2, size.H / 2, -0.8)} aria-label="Zoom out">−</button>
      </div>
      <div className="srm-credit">Imagery © Esri — Maxar, Earthstar Geographics</div>
    </div>
  );
}

/* ————— regional satellite map for the explore stage centre ————— */
function RegionMap({ f, showCases, pickMode, onPick, onCancelPick }) {
  const locLabel = f.location
    ? FILTERS.find((g) => g.id === "location").opts.find((o) => o.v === f.location).t
    : "Global view";
  return (
    <div className={"rmap" + (pickMode ? " picking" : "")}>
      <div className="rmap-head">
        <h2 className="disp">{pickMode ? "Choose a plume to practice on" : locLabel}</h2>
        <span className="rcount">{pickMode ? "CLICK A PLUME" : "REAL DETECTIONS"}</span>
      </div>
      <div className="rmap-wrap">
        <SatRegionMap f={f} showCases={showCases} pickMode={pickMode} onPick={onPick} />
      </div>
      <div className="rmap-foot">
        {showCases
          ? pickMode
            ? <span className="rmap-dot"><i /> click any plume chip to open its guided attribution · <button className="rmap-cancel" onClick={onCancelPick}>cancel</button></span>
            : <span className="rmap-dot"><i /> real Carbon Mapper plumes at true locations — click one to practice on it</span>
          : <span />}
        <span className="hl-wrap">drag to pan · scroll to zoom</span>
      </div>
    </div>
  );
}

/* ——— Steps 3–6 assembled from the filters: read, don't decide ——— */
function Workflow({ f, ck, toggle, back, labels, launchTryMe }) {
  const obj = f.objective;
  const [openId, setOpenId] = useState(null);
  if (!obj) return null;
  const inventory = obj === "inventory";

  return (
    <section className="wf" id="workflow">
      <button className="wf-back" onClick={back}>← Back to instruments</button>
      <div className="wf-head">
        <h2 className="disp">Attribution workflow</h2>
        <span className="rcount">ASSEMBLED FROM YOUR SELECTIONS — NOTHING MORE TO DECIDE</span>
      </div>
      <div className="wf-chips">
        {labels.map((l) => <span className="pill" key={l}>{l}</span>)}
      </div>
      {!inventory && (
        <div className="tm-launch" style={{ margin: "0 0 20px" }}>
          <div className="tx">
            <h5 className="disp">See how it's done on a real plume</h5>
            <p>A real Carbon Mapper detection over a coal mine, with GEM assets and wind. Run the buffer → overlay → wind → confidence steps yourself in ~3 minutes.</p>
          </div>
          <button onClick={() => launchTryMe(matchCase(f))}>▸ Launch Try-Me</button>
        </div>
      )}

      {/* STEP 2 · get & prepare the data */}
      <Acc n={2} id="data" title="Get & prepare the data" openId={openId} setOpenId={setOpenId}>
        <h6>Primary data portals</h6>
        {!inventory ? (
          <ul>
            <li><b>Carbon Mapper</b> (<a className="lnk" href="https://data.carbonmapper.org" target="_blank" rel="noopener noreferrer">data.carbonmapper.org</a>) — published plume detections from Tanager and airborne campaigns, with quantified rates. Your first stop.</li>
            <li><b>UNEP IMEO</b> (<a className="lnk" href="https://methanedata.unep.org" target="_blank" rel="noopener noreferrer">methanedata.unep.org</a>) — curated, multi-mission plume detections from MARS, already quality-screened.</li>
            <li><b>NASA Earthdata</b> (<a className="lnk" href="https://earthdata.nasa.gov" target="_blank" rel="noopener noreferrer">earthdata.nasa.gov</a>) — EMIT L2B methane enhancement and plume-complex products.</li>
          </ul>
        ) : (
          <ul>
            <li><b>Copernicus Data Space Ecosystem</b> (<a className="lnk" href="https://dataspace.copernicus.eu" target="_blank" rel="noopener noreferrer">dataspace.copernicus.eu</a>) — Sentinel-5P (TROPOMI) L2 methane, with APIs and on-platform processing.</li>
            <li><b>SRON weekly TROPOMI super-emitter lists</b> — automated global detections, useful for spotting which districts drive a national total.</li>
            <li><b>Google Earth Engine</b> — hosts the Sentinel-5P methane archive <b>and the public MethaneSAT dataset</b>; the fastest route to country-scale time series.</li>
          </ul>
        )}
        <p><b>Tip:</b> Start with these curated data portals before considering processing raw radiances yourself. If a portal already detected your target, half of the downstream work is done.</p>
        <h6>Additional data</h6>
        {!inventory ? (
          <ul>
            <li><b>Global Energy Monitor (GEM) Global Coal Mine Tracker</b> — asset locations, potential methane sources and coal mine boundaries.</li>
            <li><b>Google Earth Pro</b> — assists with visual identification of mines and mine infrastructure.</li>
          </ul>
        ) : (
          <ul>
            <li><b>Reported emissions</b> — <b>Ember's Coal Mine Methane Tracker</b> for country-level reported figures and estimates, alongside national inventories (UNFCCC CRTs) and facility-level reports (e.g. EU ETS, Australia's NGER, US GHGRP).</li>
          </ul>
        )}
        {inventory && (
          <>
            <h6>Harmonisation & alignment</h6>
            <p>Different sensors measure methane differently. Before comparing ensure:</p>
            <ul>
              <li><b>Common grid & projection</b> — resample to one CRS. Document the resampling method (plume masks are sensitive to it).</li>
              <li><b>Quality filtering</b> — for TROPOMI use the recommended qa_value threshold (≥ 0.5); discard cloudy, low-albedo and high-aerosol scenes for imagers.</li>
              <li><b>Background definition</b> — enhancements (ΔXCH₄) are relative to a local background. Use a consistent background window across dates.</li>
              <li><b>Timestamp discipline</b> — store detection times in UTC and pair each scene with wind speed and direction.</li>
              <li><b>Version pinning</b> — retrieval algorithms are re-versioned (e.g. TROPOMI operational vs. scientific products). Note the version for transparency.</li>
            </ul>
          </>
        )}
      </Acc>

      {/* STEP 3 · attribute (hidden for inventory) */}
      {!inventory && (
        <Acc n={3} id="attr" title="Attribute plumes to coal assets" openId={openId} setOpenId={setOpenId}>
          <Check id="w1" ck={ck} toggle={toggle} label="Start with the coordinates of the satellite plumes. Find out the geoaccuracy of the source estimation for your satellite (Tanager-1, for example, is 50 metres). This is the distance you will use for buffer analysis." />
          <Check id="w2" ck={ck} toggle={toggle} label="Create a buffer zone with the radius equal to the geoaccuracy distance for each satellite plume." />
          <Check id="w3" ck={ck} toggle={toggle} label="Overlay your buffers with GEM's methane emission source data in QGIS (or other GIS software) and check every detection against them." />
          <div className="subpanel">
            <h6 style={{ margin: "0 0 6px" }}>What the overlay tells you</h6>
            <ul>
              <li><b>Only one known methane source within the buffer</b> → a strong candidate coal source.</li>
              <li><b>Several coal assets within the buffer</b> → one might be the source, or several could be emitting simultaneously.</li>
              <li><b>No coal assets nearby</b> → likely asset data unavailable in the area, but a plume source exists. Visually interpret the area (Google Earth Pro).</li>
            </ul>
          </div>
          <Check id="w5" ck={ck} toggle={toggle} label="Look at the plume shape and, most importantly, wind direction at the time of scene acquisition — wind information is always included in the plume estimation from Tanager or EMIT." />
          <Check id="w6" ck={ck} toggle={toggle} label="Overlay the plumes in QGIS (or other GIS software) and, based on the wind information, get a sense of how the plume was behaving during that time." />
          <div className="subpanel">
            <h6 style={{ margin: "0 0 6px" }}>Aspects to think about</h6>
            <ul>
              <li>Is the wind strong enough to reflect the plume shape?</li>
              <li>Strong winds (over ~4–5 m/s) give a more profound plume shape, which helps attribution.</li>
              <li>Weak winds make the emitted methane more idle, dispersing it in more directions.</li>
              <li>Does the wind blow from one facility to another?</li>
              <li>Are there several facilities nearby that could be the source?</li>
              <li>In some cases several sources emit at the same time — could this be the case here?</li>
            </ul>
          </div>
          <Check id="w7" ck={ck} toggle={toggle} label="Based on all of the above, assign a confidence score (Low, Medium, High)." />
        </Acc>
      )}

      {/* STEP 4/3 · quantify & characterise */}
      <Acc n={inventory ? 3 : 4} id="quant" title="Quantify & characterise" openId={openId} setOpenId={setOpenId}>
        {inventory && (
          <>
            <h6>Estimating an instantaneous rate</h6>
            <ul>
              <li><b>Integrated Mass Enhancement (IME)</b> — sum the excess methane mass in the plume mask, divide by a residence time derived from plume length and effective wind speed.</li>
              <li><b>Cross-sectional flux</b> — integrate concentration across transects perpendicular to the wind and multiply by wind speed.</li>
              <li><b>Inversion / mass-balance</b> — for TROPOMI-scale regional enhancements, fit observed fields with a transport model to estimate basin totals.</li>
            </ul>
            <p><b>Whatever the method, wind uncertainty dominates</b> — typical single-plume error is ±30–50%. Report it.</p>
          </>
        )}
        <h6>From snapshots to annual estimates</h6>
        <ul>
          <li><b>Persistent emission</b> — emission event over an asset which is detected on several clear-sky satellite overpasses.</li>
          <li><b>Detection-limit correction</b> — non-detections are not zeros, they can be emissions "below threshold". Annualising raw detections without this correction biases estimates high.</li>
        </ul>
        <h6>Characterising the source</h6>
        <ul>
          <li><b>Type</b> — ventilation shaft, gas drainage station, open-cut seam gas, abandoned mine.</li>
          <li><b>Variability</b> — steady emitter vs. intermittent events.</li>
          <li><b>Comparison to reported</b> — express results as a ratio to the facility's or country's reported figure, with uncertainty bands on both sides.</li>
        </ul>
      </Acc>

      {/* STEP 5/4 · communicate & act */}
      <Acc n={inventory ? 4 : 5} id="comm" title="Communicate & act" openId={openId} setOpenId={setOpenId}>
        <h6>Before you publish</h6>
        <Check id="p1" ck={ck} toggle={toggle} label="Have the attribution checklist fully ticked." />
        <Check id="p2" ck={ck} toggle={toggle} label="Share methods and scene IDs so others can reproduce the result." />
        <Check id="p3" ck={ck} toggle={toggle} label="Strongly consider collaborating with satellite providers or Ember for guidance and review." />
        <a className="cta" style={{ marginTop: 14 }} href="https://ember-energy.org/focus-areas/coal-mine-methane/" target="_blank" rel="noopener noreferrer">
          Let's collaborate
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
        </a>
        <h6 style={{ marginTop: 18 }}>Framing that survives scrutiny</h6>
        <Check id="f1" ck={ck} toggle={toggle} label="Lead with observations, not accusations: dates, rates, uncertainty, persistence." />
        <Check id="f2" ck={ck} toggle={toggle} label="Distinguish 'higher than reported' (an inventory problem) from 'abatable' (a mitigation opportunity — VAM oxidation, drainage and use, flaring)." />
        <Check id="f3" ck={ck} toggle={toggle} label="Coal methane has well-known abatement technologies, your finding is more powerful as a fixable problem than a scandal." />
        <h6 style={{ marginTop: 18 }}>Precedents — studies shaped like yours</h6>
        {!inventory ? (
          <>
            <div className="case">
              <div className="who">EMBER · POLAND · SATELLITE FINDINGS, 2026</div>
              <p><b>Poland is still venting:</b> 96% of 2025 methane plumes over onshore European energy infrastructure traced to Polish coal mines; 5 of 22 drainage systems observed venting despite the EU ban. <a className="lnk" href="https://ember-energy.org/latest-insights/eu-coal-mines-still-vent-methane-satellite-findings-from-poland/" target="_blank" rel="noopener noreferrer">Read →</a></p>
            </div>
            <div className="case">
              <div className="who">CARBON MAPPER · GLOBAL · TANAGER-1</div>
              <p><b>First results from Tanager-1</b>: methane and CO₂ super-emitters detected by the satellite this playbook recommends first, published openly on its data portal. <a className="lnk" href="https://carbonmapper.org/articles/carbon-mapper-data-from-tanager1-satellite-reveals-methane-and-co2-super-emitters" target="_blank" rel="noopener noreferrer">Read →</a></p>
            </div>
            <div className="case">
              <div className="who">GHGSAT · GLOBAL · JERVIS ET AL., SCIENCE 2025</div>
              <p><b>Facility-level global mapping</b>: coal mines emit persistently (detected on ~half of clear overpasses) while oil & gas leak intermittently. <a className="lnk" href="https://www.science.org/doi/10.1126/science.adv3183" target="_blank" rel="noopener noreferrer">Read →</a></p>
            </div>
          </>
        ) : (
          <>
            <div className="case">
              <div className="who">TROPOMI · AUSTRALIA · SADAVARTE ET AL., 2021</div>
              <p><b>Six Bowen Basin coal mines quantified from TROPOMI alone</b>, with Hail Creek far above reported levels. <a className="lnk" href="https://pubs.acs.org/doi/10.1021/acs.est.1c03976" target="_blank" rel="noopener noreferrer">Read →</a></p>
            </div>
            <div className="case">
              <div className="who">TROPOMI · CHINA · SHANXI PROVINCE</div>
              <p><b>High-resolution regional inversion</b> put Shanxi's coal mine methane at the upper bound of bottom-up inventories — the reported-vs-satellite comparison at provincial scale. <a className="lnk" href="https://www.sciencedirect.com/science/article/pii/S2589004223024525" target="_blank" rel="noopener noreferrer">Read →</a></p>
            </div>
            <div className="case">
              <div className="who">ANALYTICS · GLOBAL · EMBER</div>
              <p><b>Global Coal Mine Methane Review</b>: Global Coal Mine Tracker assets combined with satellite studies; argues systematic under-reporting in national inventories. <a className="lnk" href="https://ember-energy.org/latest-insights/global-coal-mine-methane-review-2026/" target="_blank" rel="noopener noreferrer">Read →</a></p>
            </div>
          </>
        )}
      </Acc>
    </section>
  );
}

export default function SatellitePlaybookV2() {
  const [f, setF] = useState({});
  const [sel, setSel] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [pickMode, setPickMode] = useState(false);
  const [tryCaseKey, setTryCaseKey] = useState(null);
  const tryCase = tryCaseKey ? TRYME_CASES.find((c) => c.key === tryCaseKey) : null;
  React.useEffect(() => { if (!f.objective || f.objective === "inventory") setPickMode(false); }, [f]);
  const [stage, setStage] = useState("intro");
  const [ck, setCk] = useState(new Set());
  const toggle = (id) => setCk((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  /* ——— guided tour ——— */
  const [tour, setTour] = useState(-1);
  const [dbgOn, setDbgOn] = useState(typeof location !== "undefined" && /tourdebug/.test(location.hash));
  const [dbgTick, setDbgTick] = useState(0);
  React.useEffect(() => {
    window.__EMB_DBG = window.__EMB_DBG || {};
    window.__EMB_DBG.tick = () => setDbgTick((t) => t + 1);
    return () => { if (window.__EMB_DBG) window.__EMB_DBG.tick = null; };
  }, []);
  /* mobile: tapping outside the open filter drawer/sheet closes it */
  React.useEffect(() => {
    if (!drawer) return;
    const h = (e) => {
      if (window.innerWidth > 840) return;
      const t = e.target;
      if (t && t.closest && (t.closest(".filters") || t.closest(".fab") || t.closest(".ftoggle")
          || t.closest(".tour-tip") || t.closest(".tour-center"))) return;
      setDrawer(false);
    };
    document.addEventListener("click", h, true);
    return () => document.removeEventListener("click", h, true);
  }, [drawer]);
  const dbgTaps = React.useRef([]);
  React.useEffect(() => {
    const h = (e) => { if (e.target && e.target.closest && (e.target.closest(".tm-head") || e.target.closest(".cnt"))) dbgTap(); };
    document.addEventListener("click", h, true);
    return () => document.removeEventListener("click", h, true);
  }, []);
  const dbgTap = () => {
    const now = Date.now();
    dbgTaps.current = dbgTaps.current.filter((t) => now - t < 1500).concat(now);
    if (dbgTaps.current.length >= 3) { dbgTaps.current = []; setDbgOn((v) => !v); }
  };
  /* Embedded mode: track the visitor's visible band of the tall frame via
     iframe-resizer's child API, exposing it as CSS vars for overlay placement. */
  React.useEffect(() => {
    if (typeof window === "undefined" || window.self === window.top) return;
    let stop = false, unbind = null;
    const root = document.documentElement;
    const apply = (d) => {
      try {
        window.__EMB_DBG = window.__EMB_DBG || {}; window.__EMB_DBG.payload = d;
        let ifr = (d && d.iframe) || {}; let vp = (d && d.viewport) || {};
        /* tolerate flat / v4-style payloads */
        if (d && !d.viewport && d.clientHeight != null && d.scrollTop != null) {
          vp = { height: d.clientHeight != null ? d.clientHeight : d.windowHeight, pageTop: d.scrollTop };
          ifr = { y: d.offsetTop != null ? d.offsetTop : d.iframeTop };
        }
        const vh = (vp.height != null ? vp.height : vp.clientHeight) || 640;
        const pageTop = (vp.pageTop != null ? vp.pageTop : (vp.scrollTop != null ? vp.scrollTop : vp.y)) || 0;
        const ifTop = (ifr.y != null ? ifr.y : (ifr.top != null ? ifr.top : (ifr.offsetTop != null ? ifr.offsetTop : 0))) || 0;
        const sh = root.scrollHeight || 1e9; /* no-layout engines report 0 */
        if (!(vh >= 200 && vh <= 2200) || !isFinite(pageTop) || !isFinite(ifTop)) {
          window.__EMB_DBG.note = "payload rejected (implausible): vh=" + vh + " pageTop=" + pageTop + " ifTop=" + ifTop;
          if (window.__EMB_DBG.tick) window.__EMB_DBG.tick();
          return;
        }
        window.__EMB_DBG.note = "";
        const maxTop = Math.max(0, sh - vh);
        const top = Math.max(0, Math.min(pageTop - ifTop, maxTop));
        root.style.setProperty("--emb-top", Math.round(top) + "px");
        root.style.setProperty("--emb-vh", Math.round(Math.min(vh, sh)) + "px");
        window.__EMB_DBG.vars = { top: Math.round(top), vh: Math.round(Math.min(vh, sh)), pageTop: pageTop, ifTop: ifTop, sh: sh };
        if (window.__EMB_DBG.tick) window.__EMB_DBG.tick();
      } catch (e) {}
    };
    const hook = () => {
      if (stop) return;
      const pIF = window.parentIFrame;
      if (pIF && pIF.getParentProps) { try { unbind = pIF.getParentProps(apply); } catch (e) {} }
      else setTimeout(hook, 300);
    };
    hook();
    return () => { stop = true; if (typeof unbind === "function") { try { unbind(); } catch (e) {} } };
  }, []);
  const [spot, setSpot] = useState(null);
  const savedRef = React.useRef(null);

  const TOUR = [
    { target: null, title: "Welcome to the Satellite Playbook",
      text: <>A 60-second tour of how this works: <b>one decision, then everything else is assembled for you</b> — with Ember’s coal mine methane team one click away via <b>Let’s collaborate</b>. You can leave the tour at any point.</>,
      setup: () => { setStage("explore"); setSel(null); setF({}); setDrawer(false); } },
    { target: "#fg-objective", title: "1 · Your only real decision",
      text: <>Everything hangs on the <b>Objective</b>. Screening or monitoring routes you to point-source imagers; comparing reported vs satellite routes you to area mappers. The other filters add guidance, not complexity.</>,
      setup: () => { setStage("explore"); setSel(null); setF({}); if (window.innerWidth <= 840) setDrawer(true); } },
    { target: "#tiles-grid", title: "2 · Instruments respond instantly",
      text: <>We've selected <b>Monitor & quantify known assets</b> for you — the six point-source imagers stay sharp while the two area mappers blur out: everything remains visible, fit is shown by focus. <b>Tanager-1</b> (open plume data) is the first pick.</>,
      setup: () => { setDrawer(false); setF({ objective: "monitor" }); setSel(null); } },
    { target: "#tile-tanager", title: "3 · Every tile opens a spec card",
      text: <>Click any tile for resolution, revisit, detection threshold, access route — and a direct <b>"Get the data"</b> link to the mission's portal.</>,
      setup: () => { setSel(null); } },
    { target: ".modal", title: "4 · The detail modal",
      text: <>This is where most quick visitors get their answer: specs at a glance and one click to the data portal.</>,
      setup: () => { setSel(SENSORS.find((x) => x.id === "tanager")); } },
    { target: ".banner", title: "5 · The tool warns you about your region",
      text: <>We've now also selected <b>Canada / North Europe</b> — notice the warning banner, and that <b>EMIT has blurred out</b> in the grid: its ISS orbit ends at ±52° latitude.</>,
      setup: () => { setSel(null); setF({ objective: "monitor", location: "highlat" }); } },
    { target: "#nextcard", title: "6 · Stop here — or do the work",
      text: <>Many users leave with an instrument and a data link, and that's fine. If you're doing the analysis yourself, this card takes you to <b>stage two</b>.</>,
      setup: () => { setSel(null); } },
    { target: ".wf", title: "7 · Attribution workflow — no more decisions",
      text: <>Stage two assembles the full method for your path: <b>get the data → attribute plumes to mines → quantify → communicate</b>, with tickable checklists and linked precedent studies. One step open at a time.</>,
      setup: () => { setStage("work"); } },
    { target: "#cta-collab", title: "8 · Let's collaborate",
      text: <>Satellite findings get stronger with collaboration. The <b>Let's collaborate</b> button connects you to <b>Ember's CMM team</b> for guidance, review, or a joint investigation — you'll find it beneath the satellite missions, and it reappears at the publishing step of the workflow.</>,
      setup: () => { setStage("explore"); setSel(null); } },
  ];

  const startTour = () => {
    savedRef.current = { f, stage, sel };
    setTour(0);
  };
  const endTour = () => {
    const sv = savedRef.current;
    if (sv) { setF(sv.f); setStage(sv.stage); setSel(sv.sel); }
    setTour(-1); setSpot(null);
  };

  React.useEffect(() => {
    if (tour < 0) return;
    const step = TOUR[tour];
    step.setup && step.setup();
    const emb = typeof window !== "undefined" && window.self !== window.top;
    if (!step.target) {
      setSpot(null);
      if (emb && window.parentIFrame && window.parentIFrame.scrollToOffset) {
        try { window.parentIFrame.scrollToOffset(0, 0); } catch (e) {}
      }
      return;
    }
    let cancelled = false, raf = 0, frames = 0, stable = 0, last = null, lastY = null, panned = false, nudges = 0;
    const aim = (r) => {
      if (!emb) return;
      const pIF = window.parentIFrame;
      if (!pIF || !pIF.scrollToOffset) return;
      const vh = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--emb-vh")) || 560;
      const sh = document.documentElement.scrollHeight || 1e9;
      let y = r.top + (window.scrollY || 0) - Math.max(240, Math.round(vh * 0.5));
      y = Math.max(0, Math.min(Math.round(y), Math.max(0, sh - vh)));
      if (lastY !== null && Math.abs(y - lastY) < 24) return;
      lastY = y;
      if (window.__EMB_DBG) window.__EMB_DBG.lastY = y;
      try { pIF.scrollToOffset(0, y); } catch (e) {}
    };
    const measure = () => {
      if (cancelled) return;
      const el = document.querySelector(step.target);
      frames++;
      if (!el) {
        if (frames < 60) { raf = requestAnimationFrame(measure); return; }
        setSpot(null); return;
      }
      if (!panned && !emb) { panned = true; try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch {} }
      if (frames < 22) { raf = requestAnimationFrame(measure); return; } // let setup + scroll begin settling
      const r = el.getBoundingClientRect();
      const sig = Math.round(r.top) + ":" + Math.round(r.left) + ":" + Math.round(r.width) + ":" + Math.round(r.height);
      if (sig !== last) {
        last = sig; stable = 0;
        setSpot({ top: r.top - 6, left: r.left - 6, width: r.width + 12, height: r.height + 12 });
        aim(r);
        if (!emb && nudges < 3 && frames > 26 && (r.top < 60 || r.bottom > window.innerHeight - 60)) {
          nudges++; try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {}
        }
      } else stable++;
      /* keep tracking until the layout has been still for ~8 frames (or ~1.8s cap),
         so setup-triggered relayouts (collapsing panels, blur transitions) can't
         strand the highlight or the host scroll at a pre-settle position */
      if (stable < 8 && frames < 110) raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    return () => { cancelled = true; cancelAnimationFrame(raf); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tour]);

  const obj = f.objective;
  const inventory = obj === "inventory";

  const setFilter = (id, v) => {
    const next = { ...f, [id]: f[id] === v ? undefined : v };
    if (id === "objective") {
      if (v === "inventory") { next.mineType = undefined; next.location = undefined; }
      else { next.country = undefined; }
    }
    setF(next);
  };
  const clearAll = () => setF({});

  const recommended = useMemo(() => {
    if (!obj) return SENSORS;
    if (inventory) return SENSORS.filter((s) => s.id === "tropomi" || s.id === "methanesat");
    return SENSORS.filter((s) => s.id !== "tropomi" && s.id !== "methanesat");
  }, [obj, inventory]);

  const tiles = SENSORS; // always show every mission; fit is communicated by blurring
  const isRec = (x) => recommended.includes(x);

  const warnFor = (s) => {
    if (f.location === "highlat" && s.id === "emit") return "±52° coverage limit";
    return null;
  };

  const banners = [];
  if (f.mineType === "opencut")
    banners.push(<span key="oc"><b>Open-cut mines emit diffusely</b> across the whole pit — per-pixel enhancements are weak even when totals are large. Area mappers (TROPOMI, MethaneSAT archive) constrain mine-level totals better; see the Hail Creek precedent.</span>);
  if (f.location === "highlat")
    banners.push(<span key="hl"><b>High latitudes:</b> EMIT's ISS orbit only covers ±52°, and low winter sun degrades all SWIR retrievals — plan around spring–autumn overpasses.</span>);
  if (f.location === "tropics")
    banners.push(<span key="tr"><b>Tropical regions:</b> persistent cloud sharply reduces usable overpasses. Budget for far more scenes than detections and favour taskable imagers that can retry.</span>);

  const activeCount = Object.values(f).filter(Boolean).length;

  return (
    <div data-build={BUILD} className={"v2-root" + ((typeof window !== "undefined" && window.self !== window.top) ? " emb" : "")}>
      <style>{css}</style>


      {stage === "intro" && <HeroMap onEnter={() => setStage("explore")} onOpenCase={(k) => setTryCaseKey(k)} />}

      {stage === "work" && (
        <Workflow
          launchTryMe={(c) => setTryCaseKey(c.key)}
          f={f} ck={ck} toggle={toggle}
          back={() => { setStage("explore"); window.scrollTo({ top: 0 }); }}
          labels={FILTERS.flatMap((g) => {
            const v = f[g.id];
            const o = v && g.opts.find((x) => x.v === v);
            return o ? [o.t] : [];
          })}
        />
      )}

      {stage === "explore" && (
      <div className="shell">
        {/* ——— left filter rail ——— */}
        <aside className={"filters" + (drawer ? " open" : "")} aria-label="Filters">
          <button className="ftoggle" onClick={() => setDrawer(!drawer)} aria-expanded={drawer}>
            <span>{activeCount > 0 ? `Filters (${activeCount})` : "Filters"}</span>
            <span aria-hidden="true">{drawer ? "\u25B4 hide" : "\u25BE"}</span>
          </button>
          <div className="rail-brand" onClick={() => setStage("intro")} title="Back to start"><span className="rail-back">{"\u2190"} Back to start</span></div>
          <button className="tourbtn rail-tour" onClick={startTour}><span className="tri" aria-hidden="true" />Take a tour</button>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: ".16em", color: "var(--faint)" }}>FILTERS</span>
            {activeCount > 0 && <button className="fclear" onClick={clearAll}>Reset ({activeCount})</button>}
          </div>
          {FILTERS.map((g) => {
            const disabled = inventory && g.id === "mineType";
            if (inventory && g.id === "location") {
              return (
                <div key="country" className="fgroup">
                  <h4>Country<span className="ln" /></h4>
                  <select className="fselect" value={f.country || ""}
                    onChange={(e) => setF({ ...f, country: e.target.value || undefined })}
                    aria-label="Select a country to compare">
                    <option value="">World — all countries</option>
                    <optgroup label="Major coal producers">
                      {COAL_DATA.filter((d) => d.major).slice().sort((a, b) => b.sat - a.sat).map((d) => <option key={d.iso} value={d.iso}>{d.c}</option>)}
                    </optgroup>
                    <optgroup label="Other countries">
                      {COAL_DATA.filter((d) => !d.major).slice().sort((a, b) => a.c.localeCompare(b.c)).map((d) => <option key={d.iso} value={d.iso}>{d.c}</option>)}
                    </optgroup>
                  </select>
                  <div className="fnote">World totals shown by default; pick a country to compare its own reported and satellite figures.</div>
                </div>
              );
            }
            return (
              <div key={g.id} id={"fg-" + g.id} className={"fgroup" + (disabled ? " disabled" : "")}>
                <h4>{g.label}<span className="ln" /></h4>
                {g.opts.map((o) => (
                  <div key={o.v}
                    className={"fopt" + (f[g.id] === o.v ? " on" : "")}
                    onClick={() => setFilter(g.id, o.v)}
                    role="radio" aria-checked={f[g.id] === o.v} tabIndex={0}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFilter(g.id, o.v); } }}>
                    <span className="radio" /><span className="lb">{o.t}</span>
                  </div>
                ))}
                {disabled && <div className="fnote">Not applicable to national comparisons.</div>}
              </div>
            );
          })}
        </aside>

        {/* ——— result grid ——— */}
        <main className="results">
          {!inventory && <RegionMap f={f}
            showCases={!!obj && !inventory}
            pickMode={pickMode}
            onPick={(c) => { setPickMode(false); setTryCaseKey(c.key); }}
            onCancelPick={() => setPickMode(false)} />}

          {banners.map((b, i) => (
            <div className="banner" key={i}>
              <span className="ic">⚠</span><span>{b}</span>
            </div>
          ))}

          {inventory && (() => {
            const d = (f.country && COAL_DATA.find((x) => x.iso === f.country)) || WORLD_CMP;
            return <><CoalCompare d={d} /><RelatedStudies /></>;
          })()}

          {obj && !inventory && (
            <div className="nextcard" id="nextcard">
              <div>
                <h3 className="disp">Ready to do the work?</h3>
                <p>Two ways in: walk through a <b>hands-on example</b> on a real plume, or go straight to the <b>methodology</b> — data, attribution, quantification, communication.</p>
              </div>
              <div className="nextbtns">
                <button className="nextbtn alt" onClick={() => {
                  setPickMode(true);
                  const el = document.querySelector(".rmap");
                  if (el) { try { el.scrollIntoView({ block: "start", behavior: "smooth" }); } catch {} }
                }}>▸ Try me — pick a plume</button>
                <button className="nextbtn" onClick={() => { setStage("work"); window.scrollTo({ top: 0 }); }}>
                  Continue to the workflow →
                </button>
              </div>
            </div>
          )}
        </main>

        {/* ——— right mission rail ——— */}
        <aside className="mrail" aria-label="Satellite missions">
          <div className="mrail-head">
            <span className="disp">Satellite missions</span>
          </div>
          <div className="mrail-sub">
            {!obj && <>Pick an <b>objective</b> — fit is shown by focus.</>}
            {obj && !inventory && <>Point-source imagers fit; area mappers blur.</>}
            {obj && inventory && <>Area mappers fit national comparison.</>}
          </div>
          <div className="mcards" id="tiles-grid">
            {tiles.map((s) => {
              const warn = warnFor(s);
              const blurred = (obj && !isRec(s)) || (f.location === "highlat" && s.id === "emit");
              return (
                <div key={s.id} id={"tile-" + s.id} className={"mcard" + (blurred ? " blurred" : "")}
                  onClick={() => setSel(s)} role="button" tabIndex={0}
                  onKeyDown={(e) => { if (e.key === "Enter") setSel(s); }}>
                  <span className="mc-glyph"><Glyph kind={s.glyph} size={22} /></span>
                  <span className="mc-txt">
                    <span className="mc-name">{s.name}</span>
                    <span className="mc-role">{s.role}</span>
                  </span>
                  <span className="mc-pills">
                    {obj && !inventory && s.id === "tanager" && <span className="pill start">start here</span>}
                    {warn && <span className="pill warn">{warn}</span>}
                    <span className={"pill " + (s.access === "open" ? "open" : s.access === "ondemand" ? "ondemand" : "commercial")}>
                      {s.access === "open" ? "open data" : s.access === "ondemand" ? "on-demand" : "commercial"}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
          <div className="collab-card">
            <div className="cc-t">Investigating coal mine methane?</div>
            <div className="cc-x">Ember's coal mine methane team works with analysts, journalists and regulators — from reviewing a single plume attribution to a joint investigation of a whole region.</div>
            <a className={"cta cc-btn" + (tour === TOUR.length - 1 ? " pulse" : "")} id="cta-collab" href="https://ember-energy.org/focus-areas/coal-mine-methane/" target="_blank" rel="noopener noreferrer">Let's collaborate
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M5 12h14M13 5l7 7-7 7" /></svg></a>
          </div>
        </aside>
      </div>
      )}

      {dbgOn && (() => {
        const D = window.__EMB_DBG || {};
        const st = tour >= 0 ? TOUR[tour] : null;
        let rect = null;
        if (st && st.target) { const el = document.querySelector(st.target); if (el) { const r = el.getBoundingClientRect(); rect = Math.round(r.top) + "," + Math.round(r.left) + " " + Math.round(r.width) + "x" + Math.round(r.height); } }
        return (
          <div style={{ position: "absolute", top: "calc(var(--emb-top, 0px) + 4px)", right: 4, zIndex: 300,
            background: "rgba(0,0,0,.85)", color: "#13CE74", fontSize: 9, lineHeight: 1.5, padding: "6px 8px",
            maxWidth: "86vw", wordBreak: "break-all", pointerEvents: "none", fontFamily: "monospace" }}>
            <div>step {tour} target {st && st.target} rect {rect || "n/a"} scrollY→{D.lastY != null ? D.lastY : "–"}</div>
            <div>tm-map {(() => { const m = document.querySelector(".tm-map"); if (!m) return "closed"; const r = m.getBoundingClientRect(); return Math.round(r.width) + "x" + Math.round(r.height) + " @" + Math.round(r.top); })()}</div>
            <div>vars {D.vars ? JSON.stringify(D.vars) : "none (parentIFrame not hooked)"}{D.note ? " | " + D.note : ""}</div>
            <div>payload {D.payload ? JSON.stringify(D.payload).slice(0, 260) : "none"}</div>
          </div>
        );
      })()}
      {stage === "explore" && <button className="fab" onClick={() => setDrawer(!drawer)}>
        {drawer ? "Close filters" : `Filters${activeCount ? " · " + activeCount : ""}`}
      </button>}

      {/* ——— detail modal ——— */}
      {sel && (
        <div className="ovl" onClick={() => setSel(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={sel.name}>
            <button className="x" onClick={() => setSel(null)} aria-label="Close">✕</button>
            <div className="mhead">
              <div className="glyph"><Glyph kind={sel.glyph} size={50} /></div>
              <div>
                <h3>{sel.name}{sel.sub ? <span style={{ color: "var(--faint)", fontWeight: 400 }}> · {sel.sub}</span> : null}</h3>
                <div className="ag">{sel.agency} · {sel.role}</div>
              </div>
            </div>
            <dl className="mspec">
              <dt>RESOLUTION</dt><dd><b>{sel.res}</b></dd>
              <dt>REVISIT</dt><dd>{sel.revisit}</dd>
              <dt>DETECTION</dt><dd>{sel.threshold}</dd>
              <dt>ACCESS</dt><dd>{sel.portal}</dd>
            </dl>
            <p className="mnote">{sel.note}</p>
            {f.location === "highlat" && sel.id === "emit" && (
              <div className="mwarn"><span>⚠</span><span>Your location filter: EMIT's ISS orbit ends at ±52° latitude — much of Russia's northern coalfields fall outside its coverage.</span></div>
            )}
            <div className="mport">
              <h5>Get the data</h5>
              <a className="lnk" href={sel.url} target="_blank" rel="noopener noreferrer">{sel.url.replace("https://", "")}</a>
            </div>
          </div>
        </div>
      )}

      {/* ——— try-me overlay (opened from map pick or workflow) ——— */}
      {tryCase && <TryMe key={tryCase.key} tryCase={tryCase}
        onSwitch={(k) => setTryCaseKey(k)} onClose={() => setTryCaseKey(null)} />}

      {/* ——— guided tour overlay ——— */}
      {tour >= 0 && (
        <>
          <div className="tour-block" onClick={() => {}} />
          {TOUR[tour].target === null ? (
            <div className="tour-center">
              <div className="tour-tip" style={{ position: "static", width: "min(400px, 100%)" }}>
                <h4 className="disp">{TOUR[tour].title}</h4>
                <p>{TOUR[tour].text}</p>
                <div className="tour-nav">
                  <span className="cnt" onClick={dbgTap} style={{ pointerEvents: "auto", cursor: "default" }}>INTRO</span>
                  <button className="sk" onClick={endTour}>Skip</button>
                  <button className="nx" onClick={() => setTour(tour + 1)}>Start →</button>
                </div>
              </div>
            </div>
          ) : (
            <>
              {spot && <div className="tour-spot" style={{ top: spot.top, left: spot.left, width: spot.width, height: spot.height }} />}
              {spot && (
                <div className="tour-tip" style={{
                  top: spot.top + spot.height + 14 + 260 < window.innerHeight
                    ? spot.top + spot.height + 14
                    : Math.max(14, spot.top - 220),
                  left: Math.min(Math.max(14, spot.left), window.innerWidth - 360),
                }}>
                  <h4 className="disp">{TOUR[tour].title}</h4>
                  <p>{TOUR[tour].text}</p>
                  <div className="tour-nav">
                    <span className="cnt">{tour} / {TOUR.length - 1}</span>
                    <button className="sk" onClick={endTour}>End tour</button>
                    {tour > 0 && <button className="bk" onClick={() => setTour(tour - 1)}>Back</button>}
                    {tour < TOUR.length - 1
                      ? <button className="nx" onClick={() => setTour(tour + 1)}>Next</button>
                      : <button className="nx" onClick={endTour}>Finish ✓</button>}
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
