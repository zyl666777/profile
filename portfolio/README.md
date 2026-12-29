# 個人作品集網站

1. 用 VS Code 打開 `site/profile.js`，在引號裡填上個人資料。
2. 直接用瀏覽器打開 `site/index.html` 看結果，不用安裝任何東西。
3. 公開前把 `profile.js` 的 `SHOW_BLANKS` 改成 `false`，沒填的欄位就會隱藏。
4. 放上 GitHub Pages：建立名為 `zyl666777.github.io` 的公開 repo，把 `site` 裡的檔案（不含 `site` 資料夾本身）放進去並推送，再到 Settings → Pages 選 `main` 分支。

作品文字在 `index.html`，顏色在 `style.css` 最上面。

## 頁面怎麼分

所有頁面都在 `index.html`，每個 `class="view"` 的區塊是一頁，網址 `#` 後面的名稱就是該區塊的 `id`。例如 `#system` 是系統架構，`#work-api` 是後端作品。

## 新增學習筆記

打開 `site/profile.js`，在最下面的 `NOTES` 加一筆：日期、主題、學到什麼、動手做了什麼。考試版本改 `EXAM`。
