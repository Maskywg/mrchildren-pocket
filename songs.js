window.SONGS = [
['saturday','Saturday','サタデー','Saturday','星期六','2026','希望','wC7STC6KIMU','2026 年 2 月配信的新歌，收錄於專輯《産声》；同年巡演「Saturday in the park」也以它為名。'],
['again','Again','アゲイン','Again','再一次','2026','前行','-euyxC1IY1A','2026 年 1 月發表，TBS 日曜劇場《リブート》主題歌，收錄於專輯《産声》。'],
['ubugoe','産声','うぶごえ','Ubugoe','初啼','2026','希望','Yy94N8JUdEI','第 22 張原創專輯《産声》的同名曲，2026 年 3 月先行配信。'],
['hanabi','HANABI','はなび','Hanabi','煙火','2008','希望','EXxaBXKjl6Q','在失落與自我懷疑之中，重新感受相遇帶來的力量。'],
['owari','終わりなき旅','おわりなきたび','Owari naki tabi','無盡的旅程','1998','前行','QCiERL2m3Ss','把人生看作持續前進的旅程，面對未知仍選擇跨出一步。'],
['tomorrow','Tomorrow never knows','','Tomorrow never knows','明天無人知曉','1994','前行','Nxwt_s1lM04','在迷惘、青春與失去之間，尋找自己的方向。'],
['innocent','innocent world','','Innocent world','純真世界','1994','希望','rfVhsgCqG0I','在成長與現實的縫隙裡，回望純真，也試著重新出發。'],
['shirushi','しるし','しるし','Shirushi','印記','2006','情歌','xXA5StMti8c','凝視親密關係的脆弱與珍貴，描繪彼此留下的情感印記。'],
['dakishimetai','抱きしめたい','だきしめたい','Dakishimetai','想擁抱你','1992','情歌','qiUgB0S-1Dc','以溫柔的守護心情，表達想陪伴重要之人的願望。'],
['kurumi','くるみ','くるみ','Kurumi','胡桃','2003','前行','3Um_xMmE8OA','回望走過的路與錯過的選擇，在不完美中繼續尋找明天。'],
['gift','GIFT','ギフト','Gift','禮物','2008','希望','wZlgIGsT-Ns','從競爭與差異走向理解，把共同經歷看作送給彼此的禮物。'],
['seesaw','シーソーゲーム ～勇敢な恋の歌～','しーそーげーむ','See saw game','蹺蹺板遊戲／勇敢的戀歌','1995','熱血','mOJIchNt3RY','用輕快而帶點幽默的視角，描繪戀愛中的起伏與勇氣。'],
['ashioto','足音 ～Be Strong','あしおと','Ashioto be strong','足音','2014','前行','ShhoC3nHX8E','即使腳步不穩，也試著相信自己，與重要的人繼續往前。'],
['sign','Sign','サイン','Sign','徵兆','2004','情歌','','從日常細節與相處的痕跡，感受愛與連結。'],
['namonaki','名もなき詩','なもなきうた','Na mo naki uta','無名的詩','1996','熱血','','接受愛與人生不總是整齊完美，在真實的自己之中尋找關係。'],
['hero','HERO','ヒーロー','Hero','英雄','2002','情歌','','比起宏大的英雄形象，更在意能否守護身邊重要的人。'],
['365','365日','さんびゃくろくじゅうごにち','Sanbyaku rokuju go nichi','三百六十五日','2010','情歌','','以每天累積的思念，描繪長久而安靜的愛。'],
['esora','エソラ','えそら','Esora','空想','2008','熱血','','用繽紛、輕快的想像力，從日常的束縛裡找到自由。'],
['youthful','youthful days','','Youthful days','青春歲月','2001','熱血','','描繪熱戀的躍動與年輕時光裡鮮明的感受。'],
['himawari','himawari','ひまわり','Himawari','向日葵','2017','情歌','','把愛、傷痛與追尋交織在一起，描繪仍想靠近重要之人的心情。'],
['kuchibue','口笛','くちぶえ','Kuchibue','口哨','2000','情歌','','以溫暖、日常的氣息，描繪兩人並肩生活的幸福。'],
['andilove','and I love you','','And I love you','而我愛你','2005','情歌','','在不安與有限的人生中，選擇坦率表達愛。'],
['s osei'.replace(' ',''),'蘇生','そせい','Sosei','甦醒','2002','前行','','面對未完成的夢想與挫折，讓重新開始的意志再次甦醒。'],
['irodori','彩り','いろどり','Irodori','色彩','2007','希望','','從平凡的工作與生活裡，看見自己和他人之間的連結。'],
['fan','fanfare','ファンファーレ','Fanfare','號角','2009','熱血','','以冒險與啟程的意象，鼓勵自己迎向更寬廣的世界。'],
['mik an'.replace(' ',''),'未完','みかん','Mikan','未完成','2015','熱血','','面對尚未完成的自己，仍保留突破限制與再次出發的衝動。'],
['birthday','Birthday','バースデー','Birthday','生日','2020','希望','','把生命中的陪伴與重新開始，視作值得珍惜的時刻。']
].map(([id,title,kana,roman,zh,year,mood,video,summary])=>({id,title,kana,roman,zh,year,mood,video,summary}));
// Uta-Net（授權歌詞網站）的歌曲頁編號
const LYRIC_PAGES={hanabi:70478,owari:10568,tomorrow:7680,innocent:7632,shirushi:47751,dakishimetai:2951,kurumi:18170,gift:69262,seesaw:8612,ashioto:173966,sign:19112,namonaki:8944,hero:16528,365:105563,esora:73972,youthful:14876,himawari:233184,kuchibue:12253,andilove:26531,sosei:15623,irodori:52376,fan:87822,mikan:187723,birthday:282273,saturday:388593,again:386541,ubugoe:389026};
window.SONGS.forEach(s=>s.lyrics='https://www.uta-net.com/song/'+LYRIC_PAGES[s.id]+'/');
