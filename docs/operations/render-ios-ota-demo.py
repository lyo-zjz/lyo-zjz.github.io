# /// script
# requires-python = ">=3.10"
# dependencies = ["pillow==13.0.0"]
# ///
"""Edit the native calculator capture and the two-phone project loop."""
import argparse
from hashlib import sha256
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image, ImageFilter, ImageOps

public = Path(__file__).resolve().parents[2] / 'src/public/project-homepage'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('capture', type=Path, help='original 1320 × 2868 Control Center recording')
parser.add_argument('portrait', type=Path, help='destination for the standalone trimmed MP4')
parser.add_argument('--ffmpeg', default='ffmpeg')
args = parser.parse_args()


def ff(*options):
    subprocess.run([args.ffmpeg, '-nostdin', '-hide_banner', '-v', 'error', '-y', *map(str, options)], check=True)


# Reviewed in the 30 fps source timeline. Preserve each key highlight and updated display.
shots = [(0, 14), (146, 208), (476, 494), (678, 693), (870, 885), (1156, 1174),
         (1350, 1365), (1566, 1581), (1748, 1768), (1934, 1953), (2150, 2169),
         (2412, 2430), (2608, 2623), (2814, 2832), (3004, 3040)]
select = '+'.join(f'between(n,{a},{b})' for a, b in shots)
output = ['-an', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709',
          '-color_trc', 'bt709', '-map_metadata', '-1', '-map_chapters', '-1', '-movflags', '+faststart']
h264 = ['-c:v', 'libx264', '-preset', 'medium', '-threads', '4']
privacy = ("fps=30,format=yuv420p,split[base][strip];[strip]crop=iw:420:0:0,boxblur=32:2[blur];"
           "[base][blur]overlay=0:0:enable='lt(t,6.25)',boxblur=42:2:enable='between(t,4.95,6.24)'")
args.portrait.parent.mkdir(exist_ok=True, parents=True)
ff('-t', '102', '-i', args.capture, '-filter_complex',
   privacy + f",select='{select}',setpts=N/(30*1.25*TB),fps=30,tpad=stop=17:stop_mode=clone,setsar=1",
   *h264, '-crf', '18', *output, args.portrait)

base = public / 'ios-ota' / 'paired-control'
base.parent.mkdir(exist_ok=True)
calculator = base.parent / 'calculator'
ff('-i', args.portrait, '-vf', 'scale=1100:2390:flags=lanczos', *h264, '-crf', '21', *output, calculator.with_suffix('.mp4'))
ff('-i', args.portrait, '-vf', 'scale=1100:2390:flags=lanczos', '-c:v', 'libsvtav1', '-preset', '6', '-crf', '35', '-svtav1-params', 'lp=4', *output, str(calculator)+'-av1.mp4')
ff('-i', args.portrait, '-vf', 'scale=1100:2390:flags=lanczos', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '88', calculator.with_suffix('.webp'))
# The installation film already contains its camera move, handset and studio lighting.
# Use its full frame as the stage; only the second handset needs an alpha layer.
stage_size = (1920, 1080)
screen_size = (1320, 2868)
shell = Image.open(public / 'iphone-18-pro-max-silver.webp').convert('RGBA')
aperture = Image.open(public / 'iphone-18-pro-max-aperture.webp').getchannel('A').resize(screen_size, Image.Resampling.LANCZOS)


def handset(screen):
    face = Image.new('RGBA', shell.size)
    face.paste(screen, (75, 66), aperture)
    face.alpha_composite(shell)
    return face


def frames(path, size, count):
    command = [args.ffmpeg, '-nostdin', '-v', 'error', '-i', str(path), '-an',
               '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1']
    length = size[0] * size[1] * 3
    with subprocess.Popen(command, stdout=subprocess.PIPE) as reader:
        for _ in range(count):
            data = reader.stdout.read(length)
            if len(data) != length:
                raise ValueError(f'Incomplete recording: {path.name}')
            yield Image.frombytes('RGB', size, data)
        if reader.stdout.read(1) or reader.wait():
            raise ValueError(f'Unexpected recording length: {path.name}')


def smooth(value):
    t = min(1, max(0, value))
    return t * t * (3 - 2 * t)


def interpolate(start, end, fraction):
    return tuple(a + (b - a) * fraction for a, b in zip(start, end))


# Each pose is the leftward camera offset on the studio plate, then the Calculator
# handset's center x, top and width. The opening phone centers straddle x=960.
pair = (280, 1240, 119, 412)
install_focus = (0, 1735, 150, 382)
calculator_poses = [
    (0, pair), (0.32, pair), (2.10, (580, 1100, -150, 650)),
    (4.25, (660, 1000, -318, 805)), (6.60, (680, 995, -350, 840)),
    (8.30, (680, 975, -215, 875)), (9.40, (680, 975, -215, 875)),
]


def calculator_pose(seconds):
    for (t0, start), (t1, end) in zip(calculator_poses, calculator_poses[1:]):
        if seconds <= t1:
            return interpolate(start, end, smooth((seconds - t0) / (t1 - t0)))
    return calculator_poses[-1][1]


def compose(plate, phone, pose):
    shift, center, top, width = pose
    shift = round(shift)
    canvas = plate.copy()
    if shift:
        canvas.paste(plate, (-shift, 0))
        # Extend the unoccupied outer wall at its own edge, keeping its light
        # and color continuous as the installation phone travels across the room.
        wall = plate.crop((stage_size[0] - shift, 0, *stage_size))
        canvas.paste(ImageOps.mirror(wall), (stage_size[0] - shift, 0))
    size = (round(width), round(width * shell.height / shell.width))
    layer = phone.resize(size, Image.Resampling.LANCZOS)
    x, y = round(center - size[0] / 2), round(top)
    alpha = layer.getchannel('A')
    shadow = Image.new('L', stage_size)
    shadow.paste(alpha, (x, y + 7))
    shadow = shadow.filter(ImageFilter.GaussianBlur(10)).point(lambda a: a * 0.23)
    canvas.paste((50, 55, 64), mask=shadow)
    canvas.paste(layer, (x, y), alpha)
    return canvas


with TemporaryDirectory() as temp:
    master = Path(temp) / 'studio.mp4'
    encode = [args.ffmpeg, '-nostdin', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24',
              '-s', '1920x1080', '-r', '30', '-i', 'pipe:0', *h264, '-crf', '14', *output, str(master)]
    with subprocess.Popen(encode, stdin=subprocess.PIPE) as writer:
        calculator_frames = frames(args.portrait, screen_size, 282)
        first_phone = handset(next(calculator_frames))
        for i, plate in enumerate(frames(public / 'project-ios-ota-1080p.mp4', stage_size, 288)):
            t = i / 30
            focus = smooth((t - 0.78) / 1.95) * (1 - smooth((t - 7.82) / 1.65))
            canvas = compose(plate, first_phone, interpolate(pair, install_focus, focus))
            if i == 0:
                opening = canvas.copy()
            writer.stdin.write(canvas.tobytes())

        # The last installation frame remains on screen throughout the second take.
        writer.stdin.write(compose(plate, first_phone, pair).tobytes())
        for i, screen in enumerate(calculator_frames, start=1):
            phone = handset(screen)
            writer.stdin.write(compose(plate, phone, calculator_pose(i / 30)).tobytes())

        # Pull back from the result, then reset the two screens once they are at rest.
        for i in range(1, 43):
            pose = interpolate(calculator_poses[-1][1], pair, smooth(i / 32))
            canvas = compose(plate, phone, pose)
            if i > 32:
                canvas = Image.blend(canvas, opening, smooth((i - 32) / 10))
            writer.stdin.write(canvas.tobytes())
        writer.stdin.close()
        if writer.wait():
            raise RuntimeError('Studio encoding failed')
    ff('-i', master, '-vf', 'scale=1280:720:flags=lanczos', *h264, '-crf', '19', *output, base.with_suffix('.mp4'))
    ff('-i', master, *h264, '-crf', '19', *output, str(base)+'-1080p.mp4')
    ff('-i', master, '-c:v', 'libsvtav1', '-preset', '6', '-crf', '37', '-svtav1-params', 'lp=4', *output, str(base)+'-1080p-av1.mp4')
    ff('-i', master, '-frames:v', '1', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libwebp', '-quality', '88', base.with_suffix('.webp'))

files = sorted([*base.parent.glob('calculator*'), *base.parent.glob('instagram-remote-control*'), *base.parent.glob('paired-control*')])
manifest = Path(__file__).with_name('ios-ota-remote-control.sha256')
manifest.write_text(''.join(f'{sha256(file.read_bytes()).hexdigest()}  {file.relative_to(public)}\n' for file in files))
