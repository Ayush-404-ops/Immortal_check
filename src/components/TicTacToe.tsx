import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  applyMove,
  createEmptyBoard,
  detectWinner,
  getComputerMove,
  getOpponent,
  isDraw,
  type Board,
  type Difficulty,
  type GameMode,
  type Mark,
} from "../lib/ticTacToe";

const SCORE_KEY = "immortal-ttt-scores";

interface Scores {
  wins: number;
  losses: number;
  draws: number;
}

const EMPTY_SCORES: Scores = { wins: 0, losses: 0, draws: 0 };

function loadScores(): Scores {
  try {
    const raw = window.localStorage.getItem(SCORE_KEY);
    if (!raw) return EMPTY_SCORES;
    const parsed = JSON.parse(raw) as Partial<Scores>;
    return {
      wins: typeof parsed.wins === "number" ? parsed.wins : 0,
      losses: typeof parsed.losses === "number" ? parsed.losses : 0,
      draws: typeof parsed.draws === "number" ? parsed.draws : 0,
    };
  } catch {
    return EMPTY_SCORES;
  }
}

function saveScores(scores: Scores): void {
  try {
    window.localStorage.setItem(SCORE_KEY, JSON.stringify(scores));
  } catch {
    // storage blocked — game continues cleanly
  }
}

export default function TicTacToe() {
  const [mode, setMode] = useState<GameMode>("cpu");
  const [difficulty, setDifficulty] = useState<Difficulty>("unbeatable");
  const [playerMark, setPlayerMark] = useState<Mark>("X");
  const [firstMover, setFirstMover] = useState<"player" | "computer">("player");

  const aiMark: Mark = getOpponent(playerMark);
  const initialTurn: Mark =
    mode === "cpu"
      ? firstMover === "player"
        ? playerMark
        : aiMark
      : playerMark;

  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [turn, setTurn] = useState<Mark>(initialTurn);
  const [focusIndex, setFocusIndex] = useState<number>(0);
  const [scores, setScores] = useState<Scores>(loadScores);
  const recordedRef = useRef<boolean>(false);
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const winResult = detectWinner(board);
  const draw = isDraw(board);
  const gameOver = winResult !== null || draw;

  function resetGame(
    nextMode: GameMode = mode,
    nextPlayerMark: Mark = playerMark,
    nextFirst: "player" | "computer" = firstMover
  ) {
    recordedRef.current = false;
    setBoard(createEmptyBoard());
    const nextAi = getOpponent(nextPlayerMark);
    setTurn(
      nextMode === "cpu"
        ? nextFirst === "player"
          ? nextPlayerMark
          : nextAi
        : nextPlayerMark
    );
  }

  // Record finished games in scoreboard
  useEffect(() => {
    if (!gameOver || recordedRef.current) return;
    recordedRef.current = true;

    setScores((prev) => {
      const next: Scores = { ...prev };
      if (draw) {
        next.draws += 1;
      } else if (winResult) {
        if (mode === "cpu") {
          if (winResult.winner === playerMark) next.wins += 1;
          else next.losses += 1;
        } else {
          if (winResult.winner === "X") next.wins += 1;
          else next.losses += 1;
        }
      }
      saveScores(next);
      return next;
    });
  }, [draw, gameOver, mode, playerMark, winResult]);

  // Computer move turn
  useEffect(() => {
    if (mode !== "cpu" || gameOver || turn !== aiMark) return;

    const timer = window.setTimeout(() => {
      const move = getComputerMove(board, aiMark, difficulty);
      if (move === -1) return;
      setBoard((curr) => applyMove(curr, move, aiMark));
      setTurn(playerMark);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [aiMark, board, difficulty, gameOver, mode, playerMark, turn]);

  function handleCellClick(index: number) {
    if (gameOver || board[index] !== null) return;
    if (mode === "cpu" && turn === aiMark) return;

    setBoard((curr) => applyMove(curr, index, turn));
    setTurn(getOpponent(turn));
    setFocusIndex(index);
  }

  function handleCellKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const row = Math.floor(index / 3);
    const col = index % 3;
    let nextIndex = index;

    if (e.key === "ArrowRight") nextIndex = row * 3 + ((col + 1) % 3);
    else if (e.key === "ArrowLeft") nextIndex = row * 3 + ((col + 2) % 3);
    else if (e.key === "ArrowDown") nextIndex = ((row + 1) % 3) * 3 + col;
    else if (e.key === "ArrowUp") nextIndex = ((row + 2) % 3) * 3 + col;
    else return;

    e.preventDefault();
    setFocusIndex(nextIndex);
    cellRefs.current[nextIndex]?.focus();
  }

  // Accessible status message (not color-only)
  let statusText = "";
  if (winResult) {
    if (mode === "cpu") {
      statusText =
        winResult.winner === playerMark
          ? `You won (${winResult.winner})`
          : `Computer won (${winResult.winner})`;
    } else {
      statusText = `Player ${winResult.winner} won`;
    }
  } else if (draw) {
    statusText = "Draw — no winner this round";
  } else if (mode === "cpu") {
    statusText =
      turn === playerMark
        ? `Your turn (${playerMark})`
        : `Computer thinking (${aiMark})...`;
  } else {
    statusText = `Player ${turn}'s turn`;
  }

  return (
    <div
      className="nb-card p-5 sm:p-7 max-w-xl"
      style={{ ["--accent" as string]: "var(--color-sky)" }}
    >
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 pb-5 border-b-2 border-dashed border-line-strong font-mono text-[11px]">
        <div role="group" aria-label="Game mode" className="inline-flex border-2 border-edge rounded-lg overflow-hidden">
          <button
            type="button"
            aria-pressed={mode === "cpu"}
            onClick={() => {
              setMode("cpu");
              resetGame("cpu", playerMark, firstMover);
            }}
            className={`px-3 py-2 cursor-pointer transition-colors ${
              mode === "cpu"
                ? "bg-signal text-cocoa font-semibold"
                : "text-paper-dim hover:text-paper"
            }`}
          >
            vs computer
          </button>
          <button
            type="button"
            aria-pressed={mode === "local"}
            onClick={() => {
              setMode("local");
              resetGame("local", playerMark, firstMover);
            }}
            className={`px-3 py-2 cursor-pointer transition-colors ${
              mode === "local"
                ? "bg-signal text-cocoa font-semibold"
                : "text-paper-dim hover:text-paper"
            }`}
          >
            2 players
          </button>
        </div>

        {mode === "cpu" && (
          <>
            <div role="group" aria-label="Difficulty" className="inline-flex border-2 border-edge rounded-lg overflow-hidden">
              <button
                type="button"
                aria-pressed={difficulty === "easy"}
                onClick={() => {
                  setDifficulty("easy");
                  resetGame(mode, playerMark, firstMover);
                }}
                className={`px-3 py-2 cursor-pointer transition-colors ${
                  difficulty === "easy"
                    ? "bg-butter text-cocoa font-semibold"
                    : "text-paper-dim hover:text-paper"
                }`}
              >
                Easy
              </button>
              <button
                type="button"
                aria-pressed={difficulty === "unbeatable"}
                onClick={() => {
                  setDifficulty("unbeatable");
                  resetGame(mode, playerMark, firstMover);
                }}
                className={`px-3 py-2 cursor-pointer transition-colors ${
                  difficulty === "unbeatable"
                    ? "bg-butter text-cocoa font-semibold"
                    : "text-paper-dim hover:text-paper"
                }`}
              >
                Unbeatable
              </button>
            </div>

            <div role="group" aria-label="Your mark" className="inline-flex border-2 border-edge rounded-lg overflow-hidden">
              {(["X", "O"] as Mark[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={playerMark === m}
                  onClick={() => {
                    setPlayerMark(m);
                    resetGame(mode, m, firstMover);
                  }}
                  className={`px-3 py-2 cursor-pointer transition-colors ${
                    playerMark === m
                      ? "bg-butter text-cocoa font-semibold"
                      : "text-paper-dim hover:text-paper"
                  }`}
                >
                  Play {m}
                </button>
              ))}
            </div>

            <div role="group" aria-label="First move" className="inline-flex border-2 border-edge rounded-lg overflow-hidden">
              <button
                type="button"
                aria-pressed={firstMover === "player"}
                onClick={() => {
                  setFirstMover("player");
                  resetGame(mode, playerMark, "player");
                }}
                className={`px-3 py-2 cursor-pointer transition-colors ${
                  firstMover === "player"
                    ? "bg-butter text-cocoa font-semibold"
                    : "text-paper-dim hover:text-paper"
                }`}
              >
                You first
              </button>
              <button
                type="button"
                aria-pressed={firstMover === "computer"}
                onClick={() => {
                  setFirstMover("computer");
                  resetGame(mode, playerMark, "computer");
                }}
                className={`px-3 py-2 cursor-pointer transition-colors ${
                  firstMover === "computer"
                    ? "bg-butter text-cocoa font-semibold"
                    : "text-paper-dim hover:text-paper"
                }`}
              >
                CPU first
              </button>
            </div>
          </>
        )}
      </div>

      {/* Fixed-height live status bar (zero layout shift) */}
      <div className="flex items-center justify-between gap-4 py-3 min-h-[2.75rem]">
        <p
          aria-live="polite"
          className="font-display text-base sm:text-lg text-paper font-bold"
        >
          {statusText}
        </p>

        <button
          type="button"
          onClick={() => resetGame()}
          className="nb-btn nb-btn--ghost shrink-0 !py-1.5 !px-3"
        >
          <RotateCcw size={12} aria-hidden="true" />
          <span>Restart</span>
        </button>
      </div>

      {/* 3x3 Board with roving tabindex */}
      <div
        role="grid"
        aria-label="Tic-tac-toe board"
        className="grid grid-cols-3 gap-3 max-w-[300px] sm:max-w-[330px] mx-auto my-3"
      >
        {board.map((cell, index) => {
          const row = Math.floor(index / 3) + 1;
          const col = (index % 3) + 1;
          const isWinningCell = winResult?.line.includes(index) ?? false;
          const label = `Row ${row}, column ${col}, ${cell ?? "empty"}${
            isWinningCell ? ", winning square" : ""
          }`;

          return (
            <button
              key={index}
              ref={(el) => {
                cellRefs.current[index] = el;
              }}
              type="button"
              role="gridcell"
              aria-label={label}
              tabIndex={index === focusIndex ? 0 : -1}
              onClick={() => handleCellClick(index)}
              onKeyDown={(e) => handleCellKeyDown(e, index)}
              disabled={gameOver || cell !== null || (mode === "cpu" && turn === aiMark)}
              className={`aspect-square rounded-xl border-2 font-display text-4xl sm:text-5xl font-extrabold flex items-center justify-center transition-all duration-150 cursor-pointer disabled:cursor-default ${
                isWinningCell
                  ? "border-edge bg-butter text-cocoa animate-pop"
                  : "border-edge bg-ink text-paper enabled:hover:-translate-y-1 enabled:hover:bg-signal-subtle enabled:active:translate-y-0.5"
              }`}
            >
              {cell && (
                <span
                  className={`animate-pop inline-block ${
                    isWinningCell ? "text-cocoa" : cell === "X" ? "text-signal" : "text-paper"
                  }`}
                >
                  {cell}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Scoreboard */}
      <div className="mt-6 pt-4 border-t-2 border-dashed border-line-strong flex items-center justify-between gap-2 font-mono text-[11px] text-paper-dim">
        <span>{mode === "cpu" ? "Wins" : "X wins"}: <strong className="text-paper tabular-nums">{scores.wins}</strong></span>
        <span>{mode === "cpu" ? "Losses" : "O wins"}: <strong className="text-paper tabular-nums">{scores.losses}</strong></span>
        <span>Draws: <strong className="text-paper tabular-nums">{scores.draws}</strong></span>
        <span className="hidden sm:inline text-[10px]">Arrow keys move focus</span>
      </div>
    </div>
  );
}
