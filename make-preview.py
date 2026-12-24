from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
p=Path(__file__).parent
im=Image.new('RGB',(1200,630),'#111a15');d=ImageDraw.Draw(im)
for r in range(450,30,-3):
 c=int(20+(450-r)/450*18); d.ellipse((700-r,230-r,700+r,230+r),fill=(c,c+15,c+3))
font='/System/Library/Fonts/STHeiti Medium.ttc'
def txt(x,y,s,size,fill):d.text((x,y),s,font=ImageFont.truetype(font,size),fill=fill)
txt(64,60,'POCKET SONGBOOK',21,'#d5ef8d');txt(60,130,'Mr.Children',90,'#f2f5ed');txt(64,264,'演唱會口袋歌單',55,'#d5ef8d');txt(66,360,'把喜歡的歌，帶進現場。',32,'#d9e1d2')
d.line((66,455,1134,455),fill='#536548',width=2)
txt(66,493,'24 首精選  /  快速搜尋  /  收藏  /  日中個人筆記',26,'#c5d1bc');txt(66,571,'非官方樂迷工具 · 官方影片連結',18,'#a4b199')
im.save(p/'dist/assets/share-v1.png')
# A self-contained copy keeps search and notes available without a host.
html=(p/'dist/index.html').read_text()
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+(p/'dist/style.css').read_text()+'</style>')
html=html.replace('<script defer src="songs.js"></script>','').replace('<script defer src="app.js"></script>','')
html=html.replace('</body>','<script>'+(p/'dist/songs.js').read_text()+'</script><script>'+(p/'dist/app.js').read_text()+'</script></body>')
(p/'MrChildren-口袋歌單.html').write_text(html)
print('Share image:',im.size,'; standalone HTML ready')
