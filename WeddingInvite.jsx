"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const GLOBAL_STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@200;300;400&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --teal-deep:   #1a5c6b;
    --teal-mid:    #2a7d8e;
    --teal-light:  #5ba8b5;
    --teal-pale:   #c8e6eb;
    --teal-ghost:  #eaf5f7;
    --gold:        #c9a96e;
    --gold-light:  #e8d5b0;
    --sand:        #f7f3ed;
    --sand-dark:   #ede7dc;
    --ink:         #1c2b30;
    --ink-muted:   #4a6068;
    --white:       #ffffff;
    --neu-bg:      #eef2f4;
    --neu-s1:      #cad3d6;
    --neu-s2:      #ffffff;
  }

  html { scroll-behavior: smooth; }
  body {
    font-family: 'Jost', sans-serif;
    background: var(--sand);
    color: var(--ink);
    overflow-x: hidden;
  }

  @keyframes fade-up {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes bloom {
    0%   { opacity: 0; transform: rotate(var(--r,0deg)) scaleY(0); }
    40%  { opacity: 1; transform: rotate(var(--r,0deg)) scaleY(1.1); }
    100% { opacity: 1; transform: rotate(var(--r,0deg)) scaleY(1); }
  }
  @keyframes orb-a {
    0%,100% { transform: translate(0,0) scale(1); }
    33%     { transform: translate(22px,-30px) scale(1.06); }
    66%     { transform: translate(-16px,14px) scale(0.96); }
  }
  @keyframes orb-b {
    0%,100% { transform: translate(0,0) scale(1); }
    40%     { transform: translate(-28px,18px) scale(1.04); }
    70%     { transform: translate(14px,-22px) scale(0.97); }
  }
  @keyframes orb-c {
    0%,100% { transform: translate(0,0) rotate(0deg); }
    50%     { transform: translate(10px,-16px) rotate(8deg); }
  }
  @keyframes scroll-pulse {
    0%,100% { transform: scaleY(1); opacity: 0.5; }
    50%     { transform: scaleY(1.45); opacity: 1; }
  }
  @keyframes ring-spin { to { transform: translateX(-50%) rotate(360deg); } }
  @keyframes ring-spin-rev { to { transform: translateX(-50%) rotate(-360deg); } }
  @keyframes glow-pulse {
    0%,100% { box-shadow: 0 0 20px rgba(91,168,181,0.25), inset 0 1px 0 rgba(255,255,255,0.15); }
    50%     { box-shadow: 0 0 42px rgba(91,168,181,0.48), inset 0 1px 0 rgba(255,255,255,0.22); }
  }

  /* ── Loader ── */
  #loader {
    position: fixed; inset: 0; z-index: 1000;
    background: var(--sand);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    transition: opacity 0.9s ease, visibility 0.9s ease;
  }
  #loader.hidden { opacity: 0; visibility: hidden; }
  .petal {
    position: absolute; width: 28px; height: 44px;
    border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
    background: linear-gradient(160deg, var(--teal-pale), var(--teal-light));
    transform-origin: 50% 100%; opacity: 0;
    animation: bloom 2.4s ease forwards;
  }

  /* ── Hero ── */
  #hero {
    min-height: 100svh;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    position: relative; overflow: hidden;
    background: radial-gradient(ellipse at 55% 15%, var(--teal-ghost) 0%, var(--sand) 52%, var(--sand-dark) 100%);
    padding: 5rem clamp(1rem,5vw,3rem) 8rem;
  }
  .hero-sun {
    position: absolute; top: -10%; left: 50%;
    transform: translateX(-50%);
    width: clamp(200px,40vw,360px);
    height: clamp(200px,40vw,360px);
    opacity: 0.09;
  }
  .hero-waves {
    position: absolute; bottom: 0; left: 0; right: 0;
    height: clamp(70px,14vw,130px); opacity: 0.16;
  }
  .hero-ring {
    position: absolute; top: 0; left: 50%;
    transform: translateX(-50%);
    width: clamp(300px,55vw,520px);
    height: clamp(300px,55vw,520px);
    border-radius: 50%;
    border: 1px solid rgba(91,168,181,0.18);
    animation: ring-spin 40s linear infinite;
    pointer-events: none;
  }
  .hero-ring::before {
    content: '';
    position: absolute; top: 12%; left: -4px;
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--gold); box-shadow: 0 0 12px var(--gold);
  }
  .hero-ring-2 {
    position: absolute; top: 4%; left: 50%;
    transform: translateX(-50%);
    width: clamp(200px,37vw,360px);
    height: clamp(200px,37vw,360px);
    border-radius: 50%;
    border: 1px solid rgba(201,169,110,0.12);
    animation: ring-spin-rev 28s linear infinite;
    pointer-events: none;
  }
  .hero-ring-2::before {
    content: '';
    position: absolute; bottom: 8%; right: -4px;
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--teal-light); box-shadow: 0 0 10px var(--teal-light);
  }
  .hero-content { position: relative; z-index: 2; text-align: center; }
  .hero-eyebrow {
    font-size: clamp(0.52rem,1.4vw,0.68rem); font-weight: 200;
    letter-spacing: 0.7em; color: var(--teal-light);
    margin-bottom: clamp(1rem,2.5vw,1.5rem);
    opacity: 0; animation: fade-up 1s 0.2s ease forwards;
  }
  .hero-names {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2.6rem,9vw,6.5rem); font-weight: 300;
    letter-spacing: 0.1em; color: var(--teal-deep);
    line-height: 1;
    opacity: 0; animation: fade-up 1.3s 0.4s ease forwards;
  }
  .hero-amp {
    font-size: 0.55em; font-style: italic;
    color: var(--gold); margin: 0 0.3em; font-weight: 300;
  }
  .hero-ornament {
    display: flex; align-items: center;
    gap: 1rem; justify-content: center;
    margin: clamp(1.2rem,2.5vw,1.8rem) auto;
    opacity: 0; animation: fade-up 1s 0.8s ease forwards;
  }
  .hero-orn-line  { height:1px; width:clamp(28px,5vw,56px); background:linear-gradient(90deg,transparent,var(--gold)); }
  .hero-orn-line-r{ height:1px; width:clamp(28px,5vw,56px); background:linear-gradient(90deg,var(--gold),transparent); }
  .hero-orn-dia   { width:7px; height:7px; background:var(--gold); transform:rotate(45deg); }
  .hero-date {
    font-size: clamp(0.58rem,1.5vw,0.76rem); font-weight: 200;
    letter-spacing: 0.6em; color: var(--teal-mid);
    opacity: 0; animation: fade-up 1s 1.1s ease forwards;
  }
  .hero-scroll {
    position: absolute; bottom: 2.2rem; left: 50%; transform: translateX(-50%);
    display: flex; flex-direction: column; align-items: center; gap: 6px;
    font-size: 0.56rem; font-weight: 200;
    letter-spacing: 0.5em; color: var(--teal-light);
    opacity: 0; animation: fade-up 1s 1.7s ease forwards;
    white-space: nowrap; z-index: 2;
  }
  .scroll-line {
    width: 1px; height: 36px;
    background: linear-gradient(to bottom, var(--teal-light), transparent);
    animation: scroll-pulse 2.2s ease-in-out infinite;
  }
  .orb {
    position: absolute; border-radius: 50%; pointer-events: none; will-change: transform;
  }
  .orb-1 {
    width: clamp(120px,22vw,220px); height: clamp(120px,22vw,220px);
    top: 15%; right: 5%;
    background: radial-gradient(circle at 35% 35%, rgba(91,168,181,0.18), rgba(26,92,107,0.04));
    border: 1px solid rgba(91,168,181,0.14);
    animation: orb-a 14s ease-in-out infinite;
  }
  .orb-2 {
    width: clamp(80px,14vw,150px); height: clamp(80px,14vw,150px);
    bottom: 20%; left: 4%;
    background: radial-gradient(circle at 40% 40%, rgba(201,169,110,0.12), transparent);
    border: 1px solid rgba(201,169,110,0.1);
    animation: orb-b 18s ease-in-out infinite;
  }
  .orb-3 {
    width: clamp(50px,8vw,90px); height: clamp(50px,8vw,90px);
    top: 55%; right: 12%;
    background: radial-gradient(circle at 50% 50%, rgba(91,168,181,0.1), transparent);
    border: 1px solid rgba(91,168,181,0.08);
    animation: orb-c 11s ease-in-out infinite;
  }
  .wave-sep { width: 100%; overflow: hidden; line-height: 0; display: block; }
  .ws {
    padding: clamp(3.5rem,8vw,7rem) clamp(1rem,5vw,2.5rem);
    width: 100%;
  }
  .wi { max-width: 900px; margin: 0 auto; }
  .section-label {
    font-size: 0.6rem; font-weight: 300;
    letter-spacing: 0.65em; color: var(--teal-light);
    text-align: center; text-transform: uppercase;
    margin-bottom: 0.6rem;
  }
  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(2rem,5vw,3rem); font-weight: 300;
    color: var(--teal-deep); text-align: center;
    letter-spacing: 0.06em;
    margin-bottom: clamp(2.5rem,5vw,4.5rem);
    line-height: 1.1;
  }
  .ornament-row {
    display: flex; align-items: center;
    gap: 0.8rem; justify-content: center; margin-bottom: 0.5rem;
  }
  .orn-line  { height:1px; width:34px; background:linear-gradient(90deg,transparent,var(--gold)); }
  .orn-line-r{ height:1px; width:34px; background:linear-gradient(90deg,var(--gold),transparent); }
  .orn-dia   { width:5px; height:5px; background:var(--gold); transform:rotate(45deg); }
  .families-grid {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    gap: clamp(0.8rem,2.5vw,2rem);
    align-items: center;
  }
  .family-card {
    background: var(--neu-bg);
    border-radius: 28px;
    padding: clamp(1.8rem,3.5vw,2.5rem) clamp(1.4rem,3vw,2.2rem);
    box-shadow: 10px 10px 28px var(--neu-s1), -10px -10px 28px var(--neu-s2);
    text-align: center; position: relative; overflow: hidden;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
  }
  .family-card:hover {
    transform: translateY(-8px);
    box-shadow: 14px 20px 38px var(--neu-s1), -8px -8px 22px var(--neu-s2);
  }
  .family-card::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--teal-pale), var(--gold), var(--teal-light));
  }
  .family-card::after {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% -10%, rgba(200,230,235,0.35), transparent 60%);
    pointer-events: none;
  }
  .family-divider {
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 0.8rem;
  }
  .family-div-line {
    width: 1px; height: 70px;
    background: linear-gradient(to bottom, transparent, var(--teal-pale), transparent);
  }
  .family-div-text {
    font-family: 'Cormorant Garamond', serif;
    font-size: 1.5rem; font-weight: 300;
    font-style: italic; color: var(--teal-light);
  }
  .event-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: var(--neu-bg);
    border-radius: 28px; overflow: hidden;
    box-shadow: 12px 12px 32px var(--neu-s1), -12px -12px 32px var(--neu-s2);
  }
  .event-item {
    padding: clamp(1.8rem,3.5vw,2.8rem) clamp(0.8rem,2vw,1.2rem);
    text-align: center; position: relative;
  }
  .event-item:not(:last-child)::after {
    content: ''; position: absolute; right: 0; top: 18%; bottom: 18%;
    width: 1px;
    background: linear-gradient(to bottom, transparent, rgba(91,168,181,0.25), transparent);
  }
  .event-icon {
    width: 28px; height: 28px; margin: 0 auto 0.9rem;
    color: var(--teal-light);
  }
  .event-icon svg { width:100%; height:100%; stroke:var(--teal-light); fill:none; stroke-width:1.5; stroke-linecap:round; stroke-linejoin:round; }
  .event-label {
    font-size: 0.54rem; font-weight: 300;
    letter-spacing: 0.55em; color: var(--teal-light);
    text-transform: uppercase; margin-bottom: 0.6rem;
  }
  .event-value {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(0.95rem,2vw,1.2rem); font-weight: 300;
    color: var(--teal-deep); line-height: 1.5;
  }
  #countdown-section {
    background: linear-gradient(150deg, #0d3540 0%, var(--teal-deep) 45%, #2a7d8e 100%);
    position: relative; overflow: hidden;
    padding: clamp(4rem,8vw,7rem) clamp(1rem,5vw,3rem);
  }
  #countdown-section::before {
    content: ''; position: absolute; inset: 0;
    background:
      radial-gradient(ellipse at 15% 50%, rgba(91,168,181,0.18) 0%, transparent 55%),
      radial-gradient(ellipse at 85% 50%, rgba(201,169,110,0.1) 0%, transparent 55%);
    pointer-events: none;
  }
  .countdown-inner { max-width: 900px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
  .countdown-eyebrow {
    font-size: 0.6rem; font-weight: 200;
    letter-spacing: 0.65em; color: var(--teal-pale);
    text-transform: uppercase; margin-bottom: 0.6rem;
  }
  .countdown-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.8rem,4.5vw,3rem); font-weight: 300;
    color: white; letter-spacing: 0.1em;
    margin-bottom: clamp(2.5rem,5vw,4rem);
  }
  .countdown-grid {
    display: flex; justify-content: center;
    gap: clamp(0.5rem,2vw,1.8rem); flex-wrap: wrap;
    align-items: flex-start;
  }
  .cd-unit { display: flex; flex-direction: column; align-items: center; gap: 0.7rem; }
  .cd-box {
    width: clamp(62px,13vw,92px); height: clamp(62px,13vw,92px);
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.22);
    border-radius: clamp(14px,3vw,20px);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.5rem,5vw,2.5rem); font-weight: 300;
    color: white; letter-spacing: -0.02em;
    backdrop-filter: blur(10px);
    animation: glow-pulse 4s ease-in-out infinite;
    transition: transform 0.3s;
  }
  .cd-box:hover { transform: translateY(-4px) scale(1.05); }
  .cd-label {
    font-size: clamp(0.44rem,1.2vw,0.58rem); font-weight: 200;
    letter-spacing: 0.45em; color: rgba(200,230,235,0.8);
    text-transform: uppercase;
  }
  .cd-sep {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(1.5rem,4vw,2.4rem); font-weight: 300;
    color: rgba(255,255,255,0.25);
    padding-top: clamp(12px,2.5vw,18px);
  }
  .rsvp-outer { max-width: 540px; margin: 0 auto; }
  .rsvp-toggle {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 1rem; margin-bottom: 2rem;
  }
  .rsvp-btn {
    padding: 1rem 1.2rem; border-radius: 16px;
    background: var(--neu-bg);
    box-shadow: 6px 6px 14px var(--neu-s1), -6px -6px 14px var(--neu-s2);
    border: 2px solid transparent;
    font-family: 'Jost', sans-serif;
    font-size: 0.78rem; font-weight: 300; letter-spacing: 0.05em;
    color: var(--ink-muted); cursor: pointer;
    transition: all 0.28s ease; text-align: center;
  }
  .rsvp-btn:hover { transform: translateY(-3px); }
  .loc-grid {
    display: grid; grid-template-columns: repeat(2,1fr);
    gap: 1.5rem; max-width: 680px; margin: 0 auto;
  }
  .loc-card {
    display: flex; flex-direction: column; align-items: center; gap: 0.8rem;
    padding: clamp(1.5rem,3.5vw,2.4rem) clamp(1rem,3vw,1.8rem);
    border-radius: 26px; background: var(--neu-bg);
    box-shadow: 8px 8px 20px var(--neu-s1), -8px -8px 20px var(--neu-s2);
    text-decoration: none; color: inherit;
    transition: transform 0.28s ease, box-shadow 0.28s ease;
    position: relative; overflow: hidden;
  }
  .loc-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--teal-pale), var(--gold), var(--teal-light));
  }
  .loc-card:hover {
    transform: translateY(-6px);
    box-shadow: 12px 16px 32px var(--neu-s1), -8px -8px 20px var(--neu-s2);
  }
  .site-footer {
    background: linear-gradient(155deg, #0c3340 0%, var(--teal-deep) 55%, #1f6a7a 100%);
    padding: clamp(3.5rem,7vw,6rem) clamp(1rem,5vw,3rem);
    text-align: center; position: relative; overflow: hidden;
  }
  .site-footer::before {
    content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse at 50% 110%, rgba(91,168,181,0.18), transparent 65%);
    pointer-events: none;
  }
  .footer-inner { position: relative; z-index: 1; }
  #confetti-canvas { position: fixed; inset: 0; pointer-events: none; z-index: 999; }

  /* ══════════════ RESPONSIVE ══════════════ */
  @media (max-width: 740px) {
    .families-grid { grid-template-columns: 1fr; }
    .family-divider {
      flex-direction: row !important;
      gap: 1.5rem !important;
      padding: 0 0.5rem;
    }
    .family-div-line {
      width: 50px !important; height: 1px !important;
      background: linear-gradient(to right, transparent, var(--teal-pale), transparent) !important;
    }
    .event-grid { grid-template-columns: repeat(2,1fr) !important; }
    .event-item:nth-child(2)::after { display: none; }
    .event-item:nth-child(1), .event-item:nth-child(2) {
      border-bottom: 1px solid rgba(91,168,181,0.15);
    }
  }
  @media (max-width: 520px) {
    .rsvp-toggle { grid-template-columns: 1fr !important; }
    .loc-grid { grid-template-columns: 1fr !important; max-width: 400px; }
    .cd-sep { display: none; }
    .orb-1,.orb-2,.orb-3 { display: none; }
    .hero-ring,.hero-ring-2 { display: none; }
  }
  @media (max-width: 380px) {
    .event-grid { grid-template-columns: 1fr !important; }
    .event-item::after { display: none !important; }
    .event-item:nth-child(1),.event-item:nth-child(2),.event-item:nth-child(3) {
      border-bottom: 1px solid rgba(91,168,181,0.15) !important;
    }
  }
`;

/* ─────────────────────────────────────────────
   CONFETTI
───────────────────────────────────────────── */
function launchConfetti(canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ["#2a7d8e","#5ba8b5","#c8e6eb","#1a5c6b","#c9a96e","#e8d5b0","#f7f3ed"];
  const pieces = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width, y: -20 - Math.random() * 200,
    r: 3 + Math.random() * 7, d: 2 + Math.random() * 4,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.random() * 10 - 5, tiltAngle: 0,
    tiltAngleInc: 0.06 + Math.random() * 0.05,
  }));
  let frame, tick = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.ellipse(p.x + p.tilt, p.y, p.r * 0.5, p.r, (p.tiltAngle * Math.PI) / 180, 0, Math.PI * 2);
      ctx.fillStyle = p.color; ctx.fill();
    });
    pieces.forEach(p => {
      p.tiltAngle += p.tiltAngleInc;
      p.y += p.d + Math.sin(tick / 20) * 1.5;
      p.x += Math.sin(tick / 15) * 1.2;
      p.tilt = Math.sin(p.tiltAngle) * 12;
      if (p.y > canvas.height + 20) { p.y = -20; p.x = Math.random() * canvas.width; }
    });
    tick++;
    if (tick < 280) frame = requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
  return () => cancelAnimationFrame(frame);
}

/* ─────────────────────────────────────────────
   LOADER FLOWER
───────────────────────────────────────────── */
function HydrangeaLoader() {
  return (
    <div style={{ position:"relative", width:130, height:130 }}>
      {Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="petal" style={{
          position:"absolute", left:"50%", top:"10%", marginLeft:-14,
          transformOrigin:"14px 64px",
          transform:`rotate(${i * 45}deg)`,
          opacity:0,
          animation:`bloom 2.4s ${i * 0.18}s ease forwards`,
        }} />
      ))}
      <div style={{
        position:"absolute", left:"50%", top:"50%",
        transform:"translate(-50%,-50%)",
        width:20, height:20, borderRadius:"50%",
        background:"radial-gradient(circle, var(--gold), var(--teal-light))",
        opacity:0.85, boxShadow:"0 0 14px var(--gold)",
      }} />
    </div>
  );
}

/* ─────────────────────────────────────────────
   SUN SVG
───────────────────────────────────────────── */
function SunBg() {
  const rays = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * Math.PI * 2;
    const r1 = 72, r2 = i % 2 === 0 ? 136 : 108;
    return { x1:Math.cos(a)*r1+160, y1:Math.sin(a)*r1+160, x2:Math.cos(a)*r2+160, y2:Math.sin(a)*r2+160 };
  });
  return (
    <svg viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="hero-sun">
      {rays.map((r,i) => (
        <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2}
          stroke="var(--teal-mid)" strokeWidth="1.2" strokeLinecap="round" />
      ))}
      <circle cx="160" cy="160" r="58" stroke="var(--teal-mid)" strokeWidth="1.2" fill="none" />
      <circle cx="160" cy="160" r="44" stroke="rgba(201,169,110,0.4)" strokeWidth="0.8" fill="none" />
    </svg>
  );
}

/* ─────────────────────────────────────────────
   WAVES SVG
───────────────────────────────────────────── */
function WavesBg() {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="hero-waves">
      {[0, 18, 36].map((off, i) => (
        <path key={i}
          d={`M0,${58+off} C360,${18+off} 720,${86+off} 1080,${42+off} C1260,${22+off} 1370,${58+off} 1440,${48+off} L1440,120 L0,120 Z`}
          fill="var(--teal-light)" opacity={0.28 - i*0.07} />
      ))}
    </svg>
  );
}

/* ─────────────────────────────────────────────
   SECTION WAVE DIVIDER
───────────────────────────────────────────── */
function SectionWave({ fromColor, toColor }) {
  return (
    <div className="wave-sep" style={{ background: toColor }}>
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none"
        style={{ width:"100%", height:"clamp(28px,5vw,56px)", display:"block" }}>
        <path d="M0,28 C360,56 720,0 1080,38 C1260,54 1380,18 1440,28 L1440,0 L0,0 Z"
          fill={fromColor} />
      </svg>
    </div>
  );
}

/* ─────────────────────────────────────────────
   COUNTDOWN HOOK
───────────────────────────────────────────── */
function useCountdown(target) {
  const calc = () => {
    const diff = new Date(target) - new Date();
    if (diff <= 0) return { d:0, h:0, m:0, s:0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id); }, []);
  return t;
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function WeddingInvite() {
  const [loaded, setLoaded]     = useState(false);
  const [rsvp, setRsvp]         = useState(null);
  const [guests, setGuests]     = useState(2);
  const [submitted, setSubmitted] = useState(false);
  const canvasRef = useRef(null);
  const countdown = useCountdown("2026-05-09T12:15:00+05:30");

  useEffect(() => {
    const id = "wedding-global-style";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id; s.textContent = GLOBAL_STYLE;
      document.head.appendChild(s);
    }
  }, []);

  useEffect(() => { const t = setTimeout(() => setLoaded(true), 3400); return () => clearTimeout(t); }, []);

  const handleSubmit = useCallback(() => {
    if (!rsvp) return;
    launchConfetti(canvasRef.current);
    setSubmitted(true);
  }, [rsvp]);

  const pad = n => String(n).padStart(2, "0");

  return (
    <>
      <style>{`
        @keyframes bloom {
          0%   { opacity:0; transform:rotate(var(--r,0deg)) scaleY(0); }
          40%  { opacity:1; transform:rotate(var(--r,0deg)) scaleY(1.1); }
          100% { opacity:1; transform:rotate(var(--r,0deg)) scaleY(1); }
        }
        @keyframes fade-up {
          from { opacity:0; transform:translateY(18px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes scroll-pulse {
          0%,100% { transform:scaleY(1); opacity:0.5; }
          50%     { transform:scaleY(1.45); opacity:1; }
        }
        @keyframes ring-spin     { to { transform:translateX(-50%) rotate(360deg); } }
        @keyframes ring-spin-rev { to { transform:translateX(-50%) rotate(-360deg); } }
        @keyframes glow-pulse {
          0%,100% { box-shadow:0 0 20px rgba(91,168,181,.25),inset 0 1px 0 rgba(255,255,255,.15); }
          50%     { box-shadow:0 0 42px rgba(91,168,181,.48),inset 0 1px 0 rgba(255,255,255,.22); }
        }
        @keyframes orb-a {
          0%,100% { transform:translate(0,0) scale(1); }
          33% { transform:translate(22px,-30px) scale(1.06); }
          66% { transform:translate(-16px,14px) scale(0.96); }
        }
        @keyframes orb-b {
          0%,100% { transform:translate(0,0) scale(1); }
          40% { transform:translate(-28px,18px) scale(1.04); }
          70% { transform:translate(14px,-22px) scale(0.97); }
        }
        @keyframes orb-c {
          0%,100% { transform:translate(0,0) rotate(0deg); }
          50% { transform:translate(10px,-16px) rotate(8deg); }
        }
      `}</style>

      <canvas ref={canvasRef} id="confetti-canvas" />

      {/* ═══ LOADER ═══ */}
      <div id="loader" className={loaded?"hidden":""}
        style={{ opacity:loaded?0:1, visibility:loaded?"hidden":"visible" }}>
        <HydrangeaLoader />
        <div style={{
          marginTop:"2.5rem",
          fontFamily:"'Cormorant Garamond',serif",
          fontSize:"clamp(1.2rem,4vw,2rem)", fontWeight:300,
          letterSpacing:"0.3em", color:"var(--teal-deep)",
          opacity:0, animation:"fade-up 1s 1.8s ease forwards",
          textAlign:"center", padding:"0 1.5rem",
        }}>MEGHA &amp; KARTHIK</div>
        <div style={{
          marginTop:"0.5rem", fontFamily:"'Jost',sans-serif",
          fontSize:"0.65rem", fontWeight:200,
          letterSpacing:"0.55em", color:"var(--teal-light)",
          opacity:0, animation:"fade-up 1s 2.2s ease forwards",
        }}>09 · MAY · 2026</div>
      </div>

      {/* ═══ HERO ═══ */}
      <section id="hero">
        <SunBg />
        <WavesBg />
        <div className="hero-ring" />
        <div className="hero-ring-2" />
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />

        <div className="hero-content">
          <div className="hero-eyebrow">THE WEDDING OF</div>
          <h1 className="hero-names">
            MEGHA <span className="hero-amp">&amp;</span> KARTHIK
          </h1>
          <div className="hero-ornament">
            <div className="hero-orn-line" />
            <div className="hero-orn-dia" />
            <div className="hero-orn-line-r" />
          </div>
          <div className="hero-date">SATURDAY · 09 MAY 2026 · MALAPPURAM</div>
        </div>

        <div className="hero-scroll">
          SCROLL
          <div className="scroll-line" />
        </div>
      </section>

      <SectionWave fromColor="#f0f8fa" toColor="#f7f3ed" />

      {/* ═══ FAMILIES ═══ */}
      <div className="ws" style={{ background:"var(--sand)" }}>
        <div className="wi">
          <div className="section-label">WITH LOVE FROM</div>
          <div className="ornament-row">
            <div className="orn-line" /><div className="orn-dia" /><div className="orn-line-r" />
          </div>
          <h2 className="section-title">The Families</h2>

          <div className="families-grid">
            <div className="family-card">
              <div style={{fontSize:"0.58rem",fontWeight:300,letterSpacing:"0.55em",color:"var(--teal-light)",textTransform:"uppercase",marginBottom:"0.8rem",position:"relative",zIndex:1}}>BRIDE</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.7rem,3.5vw,2.3rem)",fontWeight:300,color:"var(--teal-deep)",letterSpacing:"0.05em",marginBottom:"1.1rem",lineHeight:1.1,position:"relative",zIndex:1}}>Megha P</div>
              <div style={{fontSize:"0.79rem",fontWeight:300,color:"var(--ink-muted)",lineHeight:2,position:"relative",zIndex:1}}>
                Daughter of<br/>
                <strong style={{fontWeight:400,color:"var(--ink)"}}>Mr. Unnikrishnan &amp; Mrs. Shari</strong><br/>
                Puthenveedu House<br/>
                Aliparamba (P.O), Malappuram
              </div>
            </div>

            <div className="family-divider">
              <div className="family-div-line" />
              <div className="family-div-text">with</div>
              <div className="family-div-line" />
            </div>

            <div className="family-card">
              <div style={{fontSize:"0.58rem",fontWeight:300,letterSpacing:"0.55em",color:"var(--teal-light)",textTransform:"uppercase",marginBottom:"0.8rem",position:"relative",zIndex:1}}>GROOM</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.7rem,3.5vw,2.3rem)",fontWeight:300,color:"var(--teal-deep)",letterSpacing:"0.05em",marginBottom:"1.1rem",lineHeight:1.1,position:"relative",zIndex:1}}>Karthik OK</div>
              <div style={{fontSize:"0.79rem",fontWeight:300,color:"var(--ink-muted)",lineHeight:2,position:"relative",zIndex:1}}>
                Son of<br/>
                <strong style={{fontWeight:400,color:"var(--ink)"}}>Mr. Gireesh &amp; Mrs. Prabeena</strong><br/>
                Uthradam, Kuttikattoor<br/>
                Calicut
              </div>
            </div>
          </div>
        </div>
      </div>

      <SectionWave fromColor="#f7f3ed" toColor="#eef2f4" />

      {/* ═══ EVENT DETAILS ═══ */}
      <div className="ws" style={{ background:"var(--neu-bg)" }}>
        <div className="wi">
          <div className="section-label">JOIN US AT</div>
          <div className="ornament-row">
            <div className="orn-line" /><div className="orn-dia" /><div className="orn-line-r" />
          </div>
          <h2 className="section-title">The Celebration</h2>
          <div className="event-grid">
            {[
              {
                label:"DATE", value:"Saturday\n09 May 2026",
                icon: <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
              },
              {
                label:"TIME", value:"12:15 PM\nto 12:45 PM",
                icon: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 15.5"/></svg>,
              },
              {
                label:"VENUE", value:"Shifa Auditorium\nChethallur",
                icon: <svg viewBox="0 0 24 24"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v4M12 10v4M16 10v4"/></svg>,
              },
              {
                label:"LOCATION", value:"Malappuram\nKerala",
                icon: <svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>,
              },
            ].map(item => (
              <div className="event-item" key={item.label}>
                <div className="event-icon">{item.icon}</div>
                <div className="event-label">{item.label}</div>
                <div className="event-value" style={{whiteSpace:"pre-line"}}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ COUNTDOWN ═══ */}
      <div id="countdown-section">
        <div className="countdown-inner">
          <div className="countdown-eyebrow">COUNTING DOWN TO</div>
          <h2 className="countdown-title">The Big Day</h2>
          <div className="countdown-grid">
            {[
              { val:pad(countdown.d), label:"DAYS" },
              { val:pad(countdown.h), label:"HOURS" },
              { val:pad(countdown.m), label:"MINS" },
              { val:pad(countdown.s), label:"SECS" },
            ].map((u, i) => (
              <React.Fragment key={u.label}>
                {i > 0 && <div className="cd-sep">:</div>}
                <div className="cd-unit">
                  <div className="cd-box">{u.val}</div>
                  <div className="cd-label">{u.label}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ RSVP ═══ */}
      <div className="ws" style={{ background:"var(--sand)" }}>
        <div className="wi">
          <div className="section-label">KINDLY REPLY BY 01 MAY 2026</div>
          <div className="ornament-row">
            <div className="orn-line" /><div className="orn-dia" /><div className="orn-line-r" />
          </div>
          <h2 className="section-title">Will You Attend?</h2>
          <div className="rsvp-outer">
            {submitted ? (
              <div style={{textAlign:"center",padding:"3rem 1rem"}}>
                <div style={{fontSize:"3.5rem",marginBottom:"1.2rem"}}>{rsvp==="yes"?"💐":"🤍"}</div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1.6rem,4vw,2rem)",fontWeight:300,color:"var(--teal-deep)",marginBottom:"0.7rem"}}>
                  {rsvp==="yes" ? "See you on the 9th!" : "We'll miss you!"}
                </div>
                <div style={{fontSize:"0.75rem",fontWeight:200,letterSpacing:"0.15em",color:"var(--ink-muted)"}}>
                  {rsvp==="yes"
                    ? `We're so excited to celebrate with ${guests===1?"you":`your party of ${guests}`}!`
                    : "Thank you for letting us know."}
                </div>
              </div>
            ) : (
              <>
                <div className="rsvp-toggle">
                  {[
                    { id:"yes", label:"✓  Yes, I'll be there!" },
                    { id:"no",  label:"✗  Can't make it" },
                  ].map(opt => (
                    <button key={opt.id} className="rsvp-btn"
                      onClick={() => setRsvp(opt.id)}
                      style={{
                        boxShadow: rsvp===opt.id
                          ? "inset 4px 4px 10px var(--neu-s1),inset -4px -4px 10px var(--neu-s2)"
                          : "6px 6px 14px var(--neu-s1),-6px -6px 14px var(--neu-s2)",
                        border: rsvp===opt.id
                          ? `2px solid ${opt.id==="yes"?"var(--teal-mid)":"#b5636a"}`
                          : "2px solid transparent",
                        color: rsvp===opt.id
                          ? (opt.id==="yes" ? "var(--teal-deep)" : "#7a3a40")
                          : "var(--ink-muted)",
                      }}
                    >{opt.label}</button>
                  ))}
                </div>

                <div style={{
                  display:"flex", alignItems:"center", justifyContent:"center", gap:"1.5rem",
                  background:"var(--neu-bg)", borderRadius:18,
                  boxShadow:"6px 6px 14px var(--neu-s1),-6px -6px 14px var(--neu-s2)",
                  marginBottom:"1.5rem", overflow:"hidden",
                  maxHeight:rsvp==="yes"?110:0,
                  opacity:rsvp==="yes"?1:0,
                  padding:rsvp==="yes"?"1.4rem":"0 1.4rem",
                  transition:"opacity 0.4s ease, max-height 0.4s ease, padding 0.4s ease",
                }}>
                  <div style={{fontSize:"0.65rem",fontWeight:300,letterSpacing:"0.3em",color:"var(--ink-muted)"}}>GUESTS</div>
                  <button onClick={() => setGuests(g => Math.max(1,g-1))} style={{
                    width:40,height:40,borderRadius:"50%",border:"none",
                    background:"var(--neu-bg)",
                    boxShadow:"4px 4px 8px var(--neu-s1),-4px -4px 8px var(--neu-s2)",
                    fontSize:"1.4rem",color:"var(--teal-deep)",cursor:"pointer",
                    display:"flex",alignItems:"center",justifyContent:"center",
                  }}>−</button>
                  <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"2.4rem",fontWeight:300,color:"var(--teal-deep)",minWidth:"2.5ch",textAlign:"center"}}>{guests}</div>
                  <button onClick={() => setGuests(g => Math.min(20,g+1))} style={{
                    width:40,height:40,borderRadius:"50%",border:"none",
                    background:"var(--neu-bg)",
                    boxShadow:"4px 4px 8px var(--neu-s1),-4px -4px 8px var(--neu-s2)",
                    fontSize:"1.4rem",color:"var(--teal-deep)",cursor:"pointer",
                    display:"flex",alignItems:"center",justifyContent:"center",
                  }}>+</button>
                </div>

                <button disabled={!rsvp} onClick={handleSubmit} style={{
                  width:"100%", padding:"1.15rem",
                  background: rsvp
                    ? "linear-gradient(135deg,var(--teal-deep),var(--teal-mid))"
                    : "var(--neu-bg)",
                  border:"none", borderRadius:16,
                  fontFamily:"'Jost',sans-serif",
                  fontSize:"0.72rem", fontWeight:300, letterSpacing:"0.45em",
                  color:rsvp?"white":"var(--ink-muted)",
                  cursor:rsvp?"pointer":"default",
                  textTransform:"uppercase",
                  boxShadow:rsvp
                    ?"0 8px 24px rgba(26,92,107,0.35)"
                    :"4px 4px 10px var(--neu-s1),-4px -4px 10px var(--neu-s2)",
                  transition:"all 0.3s",
                  opacity:rsvp?1:0.5,
                }}>CONFIRM RSVP</button>
              </>
            )}
          </div>
        </div>
      </div>

      <SectionWave fromColor="#f7f3ed" toColor="#eef2f4" />

      {/* ═══ LOCATION ═══ */}
      <div className="ws" style={{ background:"var(--neu-bg)" }}>
        <div className="wi">
          <div className="section-label">FIND US</div>
          <style>{`.loc-single{width:clamp(260px,55vw,400px)}`}</style>
          <div className="ornament-row">
            <div className="orn-line" /><div className="orn-dia" /><div className="orn-line-r" />
          </div>
          <h2 className="section-title">Location</h2>
          <div style={{display:"flex",justifyContent:"center"}}>
            <a className="loc-card loc-single"
              href="https://maps.google.com/?q=Shifa+Auditorium+Chethallur+Malappuram"
              target="_blank" rel="noopener noreferrer">
              <div style={{width:32,height:32,margin:"0 auto"}}>
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--teal-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{width:"100%",height:"100%"}}>
                  <path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
              </div>
              <div style={{fontSize:"0.57rem",fontWeight:300,letterSpacing:"0.5em",color:"var(--teal-light)",textTransform:"uppercase"}}>VENUE</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(1rem,2.5vw,1.2rem)",fontWeight:300,color:"var(--teal-deep)",textAlign:"center",lineHeight:1.5}}>
                Shifa Auditorium<br/>Chethallur, Malappuram
              </div>
              <div style={{fontSize:"0.6rem",fontWeight:300,letterSpacing:"0.3em",color:"var(--gold)",textTransform:"uppercase",borderBottom:"1px solid var(--gold-light)",paddingBottom:"3px"}}>
                Directions →
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* ═══ FOOTER ═══ */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div style={{margin:"0 auto 2rem",opacity:0.3,width:"fit-content"}}>
            <svg viewBox="0 0 80 80" style={{width:"clamp(48px,9vw,72px)",height:"clamp(48px,9vw,72px)"}}>
              <circle cx="40" cy="40" r="35" stroke="white" strokeWidth="0.8" fill="none"/>
              <circle cx="40" cy="40" r="26" stroke="rgba(201,169,110,0.8)" strokeWidth="0.7" fill="none"/>
              <circle cx="40" cy="40" r="4" fill="rgba(201,169,110,0.7)"/>
              {Array.from({length:8},(_,i)=>{
                const a=(i/8)*Math.PI*2;
                return <line key={i}
                  x1={40+Math.cos(a)*28} y1={40+Math.sin(a)*28}
                  x2={40+Math.cos(a)*36} y2={40+Math.sin(a)*36}
                  stroke="rgba(255,255,255,0.45)" strokeWidth="0.8"/>;
              })}
            </svg>
          </div>
          <div style={{
            fontFamily:"'Cormorant Garamond',serif",
            fontSize:"clamp(1.4rem,4vw,2.2rem)",fontWeight:300,
            letterSpacing:"0.22em",color:"white",marginBottom:"0.5rem",
          }}>MEGHA &amp; KARTHIK</div>
          <div style={{fontSize:"0.6rem",fontWeight:200,letterSpacing:"0.5em",color:"var(--teal-pale)",marginBottom:"2rem"}}>
            09 MAY 2026 · MALAPPURAM
          </div>
          <div style={{width:48,height:1,background:"rgba(255,255,255,0.18)",margin:"0 auto 1.4rem"}} />
          <div style={{fontSize:"0.6rem",fontWeight:200,letterSpacing:"0.2em",color:"rgba(200,230,235,0.6)"}}>
            With love &amp; joy — Family &amp; Friends
          </div>
        </div>
      </footer>
    </>
  );
}
