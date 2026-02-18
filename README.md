# MyGo 插件 for Obsidian

一款轻量级 Obsidian 插件，可通过 Markdown 代码块渲染围棋棋盘，方便棋手在笔记写作时便捷地插入棋盘。

> **推荐**：如果你需要更完整的围棋记录管理功能，包括 SGF 格式支持、多分支变化树、编辑标记等高级功能，可以尝试 [Goban SGF for Obsidian](https://github.com/StinsonZhao/obsidian-plugin-goban-sgf/tree/main) 插件。

## 功能特性

- **易于使用**：简单的 markdown 代码块语法
- **可自定义**：多种样式和定位选项
- **可缩放**：可调整棋盘大小
- **标准坐标**：专业围棋棋盘坐标系统
- **步数编号**：自动在棋子上编号
- **简洁设计**：多种棋盘风格可供选择

## 安装方法

1. 从 GitHub 仓库下载最新版本
2. 将文件解压到 Obsidian 插件文件夹
3. 在 Obsidian 的社区插件设置中启用该插件

## 使用方法

创建一个语言设置为 `mygo` 的 markdown 代码块：


```mygo
site: left
style: classic
frame: yes
size: 80
note: 示例对局

# 走子序列
K16
Q4
D4
```


## 参数说明

| 参数 | 描述 | 默认值 | 选项 |
|------|------|--------|------|
| `site` | 棋盘对齐方式 | `left` | `left`, `right`, `center` |
| `style` | 棋盘风格 | `classic` | `classic`, `simple`, `modern`, `japanese`, `vintage`, `minimal` |
| `frame` | 显示坐标 | `yes` | `yes`, `no` |
| `size` | 棋盘缩放比例（百分比） | `100` | `40`-`100` |
| `note` | 棋盘下方的可选说明 | - | 任意文本 |

## 走子格式

使用标准围棋坐标表示法输入走子：
- 列：A-S（大写或小写）
- 行：1-19
- 示例：`K16`, `Q4`, `D4`

走子会在黑白之间交替，从黑棋开始。

## 棋盘风格

### Classic（经典）
传统木棋盘，棕色线条和坐标。

![Classic Style](docs/img/classic.png)

### Simple（简洁）
干净的黑白设计。

![Simple Style](docs/img/simple.png)

### Modern（现代）
浅蓝色棋盘，蓝绿色线条。

![Modern Style](docs/img/modern.png)

### Japanese（日式）
优雅的木棋盘，带有微妙的渐变。

![Japanese Style](docs/img/japanese.png)

### Vintage（复古）
带有复古感觉的纹理棋盘。

![Vintage Style](docs/img/vintage.png)

### Minimal（极简）
纯黑白极简设计。

![Minimal Style](docs/img/minimal.png)


## 坐标系统

插件使用标准围棋棋盘坐标系统：
- 水平坐标（顶部）：A-S
- 垂直坐标（左侧）：1-19
- 棋子放置在交叉点上，而不是方格中
- 棋子上显示步数编号，方便参考

## 故障排除

### 棋盘不渲染
- 确保代码块语言设置为 `mygo`
- 检查所有参数格式是否正确
- 验证走子坐标是否在 19x19 棋盘范围内

### 大小不改变
- 确保 `size` 参数在 40 到 100 之间
- 检查参数名称是否拼写正确

## 许可证

MIT 许可证

## 贡献

欢迎贡献！请随时提交 Pull Request。
