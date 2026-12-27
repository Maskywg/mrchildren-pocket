// 依演出順序排列；第 22 首起為安可
window.SONGS = [
["kingsnake", "キングスネークの憂鬱", "きんぐすねーくのゆううつ", "King snake no yuutsu", "王蛇的憂鬱", "2026", "熱血", "", "專輯《産声》（2026）收錄曲。專輯的開場曲。"],
["fightclub", "FIGHT CLUB", "ファイトクラブ", "Fight club", "鬥陣俱樂部", "2015", "熱血", "", "專輯《REFLECTION》收錄曲。"],
["fastener", "ファスナー", "ふぁすなー", "Fastener", "拉鍊", "2002", "情歌", "", "專輯《IT'S A WONDERFUL WORLD》收錄曲。"],
['kurumi','くるみ','くるみ','Kurumi','胡桃','2003','前行','3Um_xMmE8OA','回望走過的路與錯過的選擇，在不完美中繼續尋找明天。'],
['saturday','Saturday','サタデー','Saturday','星期六','2026','希望','wC7STC6KIMU','2026 年 2 月配信的新歌，收錄於專輯《産声》；同年巡演「Saturday in the park」也以它為名。'],
['youthful','youthful days','','Youthful days','青春歲月','2001','熱血','l0n0hRasLw0','描繪熱戀的躍動與年輕時光裡鮮明的感受。'],
["usuba", "ウスバカゲロウ", "うすばかげろう", "Usubakagerou", "蟻蛉", "2026", "前行", "", "專輯《産声》（2026）收錄曲。"],
["glastonbury", "Glastonbury", "グラストンベリー", "Glastonbury", "格拉斯頓伯里", "2026", "熱血", "", "專輯《産声》（2026）收錄曲。"],
["roadmovie", "ロードムービー", "ろーどむーびー", "Road movie", "公路電影", "2000", "前行", "", "專輯《Q》收錄曲。"],
["heinetsu", "平熱", "へいねつ", "Heinetsu", "平常體溫", "2026", "希望", "", "專輯《産声》（2026）收錄曲。"],
["kindan", "禁断の実", "きんだんのみ", "Kindan no mi", "禁果", "2026", "情歌", "", "專輯《産声》（2026）收錄曲。"],
["shinkaron", "進化論", "しんかろん", "Shinkaron", "進化論", "2015", "前行", "", "專輯《REFLECTION》收錄曲。"],
["happysong", "Happy Song", "ハッピーソング", "Happy song", "快樂之歌", "2012", "希望", "", "專輯《[(an imitation) blood orange]》收錄曲。"],
["kuya", "空也上人", "くうやしょうにん", "Kuya shonin", "空也上人", "2026", "前行", "", "專輯《産声》（2026）收錄曲。"],
["stupidhero", "Stupid hero", "ステューピッドヒーロー", "Stupid hero", "傻英雄", "2026", "熱血", "", "專輯《産声》（2026）收錄曲。"],
["uminite", "海にて、心は裸になりたがる", "うみにてこころははだかになりたがる", "Umi nite kokoro wa hadaka ni naritagaru", "在海邊，心想要赤裸", "2018", "熱血", "", "專輯《重力と呼吸》收錄曲。"],
["hifu", "皮膚呼吸", "ひふこきゅう", "Hifu kokyu", "皮膚呼吸", "2018", "前行", "", "專輯《重力と呼吸》收錄曲。"],
["illbe", "I'LL BE", "アイルビー", "I'll be", "我會在", "1999", "前行", "", "專輯《DISCOVERY》收錄曲。"],
['again','Again','アゲイン','Again','再一次','2026','前行','-euyxC1IY1A','2026 年 1 月發表，TBS 日曜劇場《リブート》主題歌，收錄於專輯《産声》。'],
['s osei'.replace(' ',''),'蘇生','そせい','Sosei','甦醒','2002','前行','','面對未完成的夢想與挫折，讓重新開始的意志再次甦醒。'],
['ubugoe','産声','うぶごえ','Ubugoe','初啼','2026','希望','Yy94N8JUdEI','第 22 張原創專輯《産声》的同名曲，2026 年 3 月先行配信。'],
["wonderful", "It's a wonderful world", "イッツアワンダフルワールド", "It's a wonderful world", "美好的世界", "2002", "希望", "", "專輯《IT'S A WONDERFUL WORLD》收錄曲。"],
['ashioto','足音 ～Be Strong','あしおと','Ashioto be strong','足音','2014','前行','ShhoC3nHX8E','即使腳步不穩，也試著相信自己，與重要的人繼續往前。'],
["kazoku", "家族", "かぞく", "Kazoku", "家人", "2026", "情歌", "", "專輯《産声》（2026）收錄曲。專輯的最後一曲。"],
["kioku", "記憶の旅人", "きおくのたびびと", "Kioku no tabibito", "記憶的旅人", "2024", "情歌", "", "電影《青春18×2 通往有你的旅程》主題歌，2024 年 5 月配信。回望一段沒能說出口、也沒能留住的戀情，把遺憾與思念化為繼續往前走的力量。"],
['tomorrow','Tomorrow never knows','','Tomorrow never knows','明天無人知曉','1994','前行','Nxwt_s1lM04','在迷惘、青春與失去之間，尋找自己的方向。']
].map(([id,title,kana,roman,zh,year,mood,video,summary])=>({id,title,kana,roman,zh,year,mood,video,summary}));
window.SONGS.forEach((s,i)=>{s.no=i+1;s.encore=i>=21});
// 非官方上傳的影片（按鈕會標明）
const FAN_VIDEOS={"kingsnake":"vt-KpOkG2YY","fightclub":"zhVWd-9tgpM","fastener":"4inf6XY7KKY","glastonbury":"PJp76WUnR4Y","roadmovie":"-nU9CdJG6FI","heinetsu":"eEDk6LksRzc","shinkaron":"GMAeRyH67RM","happysong":"KfY7pjeVNnc","kuya":"Q8TbjSvS_3k","uminite":"IFtr-qbhRlU","hifu":"3_fH9YUECwA","illbe":"umFgSXzUghw","sosei":"rOFP-FEgOto","wonderful":"aPGiLHMeHeA","kioku":"u6I35rnHHEY","usuba":"LqEO6evPDcs"};
window.SONGS.forEach(s=>{if(FAN_VIDEOS[s.id])s.fanVideo=FAN_VIDEOS[s.id]});
// 翻唱版本（非原唱，按鈕會標明）
const COVER_VIDEOS={kindan:'adMDUfL4HLY',stupidhero:'NziXu6wU4SU',kazoku:'0iIML8zOZEk'};
window.SONGS.forEach(s=>{if(COVER_VIDEOS[s.id])s.coverVideo=COVER_VIDEOS[s.id]});
// 歌單上的 🤍 記號與台灣場加唱
const MARKED=[1,4,5,6,19,23,25,26];
window.SONGS.forEach(s=>{s.marked=MARKED.includes(s.no);s.extra=s.id==='kioku'});
// Uta-Net（授權歌詞網站）的歌曲頁編號
const LYRIC_PAGES={"kingsnake":390125,"fightclub":187722,"fastener":15627,"kurumi":18170,"saturday":388593,"youthful":14876,"usuba":390124,"glastonbury":390123,"roadmovie":13285,"heinetsu":390121,"kindan":390122,"shinkaron":187715,"happysong":138838,"kuya":390120,"stupidhero":390119,"uminite":256454,"hifu":256448,"illbe":11912,"again":386541,"sosei":15623,"ubugoe":389026,"wonderful":15632,"ashioto":173966,"kazoku":390116,"kioku":353959,"tomorrow":7680};
window.SONGS.forEach(s=>s.lyrics='https://www.uta-net.com/song/'+LYRIC_PAGES[s.id]+'/');
