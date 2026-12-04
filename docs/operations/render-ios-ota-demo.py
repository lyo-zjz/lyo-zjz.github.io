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
# Keep the studio camera independent of the untouched installation film. Only the
# foreground calculator moves, so the installation phone stays on its last frame.
with TemporaryDirectory() as temp:
    temp = Path(temp)
    studio = Image.open(public/'project-ios-ota.webp').convert('RGB').resize((1920, 1080))
    side = studio.crop((1376, 0, 1920, 1080))
    side.save(temp/'side.png')
    shell = Image.open(public/'iphone-18-pro-max-silver.webp').convert('RGBA')
    mask = Image.open(public/'iphone-18-pro-max-aperture.webp').getchannel('A').resize((1320, 2868), Image.Resampling.LANCZOS)
    back = Image.new('RGBA', shell.size)
    back.paste((0, 0, 0, 255), (75, 66, 1395, 2934), mask)
    back.alpha_composite(shell)
    opacity = back.getchannel('A')
    def place_phone(canvas, screen, width, center_x, top):
        size = (round(width), round(width * 3000 / 1470))
        face = back.copy()
        face.paste(screen, (75, 66), mask)
        face.alpha_composite(shell)
        phone = face.resize(size, Image.Resampling.LANCZOS)
        # Room for a soft contact shadow, including while the camera is zoomed.
        position = (round(center_x-size[0]/2), round(top))
        shadow = Image.new('L', canvas.size)
        shadow.paste(opacity.resize(size, Image.Resampling.BILINEAR), (position[0], position[1]+7))
        canvas.paste((145,149,155), mask=shadow.filter(ImageFilter.GaussianBlur(11)))
        canvas.paste(phone, position, phone)

    crop = "crop=1376:1080:'410-282*min(clip((t-1.55)/0.75,0,1),clip((9.3-t)/0.65,0,1))':0"
    ff('-i', args.portrait, '-frames:v', '1', temp/'first.png')
    opening = side.copy()
    place_phone(opening, Image.open(temp/'first.png').convert('RGB'), 480, 274, 48)
    opening.save(temp/'opening.png')
    ff('-i', public/'project-ios-ota-1080p.mp4', '-loop','1','-framerate','30','-i', temp/'opening.png', '-filter_complex',
       f'[0:v]fps=30,{crop}[left];[left][1:v]hstack=shortest=1,setsar=1', *h264, '-crf', '14', *output, temp/'installation.mp4')
    ff('-i', public/'project-ios-ota-1080p.mp4', '-vf', "select='eq(n,287)',crop=1376:1080:410:0", '-frames:v', '1', temp/'left.png')
    frozen = Image.new('RGB',(1920,1080)); frozen.paste(Image.open(temp/'left.png'),(0,0)); frozen.paste(side,(1376,0))
    # Time, projected phone width, horizontal center, vertical top. Pan toward
    # the keys first, then bring the full result line into the upper middle.
    poses = [(0,480,1650,48),(.5,480,1650,48),(2.1,620,1540,-158),
             (4.2,750,1470,-320),(6.6,790,1450,-354),(8.35,850,1455,-224),(9.4,850,1455,-224)]
    def pose(t):
        for start, stop in zip(poses, poses[1:]):
            if t <= stop[0]:
                u=(t-start[0])/(stop[0]-start[0]); u=u*u*(3-2*u)
                return tuple(a+(b-a)*u for a,b in zip(start[1:],stop[1:]))
        return poses[-1][1:]
    decode = [args.ffmpeg,'-v','error','-i',str(args.portrait),'-f','rawvideo','-pix_fmt','rgb24','pipe:1']
    encode = [args.ffmpeg,'-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080','-r','30','-i','pipe:0',*h264,'-crf','14',*output,str(temp/'calculator-camera.mp4')]
    with subprocess.Popen(decode, stdout=subprocess.PIPE) as reader, subprocess.Popen(encode, stdin=subprocess.PIPE) as writer:
        index = 0
        while raw := reader.stdout.read(1320*2868*3):
            canvas = frozen.copy()
            place_phone(canvas, Image.frombytes('RGB',(1320,2868),raw), *pose(index/30))
            writer.stdin.write(canvas.tobytes()); index += 1
        writer.stdin.close()
        if reader.wait() or writer.wait() or index != 282:
            raise RuntimeError('Incomplete calculator camera sequence')
    master = temp/'studio.mp4'
    ff('-i',temp/'installation.mp4','-i',temp/'calculator-camera.mp4','-filter_complex','[0:v]settb=1/30,setpts=N[a];[1:v]settb=1/30,setpts=N[b];[a][b]concat=n=2:v=1:a=0,fps=30,setsar=1',*h264,'-crf','14',*output,master)
    ff('-i', master, '-vf', 'scale=1280:720:flags=lanczos', *h264, '-crf', '19', *output, base.with_suffix('.mp4'))
    ff('-i', master, *h264, '-crf', '19', *output, str(base)+'-1080p.mp4')
    ff('-i', master, '-c:v', 'libsvtav1', '-preset', '6', '-crf', '37', '-svtav1-params', 'lp=4', *output, str(base)+'-1080p-av1.mp4')
    ff('-i', master, '-frames:v', '1', '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libwebp', '-quality', '88', base.with_suffix('.webp'))

files = sorted([*base.parent.glob('calculator*'), *base.parent.glob('instagram-remote-control*'), *base.parent.glob('paired-control*')])
manifest = Path(__file__).with_name('ios-ota-remote-control.sha256')
manifest.write_text(''.join(f'{sha256(file.read_bytes()).hexdigest()}  {file.relative_to(public)}\n' for file in files))
