# 數位地球儀 Digital Earth Globe

給國中、高中地理與地球科學課用的互動地球儀：一顆地球，一次看一個主題——地圖投影、時區與航程、環流與洋流（延伸：聖嬰與反聖嬰）、地形與水文、氣候分區、板塊與地震、人文環境特色、航行模擬。

- 製作：BRO老師
- 網站：本版本庫的 GitHub Pages 網址（版本庫首頁右側「About」欄的連結）。用瀏覽器打開就能用，不必安裝任何東西。

## 老師怎麼用

- **上課投影、電子白板**：直接打開網址。建議用 Chrome、Edge 或 Safari；平板請橫拿。
- **放進 Google Sites**：插入 → 嵌入 → 依網址，貼上網址，選「整個網頁」。嵌入後畫面較小，建議另附一個「另開新分頁」的連結。
- **給學生**：網站上的「給學生」可以複製目前畫面的連結。
- 每一筆資料的出處與授權，在網站裡的「資料來源與授權」頁。

## 授權

數位地球儀由 BRO老師 製作，網站內容與程式碼採用
**創用 CC 姓名標示─非商業性─禁止改作 4.0 國際（CC BY-NC-ND 4.0）** 授權，條文全文見 [`LICENSE`](LICENSE)。

- 授權摘要（中文）：https://creativecommons.org/licenses/by-nc-nd/4.0/deed.zh-hant
- **可以**：上課使用；原樣截圖，或站上「匯出圖片」存下的圖，放進講義、學習單、校內考卷、簡報。請註明「數位地球儀（BRO老師）」並附上網站網址。
- **另外同意**：教學用途（非商業）可以在截圖上加註箭頭、圈選、編號或文字後發給學生，請保留畫面左下的出處小字。「匯出圖片」存下的圖也一樣，請保留圖下方的出處。
- **不可以**：拿去賣，或用在收費課程、出版品；把畫面或程式改過之後再公開分享。
- 商業使用、改作後散布或其他用途，請來信 ittforeducation@gmail.com ，或私訊 FB 粉專 https://www.facebook.com/share/1FYaBrJNcX/

**例外**：`data/` 內取自第三方的資料檔（政府開放資料、NOAA、Natural Earth、OpenStreetMap〔ODbL 1.0〕、GPCC、Beck 等、Hasterok 等、PB2002、Copernicus DEM、HydroSHEDS〔不得單獨取用、散布〕、USGS、Smithsonian 全球火山計畫〔限教育、非商業用途〕、ESA WorldCover 與 NASA 衛星影像、GHS-POP 人口網格、聯合國人口資料等）、依「翻轉地理教室」圖資繪製的部分（世界氣候分區「教學慣例」版的色塊；經原作者同意使用，請勿另行轉載），以及打包進網站的字型與程式庫，**不適用**上述授權，各依原授權或原權利人的同意條件；本專案無權就這些內容另行授權。逐項見 [`NOTICE`](NOTICE)，字型與程式庫的授權全文見 [`THIRD-PARTY-LICENSES.txt`](THIRD-PARTY-LICENSES.txt)。

### English summary

Except where otherwise noted, the original content and code of this site are licensed under the Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License (CC BY-NC-ND 4.0); the full legal code is in `LICENSE`. Attribution: "數位地球儀 Digital Earth Globe (BRO老師)", with a link to the site. As an additional permission, teachers may add arrows, circles, numbers or text to screenshots or exported images of this site and hand them out to students for non-commercial teaching, keeping the small credit line at the lower left of the screen (or the credits below an exported image). Third-party data in `data/`, parts drawn after maps by 翻轉地理教室 (used with the author's permission), and bundled fonts and libraries are NOT covered by this license; see `NOTICE`. The copyright holder of this project cannot grant any rights in them.

## 這個版本庫裡有什麼

這裡放的是**已經建置好的網站成品**（純靜態檔），GitHub Pages 直接從這裡發布，不需要另外建置。

- `index.html`：網站首頁
- `assets/`：網站程式、樣式與字型
- `data/`：地圖資料（出處見 `NOTICE` 與網站的「資料來源與授權」頁）
- `LICENSE`、`NOTICE`、`THIRD-PARTY-LICENSES.txt`：授權文件
- `.nojekyll`：讓 GitHub Pages 原樣發布這些檔（不要刪）

網站更新時，由製作者重新產生整份成品、整包覆蓋上傳。
