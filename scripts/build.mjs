// 零依赖构建：把 src/gemini-theme.css 嵌进 client.template.js 产出 client.js。
// 主题源码是可读 CSS；client.js 是产物，不要手改。
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const template = readFileSync(join(root, 'client.template.js'), 'utf8')
const css = readFileSync(join(root, 'src', 'gemini-theme.css'), 'utf8')

const TOKEN = '%GEMINI_THEME_CSS%'
if (template.split(TOKEN).length !== 2) {
  console.error(`client.template.js 里 ${TOKEN} 必须恰好出现一次`)
  process.exit(1)
}

// JSON.stringify 的转义规则恰好是 JS 字符串字面量的子集，确定性输出
const out = template.replace(TOKEN, () => JSON.stringify(css))
// 产物先过一遍语法检查再落盘：模板或 CSS 出问题时不留半个坏文件
new vm.Script(out, { filename: 'client.js' })
writeFileSync(join(root, 'client.js'), out)
console.log(`client.js 已生成（CSS ${css.length} 字符）`)
