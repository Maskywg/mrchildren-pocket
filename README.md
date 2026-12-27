# Mr.Children 演唱會口袋歌單

26 首歌曲的繁體中文速查網頁。靜態網站檔案在 `dist/`；`MrChildren-口袋歌單.html` 為可獨立開啟的單檔版本。

功能：日文、假名、中文、羅馬字搜尋、心情篩選、年代排序、收藏、最近開啟與現場大字模式。收藏及最近開啟紀錄只保留在目前瀏覽器，不跨裝置同步。file:// 的儲存行為依瀏覽器而異。

不含完整歌詞或逐句翻譯。每首歌附 Uta-Net 歌詞頁連結；使用者可自行貼上歌詞，只存在自己的瀏覽器（localStorage `mc-lyrics`）。摘要為編輯意境解讀；中文歌名為搜尋用意譯，並非官方譯名。沒有內嵌播放器、音訊下載或自動播放。影片需連網；目前有 7 首官方影片直連、16 首網友上傳影片（按鈕標示「非官方」，可能失效），其餘 3 首為網友翻唱（按鈕標示「翻唱」）。曲目與順序依 2026-12-26 演出（樂迷整理，非官方公布）；不是完整曲庫。

資料參考：
- https://www.mrchildren.jp/disco/
- https://www.mrchildren.jp/disco/album/album27.html
- https://www.mrchildren.jp/disco/album/album18.html
- https://www.youtube.com/user/MrChildren
- 各首已核對官方 MV 的來源即為 songs.js 內影片 ID 所對應的 YouTube 影片頁。

整理日期：2026-12-26 (Asia/Taipei)。來源連結核對不代表已觀看或播放全部影片。

## 本機預覽

在此目錄執行 `python3 -m http.server 8765 --directory dist`，開啟 http://localhost:8765/。

`python3 make-preview.py` 重新產生 1200×630 分享圖和單檔版，使用 Pillow 與 macOS 黑體。網站本身無需安裝依賴。

## 線上版

https://maskywg.github.io/mrchildren-pocket/ （`gh-pages` 分支 = `dist/`，更新：`git subtree push --prefix dist origin gh-pages`）

## 樂團歷史副頁

`dist/history.html`（分享圖 `dist/assets/history-share.png`），主頁右上方「樂團故事」連結。
