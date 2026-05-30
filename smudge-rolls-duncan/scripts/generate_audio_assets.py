#!/usr/bin/env python3
"""Generate tiny local WAV cues used as optional offline assets.
The game primarily uses WebAudio synthesis, but these files document and preserve
clean redistributable generated audio in the project.
"""
from __future__ import annotations

import math
import random
import struct
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "assets" / "audio"
RATE = 44100


def write_wav(path: Path, samples: list[float]) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        data = b"".join(struct.pack("<h", max(-32767, min(32767, int(s * 32767)))) for s in samples)
        wav.writeframes(data)


def envelope(t: float, duration: float, attack: float = 0.015) -> float:
    if t < attack:
        return t / attack
    return max(0.0, 1.0 - (t - attack) / max(0.001, duration - attack)) ** 2


def pop(duration: float = 0.18) -> list[float]:
    samples: list[float] = []
    n = int(duration * RATE)
    for i in range(n):
        t = i / RATE
        f = 460 + 420 * (t / duration)
        samples.append(math.sin(2 * math.pi * f * t) * envelope(t, duration) * 0.24)
    return samples


def thunk(duration: float = 0.32) -> list[float]:
    samples: list[float] = []
    n = int(duration * RATE)
    for i in range(n):
        t = i / RATE
        f = 92 - 30 * (t / duration)
        samples.append(math.sin(2 * math.pi * f * t) * envelope(t, duration, 0.006) * 0.32)
    return samples


def chirp(duration: float = 0.28) -> list[float]:
    samples: list[float] = []
    n = int(duration * RATE)
    for i in range(n):
        t = i / RATE
        phase = t / duration
        f = 540 - 210 * phase + 320 * max(0.0, phase - 0.55)
        buzz = 0.5 * math.sin(2 * math.pi * f * t) + 0.12 * math.sin(2 * math.pi * f * 2.02 * t)
        samples.append(buzz * envelope(t, duration, 0.025) * 0.18)
    return samples


def wind(duration: float = 2.0) -> list[float]:
    random.seed(611)
    samples: list[float] = []
    n = int(duration * RATE)
    last = 0.0
    for _ in range(n):
        last = last * 0.986 + (random.random() * 2 - 1) * 0.014
        samples.append(last * 0.22)
    return samples


def main() -> None:
    write_wav(OUT / "collect-pop.wav", pop())
    write_wav(OUT / "collect-thunk.wav", thunk())
    write_wav(OUT / "smudge-chirp.wav", chirp())
    write_wav(OUT / "ambient-wind-loop.wav", wind())
    print(f"Generated audio assets in {OUT}")


if __name__ == "__main__":
    main()
