// src/components/SpaceLiveBoard.js
"use client";

import { useEffect, useRef, useState } from "react";

/*
 * A live copy of the hero board on space.qupda.com, for the Qup Space browser frame.
 * Three people take turns: one finishes a task, one starts the next, one adds a new one.
 * Done keeps the last three. It loops forever, pauses when off screen or in a hidden tab,
 * and stands still for people who prefer reduced motion.
 */

// The board is laid out in a fixed 640 × 386 space; the whole panel is scaled to fit the frame.
const W = 640;
const GAP = 12;
const COL_W = (W - GAP * 2) / 3;
const HEAD = 34;
const CARD_H = 78;
const CARD_GAP = 10;
const H = HEAD + 4 * (CARD_H + CARD_GAP);

// Panel around the board: header bar + padding
const PAD = 20;
const BAR = 60;
const PANEL_W = W + PAD * 2;
const PANEL_H = BAR + H + PAD * 2;

const COLUMNS = [
  { id: "todo", name: "To do", dot: "#8a84bd" },
  { id: "doing", name: "In progress", dot: "#ffb547" },
  { id: "done", name: "Done", dot: "#4ade80" },
];

const PEOPLE = {
  ida: { name: "Ida", color: "#9d93ff", home: { x: 560, y: 300 } },
  jonas: { name: "Jonas", color: "#5eead4", home: { x: 330, y: 330 } },
  sara: { name: "Sara", color: "#ffb547", home: { x: 120, y: 350 } },
};

const START = [
  { id: "c1", key: "WEB-24", title: "Write the pricing page", col: "todo", who: "sara", due: "Fri" },
  { id: "c2", key: "APP-9", title: "Dark mode on iOS", col: "todo", who: "jonas" },
  { id: "c3", key: "WEB-27", title: "Empty state for the inbox", col: "todo", who: "ida" },
  { id: "c4", key: "WEB-21", title: "Drag tasks between projects", col: "doing", who: "ida", due: "Today" },
  { id: "c5", key: "APP-7", title: "Push for new comments", col: "doing", who: "jonas" },
  { id: "c6", key: "WEB-18", title: "Invite links with roles", col: "done", who: "sara" },
  { id: "c7", key: "WEB-15", title: "Activity timeline", col: "done", who: "ida" },
];

const NEW_TASKS = [
  ["Onboarding checklist", "jonas"],
  ["Weekly digest email", "ida"],
  ["Keyboard shortcuts", "sara"],
  ["Export a board as CSV", "jonas"],
  ["Calendar view", "ida"],
  ["Faster search", "sara"],
];

const ROTATION = ["ida", "jonas", "sara"];

function cardPos(cards, card) {
  const colIndex = COLUMNS.findIndex((c) => c.id === card.col);
  const row = cards.filter((c) => c.col === card.col && !c.leaving).indexOf(card);
  return { x: colIndex * (COL_W + GAP), y: HEAD + Math.max(row, 0) * (CARD_H + CARD_GAP) };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

function PlusIcon() {
  return (
    <svg className="lb__plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="lb__cal" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

export default function SpaceLiveBoard({ label }) {
  const wrap = useRef(null);
  const [scale, setScale] = useState(0);
  const [cards, setCards] = useState(START);
  const [cursors, setCursors] = useState(() =>
    Object.fromEntries(Object.entries(PEOPLE).map(([id, p]) => [id, { ...p.home, grab: false, speed: 0 }]))
  );
  const [lifted, setLifted] = useState(null);
  const reduced = useReducedMotion();
  const visible = useRef(true);
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  // Scale the fixed panel to fit the frame, and note when it is on screen.
  useEffect(() => {
    const el = wrap.current;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.min((width * 0.9) / PANEL_W, (height * 0.88) / PANEL_H));
    });
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduced) return undefined;
    let alive = true;
    let turn = 0;
    let next = 0;
    let serial = 31;

    const moveCursor = (who, x, y, speed) => setCursors((c) => ({ ...c, [who]: { ...c[who], x, y, speed } }));
    const grab = (who, on) => setCursors((c) => ({ ...c, [who]: { ...c[who], grab: on } }));

    // Wait while the board is off screen or the tab is hidden.
    const ready = async () => {
      while (alive && (!visible.current || document.hidden)) await sleep(400);
      return alive;
    };

    async function move(who, id, toCol, toFront) {
      const card = cardsRef.current.find((c) => c.id === id);
      if (!card) return;
      const from = cardPos(cardsRef.current, card);
      moveCursor(who, from.x + COL_W * 0.62, from.y + 30, 700);
      await sleep(760);
      if (!alive) return;
      grab(who, true);
      setLifted(id);
      await sleep(220);
      if (!alive) return;

      const rest = cardsRef.current.filter((c) => c.id !== id);
      const moved = { ...card, col: toCol };
      if (toFront) {
        const at = rest.findIndex((c) => c.col === toCol);
        rest.splice(at === -1 ? rest.length : at, 0, moved);
      } else {
        rest.push(moved);
      }
      cardsRef.current = rest;
      setCards(rest);
      const to = cardPos(rest, moved);
      moveCursor(who, to.x + COL_W * 0.62, to.y + 30, 820);
      await sleep(880);
      if (!alive) return;
      grab(who, false);
      setLifted(null);
      await sleep(260);
      moveCursor(who, PEOPLE[who].home.x, PEOPLE[who].home.y, 900);
    }

    async function create(who) {
      moveCursor(who, COL_W - 16, 14, 700);
      await sleep(760);
      if (!alive) return;
      grab(who, true);
      await sleep(160);
      grab(who, false);
      const [title, assignee] = NEW_TASKS[next++ % NEW_TASKS.length];
      const id = `n${serial}`;
      const fresh = { id, key: `WEB-${serial++}`, title, col: "todo", who: assignee, entering: true };
      setCards((list) => [...list, fresh]);
      await sleep(40);
      setCards((list) => list.map((c) => (c.id === id ? { ...c, entering: false } : c)));
      await sleep(500);
      moveCursor(who, PEOPLE[who].home.x, PEOPLE[who].home.y, 900);
    }

    async function trimDone() {
      const done = cardsRef.current.filter((c) => c.col === "done" && !c.leaving);
      if (done.length <= 3) return;
      const oldest = done.at(-1).id;
      setCards((list) => list.map((c) => (c.id === oldest ? { ...c, leaving: true } : c)));
      await sleep(450);
      setCards((list) => list.filter((c) => c.id !== oldest));
    }

    (async () => {
      await sleep(1400);
      while (alive) {
        if (!(await ready())) return;
        const who = ROTATION[turn % ROTATION.length];
        const step = turn % 3;
        turn += 1;
        const list = cardsRef.current;
        if (step === 0) {
          const doing = list.find((c) => c.col === "doing");
          if (doing) await move(who, doing.id, "done", true);
          await trimDone();
        } else if (step === 1) {
          const todo = list.find((c) => c.col === "todo");
          if (todo) await move(who, todo.id, "doing", false);
        } else {
          await create(who);
        }
        await sleep(900);
      }
    })();

    return () => {
      alive = false;
    };
  }, [reduced]);

  return (
    <div ref={wrap} className="lb" role="img" aria-label={label}>
      <span className="lb__glow" aria-hidden="true" />
      <div className="lb__fit" style={{ width: PANEL_W, height: PANEL_H, transform: `translate(-50%, -50%) scale(${scale})`, opacity: scale ? 1 : 0 }} aria-hidden="true">
        <div className="lb__panel">
          <div className="lb__bar">
            <span className="lb__ws">N</span>
            <div>
              <p className="lb__org">Northwind</p>
              <p className="lb__project">Website</p>
            </div>
            <span className="lb__here">
              <span className="lb__ping" />3 people here
            </span>
          </div>

          <div className="lb__board" style={{ width: W, height: H }}>
            {COLUMNS.map((col, i) => {
              const count = cards.filter((c) => c.col === col.id && !c.leaving).length;
              return (
                <div key={col.id} className="lb__col" style={{ left: i * (COL_W + GAP), width: COL_W }}>
                  <span className="lb__dot" style={{ background: col.dot }} />
                  {col.name}
                  <span className="lb__count">{count}</span>
                  {col.id === "todo" && <PlusIcon />}
                </div>
              );
            })}

            {cards.map((card) => {
              const { x, y } = cardPos(cards, card);
              const up = lifted === card.id;
              const person = PEOPLE[card.who];
              return (
                <div
                  key={card.id}
                  className="lb__slot"
                  style={{
                    width: COL_W,
                    height: CARD_H,
                    transform: `translate(${x}px, ${y}px)`,
                    opacity: card.entering || card.leaving ? 0 : 1,
                    zIndex: up ? 20 : 1,
                  }}
                >
                  <div className={up ? "lb__card lb__card--up" : "lb__card"}>
                    <p className={card.col === "done" ? "lb__title lb__title--done" : "lb__title"}>{card.title}</p>
                    <div className="lb__meta">
                      <span className="lb__key">{card.key}</span>
                      {card.due && card.col !== "done" && (
                        <span className="lb__due" style={{ color: card.due === "Today" ? "#ffb547" : undefined }}>
                          <CalendarIcon /> {card.due}
                        </span>
                      )}
                      <span className="lb__avatar" style={{ background: person.color }}>
                        {person.name[0]}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {!reduced &&
              Object.entries(cursors).map(([id, c]) => (
                <div
                  key={id}
                  className="lb__cursor"
                  style={{ transform: `translate(${c.x}px, ${c.y}px)`, transition: `transform ${c.speed}ms cubic-bezier(.22,.8,.25,1)` }}
                >
                  <svg width="18" height="20" viewBox="0 0 18 20" style={{ transform: c.grab ? "scale(.86)" : "none" }}>
                    <path d="M1 1l15 7.2-6.6 1.9L6.3 17z" fill={PEOPLE[id].color} stroke="#0d0b1f" strokeWidth="1.4" strokeLinejoin="round" />
                  </svg>
                  <span className="lb__name" style={{ background: PEOPLE[id].color }}>
                    {PEOPLE[id].name}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
