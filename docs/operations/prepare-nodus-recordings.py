# /// script
# requires-python = ">=3.10"
# dependencies = ["imageio-ffmpeg", "numpy", "pillow"]
# ///
"""Build Nodus phone recordings at their native delivery dimensions."""
from pathlib import Path
import argparse
import io
import subprocess
from tempfile import TemporaryDirectory

import imageio_ffmpeg
import numpy as np
from PIL import Image

PUBLIC = Path(__file__).resolve().parents[2] / "src/public/project-homepage/nodus"
WIDTH, HEIGHT = 828, 1800
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
# Half-open Dynamic Island bounds in the 828 x 1800 render of each source.
CLIPS = [
    ("ui-motion", "nodus-demo-1-core-raw.mp4", "21.77", (317, 29, 511, 104)),
    ("events", "nodus-demo-2-events-raw.mp4", "10.37", (325, 26, 503, 95)),
]


def capsule_repair(bounds, subsampling):
    left, top, right, bottom = np.array(bounds, dtype=float) / subsampling
    feather = 4 / subsampling
    x0, y0 = np.floor([left - 2 * feather, top - 2 * feather]).astype(int)
    x1, y1 = np.ceil([right + 2 * feather, bottom + 2 * feather]).astype(int)
    y, x = np.ogrid[y0:y1, x0:x1]
    radius = (bottom - top) / 2
    dx = np.maximum(0, np.abs(x + .5 - (right + left) / 2) - ((right - left) / 2 - radius))
    distance = np.hypot(dx, y + .5 - (bottom + top) / 2) - radius
    alpha = np.clip(2 - distance / feather, 0, 1)
    blend = (y - y0 + 1) / (y1 - y0 + 1)

    def repair(plane):
        # Keep vertical edges during screen transitions and follow modal dimming frame by frame.
        above = plane[y0-2:y0, x0:x1].mean(axis=0)
        below = plane[y1:y1+2, x0:x1].mean(axis=0)
        background = above + blend * (below - above)
        patch = plane[y0:y1, x0:x1]
        patch[:] = np.rint(patch * (1 - alpha) + background * alpha)

    return repair


def av1_output(dest):
    # Constant quality keeps fine text and motion independent of a transfer budget.
    return ["-map", "0:v:0", "-an", "-vf", "scale=iw:ih:out_range=tv,format=yuv420p,setsar=1",
            "-color_range", "tv", "-colorspace", "bt709", "-color_trc", "bt709", "-color_primaries", "bt709",
            "-c:v", "libaom-av1", "-cpu-used", "4", "-threads", "4", "-row-mt", "1",
            "-crf", "30", "-b:v", "0", "-aom-params", "tune-content=screen", "-movflags", "+faststart", str(dest)]


def build(source, dest, poster, duration, bounds):
    y_size = WIDTH * HEIGHT
    luma = capsule_repair(bounds, 1)
    chroma = capsule_repair(bounds, 2)
    raw = ["-f", "rawvideo", "-pix_fmt", "yuv420p"]
    decode = [FFMPEG, "-v", "error", "-i", str(source), "-t", duration, "-an",
              "-vf", f"fps=30,scale={WIDTH}:{HEIGHT}:flags=lanczos,setsar=1", *raw, "-"]
    encode = [FFMPEG, "-v", "error", "-y", *raw, "-s", f"{WIDTH}x{HEIGHT}", "-r", "30",
              "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
              "-i", "-", "-map", "0:v:0",
              "-vf", "setparams=range=limited:color_primaries=bt709:color_trc=bt709:colorspace=bt709,setsar=1",
              "-c:v", "libx264", "-preset", "slow", "-crf", "19", "-movflags", "+faststart", str(dest),
              *av1_output(dest.with_stem(dest.stem + "-av1"))]
    with subprocess.Popen(decode, stdout=subprocess.PIPE) as reader, subprocess.Popen(encode, stdin=subprocess.PIPE) as writer:
        while frame := reader.stdout.read(y_size * 3 // 2):
            pixels = np.frombuffer(bytearray(frame), dtype=np.uint8)
            luma(pixels[:y_size].reshape(HEIGHT, WIDTH))
            for plane in pixels[y_size:].reshape(2, HEIGHT // 2, WIDTH // 2):
                chroma(plane)
            writer.stdin.write(pixels)
        writer.stdin.close()
        if reader.wait() or writer.wait():
            raise RuntimeError(f"Failed to render {source.name}")
    first_frame = subprocess.check_output([FFMPEG, "-v", "error", "-i", str(dest), "-frames:v", "1",
                                           "-f", "image2pipe", "-vcodec", "png", "-"])
    Image.open(io.BytesIO(first_frame)).save(poster, quality=90, method=6)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("raw_directory", type=Path)
    args = parser.parse_args()
    with TemporaryDirectory(dir=PUBLIC) as temp:
        for name, filename, duration, bounds in CLIPS:
            video = Path(temp) / f"demo-{name}.mp4"
            build(args.raw_directory / filename, video, video.with_suffix(".webp"), duration, bounds)
        for name in ("files", "usage"):
            source = PUBLIC / f"demo-{name}.mp4"
            output = Path(temp) / f"demo-{name}-av1.mp4"
            subprocess.run([FFMPEG, "-v", "error", "-i", str(source), *av1_output(output)], check=True)
        for asset in Path(temp).iterdir():
            asset.replace(PUBLIC / asset.name)
