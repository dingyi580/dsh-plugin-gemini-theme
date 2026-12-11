# dsh-plugin-gemini-theme

[English](README.md) | 中文

[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) Web 客户端的 Gemini 风格皮肤。

一张样式表,叠加在客户端自己的 `--dsw-*` 设计令牌之上。本插件不贡献任何 DOM、不占用插槽、不提供服务——装上就换个样子,卸掉完全恢复原貌,栈里其余部分察觉不到差别。

![首屏](assets/hero-dark.png)

## 安装

```sh
dsh plugin --profile web add dsh-plugin-gemini-theme
```

装完重启 `dsh web`。卸载同理:

```sh
dsh plugin --profile web remove dsh-plugin-gemini-theme
```

## 改了哪些地方

对话区底色与侧栏填充、侧栏的胶囊行与圆形图标按钮、新建会话胶囊、首屏问候语字号、输入框的圆角/填充/投影、输入框背后的蓝色光晕、空会话打开时的进场动画,以及滚动区域两端的渐隐。

明暗主题都覆盖,跟随客户端解析出的当前主题。

![会话页](assets/conversation-dark.png)

## 工作原理

样式表以 `<style>` 标签挂载在插件自身的生命周期上。规则通过 CSS Modules 编译出的类名形式命中目标——`[hash]_[local]`,所以规则写成 `[class*="_local"]`——这正是皮肤能活在被改造包之外的原因。它在所有功能包的样式表之前加载,因此组件规则一律带 `!important`。

这个子串匹配也是主要风险:`_local` 会命中任何恰好用了同名类的模块。可能波及第二个组件的规则,会用标签限定、`:has()` 匹配只有目标才包含的东西、或只有目标树才有的祖先来收窄。

配色与尺寸是从参考图逐像素采样得来,不是估计值;样式表中的注释记录了每个数字的来源。

## 已知限制

任何需要新增 DOM 的东西都超出样式表的能力范围,这里没有:

- 会话头部保持原样(标题、模式芯片、视图标签页),不会收进单个控件后面。
- 首屏问候语是客户端自己的那句,不会轮换。
- 侧栏以客户端决定的状态打开;皮肤不改变它的启动姿态和宽度。
- 生成回复时没有顶部进度条——那需要客户端并未发布的 DOM 信号。

## 参与开发

唯一需要改的文件是 `src/gemini-theme.css`——可读的样式源码。`client.js` 是构建产物，不要手改：

```sh
npm run build   # 零依赖；从 src/ + client.template.js 重新生成 client.js
```

`client.template.js` 是加载器外壳和挂载逻辑。CI 会检查 `client.js` 与源码同步，漂移则失败。

样式源码是从已发布的压缩包里还原的，原本记录每个数值出处的注释没能留下来。如果你手上还有带注释的原始 `gemini-theme.css`，直接替换 `src/gemini-theme.css` 重新构建即可。

## 许可证

MIT
