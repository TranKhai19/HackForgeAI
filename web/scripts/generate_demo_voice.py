#!/usr/bin/env python3
"""
Tạo giọng đọc thuyết minh tiếng Việt (giọng nữ vi-VN-HoaiMyNeural, giống Video_Demo_VolunteerPulse.mp4)
cho từng phân cảnh demo HackForge AI và ghép thành file demo_voiceover.mp3.

Cách chạy:
  pip3 install edge-tts
  python3 scripts/generate_demo_voice.py
"""

import asyncio
import json
import os
import shutil
import subprocess
from pathlib import Path

VOICE = "vi-VN-HoaiMyNeural"
RATE = "+5%"  # Nhịp đọc gọn, rõ ràng giống video mẫu
PAUSE_BETWEEN_SCENES_SEC = 0.8

SCENES = [
    {
        "id": "scene_01",
        "title": "Trang chủ & Giới thiệu",
        "text": (
            "Khi mở HackForge AI, người dùng thấy ngay tổng quan nền tảng điều phối "
            "Hackathon và trợ lý phản biện Ban Giám khảo. "
            "Bấm Mở ứng dụng điều phối để vào không gian làm việc."
        ),
    },
    {
        "id": "scene_02",
        "title": "Ban Tổ chức — Bảng điều phối",
        "text": (
            "Hệ thống phân tách rõ ba vai trò: Ban Tổ chức, Ban Giám khảo và Thí sinh. "
            "Ở vai trò Ban Tổ chức, bảng điều phối hiển thị trực tiếp tiến độ 60 thí sinh, "
            "12 đội thi và tình trạng nộp GitHub, Pitch Deck của từng đội."
        ),
    },
    {
        "id": "scene_03",
        "title": "Ban Tổ chức — Ghép đội AI",
        "text": (
            "Sang mục Ghép đội AI, chỉ cần bấm Ghép 24 thí sinh lẻ, thuật toán phân cụm "
            "cân bằng kỹ năng tự động chia thành 6 đội hoàn chỉnh trong chưa đầy một giây, "
            "đảm bảo mỗi đội đủ 4 vai trò Backend, Frontend AI, UI UX và Business."
        ),
    },
    {
        "id": "scene_04",
        "title": "Ban Tổ chức — Điều phối lịch & Local Reschedule",
        "text": (
            "Tại mục Điều phối lịch, lưới khung giờ hiển thị trực quan lịch 8 Mentor và phòng Pitching. "
            "Khi Mentor báo bận đột xuất lúc 9 giờ 30, bấm Xếp lại lịch cục bộ, hệ thống tự chuyển "
            "riêng đội T-04 sang khung trống 11 giờ mà không làm xáo trộn các đội khác."
        ),
    },
    {
        "id": "scene_05",
        "title": "BGK & Mentor — AI Judge Copilot",
        "text": (
            "Chuyển sang vai trò Ban Giám khảo và Mentor, AI Judge Copilot tự động đối chiếu "
            "từng tuyên bố trên Pitch Deck với mã nguồn GitHub, chỉ rõ điểm chênh lệch tới từng dòng code. "
            "Ban Giám khảo xem nhanh phiếu tóm tắt một trang, danh sách rủi ro và câu hỏi phản biện chuyên sâu."
        ),
    },
    {
        "id": "scene_06",
        "title": "BGK — Chấm điểm & Quét GitHub thật",
        "text": (
            "Giám khảo có thể đánh dấu câu hỏi đã dùng, chấm điểm trực tiếp theo trọng số "
            "và bấm Quét GitHub Repo thật để phân tích bất kỳ kho mã nguồn công khai nào "
            "thông qua GitHub API và Gemini."
        ),
    },
    {
        "id": "scene_07",
        "title": "Thí sinh — Cổng riêng & Bảo mật RLS",
        "text": (
            "Cuối cùng ở vai trò Thí sinh, theo cơ chế bảo mật RLS, mỗi đội chỉ thấy bài nộp, "
            "phản hồi sớm và lịch trình của riêng mình, hoàn toàn không xem được mã nguồn đội khác "
            "hay điểm chấm, đồng thời có thể tự đặt thêm khung giờ trống với Mentor."
        ),
    },
]

OUT_DIR = Path(__file__).resolve().parent.parent.parent / "handout" / "demo_output" / "audio"


def get_duration(file_path: Path) -> float:
    res = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(file_path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(res.stdout.strip())


def is_edge_neural_mp3(file_path: Path) -> bool:
    if not file_path.exists() or file_path.stat().st_size < 10000:
        return False
    try:
        res = subprocess.run(
            [
                "ffprobe",
                "-v",
                "error",
                "-select_streams",
                "a:0",
                "-show_entries",
                "stream=sample_rate",
                "-of",
                "default=noprint_wrappers=1:nokey=1",
                str(file_path),
            ],
            capture_output=True,
            text=True,
            check=True,
        )
        return res.stdout.strip() == "24000"
    except Exception:
        return False


async def synth_edge_tts(text: str, out_mp3: Path):
    import edge_tts

    if is_edge_neural_mp3(out_mp3):
        return
    last_err = None
    for attempt in range(1, 7):
        try:
            communicate = edge_tts.Communicate(text, VOICE, rate=RATE)
            await communicate.save(str(out_mp3))
            await asyncio.sleep(1.5)
            return
        except Exception as err:
            last_err = err
            print(f"    [!] Thử lại lần {attempt} cho {out_mp3.name}...")
            await asyncio.sleep(3.0 * attempt)
    raise last_err


def synth_macos_say(text: str, out_mp3: Path):
    tmp_aiff = out_mp3.with_suffix(".aiff")
    subprocess.run(["say", "-v", "Linh", "-r", "195", "-o", str(tmp_aiff), text], check=True)
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(tmp_aiff), "-codec:a", "libmp3lame", "-qscale:a", "2", str(out_mp3)],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )
    tmp_aiff.unlink(missing_ok=True)


async def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    use_edge = True
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        use_edge = False
        print("[!] Chưa cài edge-tts (pip3 install edge-tts). Đang dùng giọng macOS 'Linh' dự phòng...")

    if use_edge:
        print(f"[+] Đang tạo giọng đọc bằng edge-tts ({VOICE}, rate={RATE})...")

    timings = []
    concat_inputs = []
    silence_mp3 = OUT_DIR / "silence.mp3"

    # Tạo file khoảng lặng ngắn giữa các cảnh
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "lavfi",
            "-i",
            "anullsrc=r=24000:cl=mono",
            "-t",
            str(PAUSE_BETWEEN_SCENES_SEC),
            "-q:a",
            "9",
            "-acodec",
            "libmp3lame",
            str(silence_mp3),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )

    cursor = 0.0
    for idx, scene in enumerate(SCENES):
        out_mp3 = OUT_DIR / f"{scene['id']}.mp3"
        if use_edge:
            await synth_edge_tts(scene["text"], out_mp3)
        else:
            synth_macos_say(scene["text"], out_mp3)

        dur = get_duration(out_mp3)
        timings.append(
            {
                "id": scene["id"],
                "title": scene["title"],
                "startSec": round(cursor, 2),
                "durationSec": round(dur, 2),
                "endSec": round(cursor + dur, 2),
                "audioFile": str(out_mp3),
            }
        )
        print(f"  - {scene['id']} ({dur:.2f}s): {scene['title']}")

        concat_inputs.append(out_mp3)
        cursor += dur
        if idx < len(SCENES) - 1:
            concat_inputs.append(silence_mp3)
            cursor += PAUSE_BETWEEN_SCENES_SEC

    # Ghép tất cả thành 1 file demo_voiceover.mp3
    list_file = OUT_DIR / "concat_list.txt"
    list_file.write_text("\n".join(f"file '{p.name}'" for p in concat_inputs), encoding="utf-8")

    final_mp3 = OUT_DIR / "demo_voiceover.mp3"
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(list_file),
            "-c:a",
            "libmp3lame",
            "-b:a",
            "192k",
            str(final_mp3),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )

    timings_file = OUT_DIR / "timings.json"
    timings_file.write_text(json.dumps(timings, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"\n[✓] Hoàn tất! Tổng thời lượng: {cursor:.2f}s")
    print(f"    - File audio tổng: {final_mp3}")
    print(f"    - Bảng timing JSON: {timings_file}")


if __name__ == "__main__":
    if not shutil.which("ffmpeg"):
        raise SystemExit("Thiếu ffmpeg. Cài đặt bằng: brew install ffmpeg")
    asyncio.run(main())
