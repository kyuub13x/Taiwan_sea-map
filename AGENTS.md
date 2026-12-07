# AGENTS.md — 台灣看海圖鑑

## 1. 專案目的
以繁體中文介紹台灣「免費入場」的看海地點(漁港、沙灘、礁岩、步道、海濱公園),每頁一個地點,說明特色、交通、最佳時段,並附 Google Maps 星星評分。純靜態網站,部署於 GitHub Pages。

## 2. 技術限制
- 只用 HTML + CSS + 原生 JavaScript,不使用框架、建置工具或 CDN。
- 樣式只寫在 assets/style.css,禁止行內 style。
- 首頁卡片由 assets/app.js 讀取 data/pages.js(全域變數 PAGES、CATEGORIES)產生。
- 不使用 fetch,確保雙擊 index.html 即可瀏覽。

## 3. 收錄標準
- 只收「免費入場」的地點。停車費不算門票,但要在資訊卡註明。
- 需要門票的地點不收;不確定是否免費時,先不上架。

## 4. 視覺風格
- 主色 #0E6BA8(海藍),底色 #F3F9FC,強調色 #F5A623(夕陽橘),星星顏色 #F5A623。
- 內文 16px,行高 1.8,內容寬度最大 760px 置中。手機優先,斷點 768px。
- 語氣親切簡潔,不用誇張形容詞。

## 5. 分類與檔名
- 分類代碼:harbor(漁港)、beach(沙灘)、rock(礁岩岬角)、trail(步道棧橋)、park(海濱公園)。
- 內容頁放 pages/,命名:分類-英文短名.html(小寫、連字號)。例:harbor-nanliao.html
- 圖片放 assets/img/,檔名與頁面同名;每張圖都要 alt。

## 6. 星星評分規則(最重要,不可搞混)
- 評分來源一律是 Google Maps,由使用者親自查詢後提供。不得使用 Tripadvisor、部落格、新聞或其他平台的分數。
- 每頁必須有「Google Maps 評分」區塊,包含:星數(0~5,一位小數)、評論數、查詢日期。
- 星星用 HTML 屬性呈現:<span class="stars" data-rating="4.2"></span>,由 app.js 自動畫出 ★ 與 ☆。
- 使用者沒提供分數時:data-rating 留空,顯示「待確認」,不可編造,也不可拿別的平台代替。
- 評分會變動,一律標註查詢日期。
- data/pages.js 的 rating、reviews、ratingDate 要與頁面一致。

## 7. 頁面結構(必須依 templates/place-template.html)
1. header:站名與導覽列
2. h1:地點名稱(每頁只能一個)
3. 摘要:一句話介紹 + 標籤(分類、縣市)
4. Google Maps 評分區塊(星星、評論數、查詢日期、地圖連結)
5. 資訊卡:地址、入場費、停車、開放時間
6. 正文(h2):特色、最佳時段、怎麼玩、注意事項
7. 網友評價摘要:優點與缺點,用自己的話整理
8. footer:最後更新日期(YYYY-MM-DD)

## 8. 新增頁面流程
1. 複製 templates/place-template.html 到 pages/ 並依規則命名。
2. 填完所有欄位;停車、開放時間、最佳時段等會變動或不確定的資訊,統一寫「依現場狀況為主」,不可編造。
3. 在 data/pages.js 的 PAGES 新增:
   {title:"",category:"",file:"",summary:"",region:"",rating:0,reviews:0,ratingDate:"YYYY-MM",date:""}
   rating 未知時用 null。
4. 開啟 index.html,確認卡片與星星正常、分類篩選可用、連結可點。
5. 更新 README.md 的頁面清單。

## 9. AI 行為規則
- 修改前先讀本文件與至少一個既有頁面。
- AI 無法即時查看 Google Maps。評分、評論數、地址、評論重點由使用者提供。
- 不確定的非評分資訊一律寫「依現場狀況為主」;只有星星評分缺資料時才寫「待確認」。
- 評論要用自己的話整理,不得逐字複製,不得放評論者姓名,也不要寫出個別商家的價格細節。
- 不刪除或改名既有頁面,除非使用者要求。一次只做被要求的變更。
- 完成後列出:新增/修改的檔案、需使用者確認的事項。

## 10. 完成檢查清單
- [ ] 免費入場  - [ ] 檔名與分類正確  - [ ] 只有一個 h1  - [ ] 圖片有 alt
- [ ] 星星為 Google Maps 分數且有查詢日期  - [ ] pages.js 已更新  - [ ] 手機寬度正常
