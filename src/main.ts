import './style.css'

const app = document.querySelector<HTMLElement>('#app')!

app.innerHTML = `
  <h1>境界値分析ツール</h1>
  <p>テスト設計者の境界値分析を支援するツールです。</p>
  <div class="field">
    <label for="item-name">項目名</label>
    <span class="field-note">任意</span>
    <input type="text" id="item-name">
  </div>
  <div class="field">
    <label for="min-value">最小値</label>
    <span class="field-note">必須</span>
    <input type="text" id="min-value">
  </div>
  <div class="field">
    <label for="max-value">最大値</label>
    <span class="field-note">必須</span>
    <input type="text" id="max-value">
  </div>`