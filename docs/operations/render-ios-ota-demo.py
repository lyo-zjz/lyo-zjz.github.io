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

from PIL import Image, ImageFilter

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
with TemporaryDirectory() as temp:
    temp = Path(temp)
    # The first film already includes its photographic housing and camera moves.
    # Reveal the second screen through the same aperture used by the detail pages.
    matte = Image.open(public/'project-ios-ota.webp').convert('RGBA').resize((1920, 1080)).crop((1376, 0, 1920, 1080))
    shell = Image.open(public/'iphone-18-pro-max-silver.webp').convert('RGBA').resize((420, 858), Image.Resampling.LANCZOS)
    aperture = Image.open(public/'iphone-18-pro-max-aperture.webp').getchannel('A').resize((378, 820), Image.Resampling.LANCZOS)
    shadow = Image.new('RGBA', matte.size); silhouette = Image.new('L', matte.size)
    silhouette.paste(125, (62, 120, 482, 978), shell.getchannel('A'))
    shadow.putalpha(silhouette.filter(ImageFilter.GaussianBlur(10))); matte.alpha_composite(shadow)
    matte.paste((0, 0, 0, 0), (84, 130, 462, 950), aperture)
    matte.alpha_composite(shell, (62, 111)); matte.save(temp/'matte.png')
    master = temp/'studio.mp4'
    crop = "crop=1376:1080:'410-282*min(clip((t-1.55)/0.75,0,1),clip((9.3-t)/0.65,0,1))':0"
    ff('-i', public/'project-ios-ota-1080p.mp4', '-i', args.portrait, '-i', temp/'matte.png', '-filter_complex',
       f"[0:v]fps=30,{crop},tpad=stop=-1:stop_mode=clone[left];"
       "[1:v]fps=30,scale=378:820:flags=lanczos,setsar=1,pad=544:1080:84:130,tpad=start=288:start_mode=clone[screen];"
       "[screen][2:v]overlay=0:0[right];[left][right]hstack=shortest=1,setsar=1", *h264, '-crf', '14', *output, master)
    ff('-i', master, '-vf', 'scale=1280:720:flags=lanczos', *h264, '-crf', '19', *output, base.with_suffix('.mp4'))
    ff('-i', master, *h264, '-crf', '19', *output, str(base)+'-1080p.mp4')
    ff('-i', master, '-c:v', 'libsvtav1', '-preset', '6', '-crf', '37', '-svtav1-params', 'lp=4', *output, str(base)+'-1080p-av1.mp4')
    ff('-i', master, '-frames:v', '1', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libwebp', '-quality', '88', base.with_suffix('.webp'))

files = sorted([*base.parent.glob('calculator*'), *base.parent.glob('instagram-remote-control*'), *base.parent.glob('paired-control*')])
manifest = Path(__file__).with_name('ios-ota-remote-control.sha256')
manifest.write_text(''.join(f'{sha256(file.read_bytes()).hexdigest()}  {file.relative_to(public)}\n' for file in files))
