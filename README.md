# React Rainbow Menu

🌈 **@xiaorunbao/react-rainbow-menu** - 高性能 React 彩虹菜单组件，支持多层嵌套子菜单、流畅动画和主题定制。

[![npm version](https://img.shields.io/npm/v/@xiaorunbao/react-rainbow-menu.svg)](https://www.npmjs.com/package/@xiaorunbao/react-rainbow-menu)
[![license](https://img.shields.io/npm/l/@xiaorunbao/react-rainbow-menu.svg)](https://github.com/xiaorunbao/react-rainbow-menu/blob/master/LICENSE)
[![downloads](https://img.shields.io/npm/dt/@xiaorunbao/react-rainbow-menu.svg)](https://www.npmjs.com/package/@xiaorunbao/react-rainbow-menu)

## ✨ 核心特性

### 🎯 为什么选择 Rainbow Menu?

- 🚀 **开箱即用** - 零配置启动，3 行代码实现径向菜单
- 🎨 **高度可定制** - CSS 变量驱动主题系统，支持深色模式
- 💫 **流畅动画** - 内置 fade/scale/rotate 动画，支持组合使用
- 🔥 **性能优化** - GPU 加速动画，60fps 流畅体验
- 📱 **移动端友好** - 触摸优化，完美适配各种屏幕尺寸
- 🧩 **TypeScript** - 完整类型定义，智能提示友好
- 🌳 **无限层级** - 支持多层嵌套子菜单，带返回导航
- ⚡ **轻量级** - Gzip 后 < 10KB，零依赖

## 🎮 在线演示

👉 [交互式 Demo](https://xiaorunbao.github.io/storybook/) | 📖 [Storybook 文档](https://xiaorunbao.github.io/react-rainbow-menu/)

![Rainbow Menu Demo](https://raw.githubusercontent.com/xiaorunbao/react-rainbow-menu/master/demo.gif)

## 📦 快速安装

```bash
# npm
npm install @xiaorunbao/react-rainbow-menu

# yarn
yarn add @xiaorunbao/react-rainbow-menu

# pnpm
pnpm add @xiaorunbao/react-rainbow-menu
```

## 🚀 5 分钟上手

### 基础用法：圆点按钮触发器

最常用的场景 - 点击圆形按钮弹出菜单，菜单位置与按钮中心完全对齐。

```tsx
import React, { useState, useRef } from 'react';
import { Menu, MenuItem, SubMenu } from '@xiaorunbao/react-rainbow-menu';

function App() {
  const [show, setShow] = useState(false);
  const [position, setPosition] = useState({ x: 200, y: 200 });
  const circleRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 点击圆点按钮时计算精确中心位置
  const handleCircleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  
    if (!circleRef.current || !containerRef.current) return;
  
    // 获取按钮的边界矩形
    const buttonRect = circleRef.current.getBoundingClientRect();
    // 获取容器的边界矩形（用于坐标转换）
    const containerRect = containerRef.current.getBoundingClientRect();
  
    // 计算按钮相对于容器的中心坐标
    const centerX = buttonRect.left - containerRect.left + buttonRect.width / 2;
    const centerY = buttonRect.top - containerRect.top + buttonRect.height / 2;
  
    setPosition({ x: centerX, y: centerY });
    setShow(!show);
  };

  return (
    <div 
      ref={containerRef}
      style={{ width: '100vw', height: '100vh', position: 'relative' }}
      onClick={() => setShow(false)} // 点击其他区域关闭菜单
    >
      {/* 64px 圆形触发按钮 */}
      <div
        ref={circleRef}
        onClick={handleCircleClick}
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          position: 'absolute',
          left: '200px',
          top: '200px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '14px',
          fontWeight: 'bold',
          boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
          transition: 'all 0.2s ease',
          userSelect: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.08)';
          e.currentTarget.style.boxShadow = '0 12px 32px rgba(102, 126, 234, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(102, 126, 234, 0.4)';
        }}
      >
        菜单
      </div>

      {/* 径向菜单 - 中心与按钮对齐 */}
      <Menu
        show={show}
        centerX={position.x}
        centerY={position.y}
        innerRadius={50}   // 内圈半径
        outerRadius={110}  // 外圈半径
        maxLayers={2}      // 最大嵌套层数
        animation="scale"  // 缩放动画
      >
        <MenuItem data="home" onItemClick={() => console.log('首页')}>
          🏠 首页
        </MenuItem>
    
        <MenuItem data="profile" onItemClick={() => console.log('个人中心')}>
          👤 个人中心
        </MenuItem>
    
        <SubMenu
          data="tools"
          itemView="🛠️ 工具箱"
          displayView="← 返回"
          displayPosition="center"
        >
          <MenuItem data="calc" onItemClick={() => console.log('计算器')}>
            🧮 计算器
          </MenuItem>
      
          <MenuItem data="notes" onItemClick={() => console.log('笔记')}>
            📝 笔记
          </MenuItem>
        </SubMenu>

        <MenuItem data="settings" onItemClick={() => console.log('设置')}>
          ⚙️ 设置
        </MenuItem>
      </Menu>
    </div>
  );
}

export default App;
```

### 右键上下文菜单

适用于桌面应用的右键菜单场景。

```tsx
<div
  onContextMenu={(e) => {
    e.preventDefault(); // 阻止浏览器默认右键菜单
    setPosition({ x: e.clientX, y: e.clientY });
    setShow(true);
  }}
  onClick={() => setShow(false)}
  style={{ width: '100vw', height: '100vh' }}
>
  <Menu
    show={show}
    centerX={position.x}
    centerY={position.y}
    innerRadius={75}
    outerRadius={150}
    animation={['fade', 'scale']}
    animationTimeout={150}
    drawBackground // 显示半透明背景圆
  >
    <MenuItem>复制</MenuItem>
    <MenuItem>粘贴</MenuItem>
    <SubMenu itemView="更多选项">
      <MenuItem>设置</MenuItem>
      <MenuItem>帮助</MenuItem>
    </SubMenu>
  </Menu>
</div>
```

## 🎨 主题定制

### 使用 CSS 变量自定义样式

```css
/* 全局默认主题 */
:root {
  --rrm-color: #667eea;              /* 主色调 */
  --rrm-background-color: rgba(255, 255, 255, 0.95); /* 背景色 */
  --rrm-item-border-radius: 8px;     /* 菜单项圆角 */
  --rrm-item-font-size: 14px;        /* 字体大小 */
  --rrm-item-padding: 8px;           /* 内边距 */
}

/* 深色模式 */
[data-theme="dark"] {
  --rrm-color: #818cf8;
  --rrm-background-color: rgba(15, 23, 42, 0.95);
}

/* 自定义渐变背景 */
.rainbow-menu-custom {
  --rrm-background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
```

### 单独控制菜单项样式

```tsx
<MenuItem
  data="special"
  style={{ fill: '#ef4444' }} // SVG fill 属性
  onItemClick={handleClick}
>
  <span style={{ fontWeight: 'bold', color: 'white' }}>
    ⭐ 特殊项
  </span>
</MenuItem>
```

## 📚 API 参考

### Menu 组件

| 属性                 | 类型                  | 默认值      | 说明              |
| -------------------- | --------------------- | ----------- | ----------------- |
| `show`             | `boolean`           | `false`   | 控制菜单显示/隐藏 |
| `centerX`          | `number`            | `0`       | 菜单中心 X 坐标   |
| `centerY`          | `number`            | `0`       | 菜单中心 Y 坐标   |
| `innerRadius`      | `number`            | `60`      | 内圈半径 (px)     |
| `outerRadius`      | `number`            | `120`     | 外圈半径 (px)     |
| `animation`        | `string \| string[]` | `"fade"`  | 动画类型          |
| `animationTimeout` | `number`            | `150`     | 动画时长 (ms)     |
| `maxLayers`        | `number`            | `3`       | 最大嵌套层数      |
| `drawBackground`   | `boolean`           | `false`   | 显示背景圆        |
| `theme`            | `'light' \| 'dark'`  | `'light'` | 主题模式          |

#### 动画类型

- `fade` - 淡入淡出
- `scale` - 缩放效果
- `rotate` - 旋转效果

**组合使用**: `animation={['fade', 'scale']}` 同时应用多种动画

### MenuItem 组件

| 属性            | 类型                             | 说明                     |
| --------------- | -------------------------------- | ------------------------ |
| `data`        | `any`                          | 附加数据，传递给回调函数 |
| `onItemClick` | `(event, index, data) => void` | 点击事件处理             |
| `style`       | `React.CSSProperties`          | 自定义样式               |

**回调参数说明**:

- `event`: React 鼠标事件对象
- `index`: 菜单项索引 (从 0 开始)
- `data`: 通过 `data` 属性传入的数据

### SubMenu 组件

| 属性                | 类型                   | 默认值        | 说明                 |
| ------------------- | ---------------------- | ------------- | -------------------- |
| `itemView`        | `string \| ReactNode` | -             | 在父菜单中显示的内容 |
| `displayView`     | `string \| ReactNode` | `"← Back"` | 返回按钮文字/组件    |
| `displayPosition` | `DisplayPosition`    | `"center"`  | 返回按钮位置         |
| `data`            | `any`                | -             | 附加数据             |
| `onItemClick`     | `function`           | -             | 子菜单项点击回调     |
| `onDisplayClick`  | `function`           | -             | 返回按钮点击回调     |

#### DisplayPosition 可选值

- `"center"` - 中心圆形返回按钮
- `"top"` / `"bottom"` / `"left"` / `"right"` - 对应方向的返回按钮

## 🎯 应用场景

### ✅ 最适合的场景

- **🖥️ 桌面应用** - 右键上下文菜单、工具面板
- **📱 移动端 APP** - 浮动操作按钮 (FAB)、手势菜单
- **🎮 游戏界面** - 技能轮盘、道具选择器
- **🎨 设计工具** - 颜色选择器、画笔选项
- **📊 数据可视化** - 图表交互控件
- **🛒 电商网站** - 快速筛选、排序选项

### 💡 最佳实践

#### 1. 精确居中对齐

```typescript
// ✅ 推荐：使用 getBoundingClientRect() 计算精确中心
const handleClick = (e: React.MouseEvent, triggerRef: RefObject<HTMLDivElement>) => {
  if (!triggerRef.current) return;
  
  const rect = triggerRef.current.getBoundingClientRect();
  const parentRect = containerRef.current?.getBoundingClientRect();
  
  if (parentRect) {
    const centerX = rect.left - parentRect.left + rect.width / 2;
    const centerY = rect.top - parentRect.top + rect.height / 2;
    setPosition({ x: centerX, y: centerY });
  }
};
```

#### 2. 性能优化建议

```tsx
// ✅ 使用 useCallback 避免重复创建函数
const handleItemClick = useCallback((event, index, data) => {
  console.log('Clicked:', data);
  setShow(false);
}, []);

// ✅ 合理设置 maxLayers 避免过深嵌套
<Menu maxLayers={2}> {/* 推荐不超过 3 层 */}

// ✅ 使用 CSS transform 而非 top/left 进行动画
// (库内部已优化，无需额外处理)
```

#### 3. 无障碍访问 (A11y)

```tsx
<MenuItem
  role="menuitem"
  aria-label="保存文件"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleSave();
    }
  }}
  onItemClick={handleSave}
>
  💾 保存
</MenuItem>
```

## 🔄 从 v1.x 升级到 v2.x

如果你正在使用旧版本 `@spaceymonk/react-radial-menu`，迁移非常简单：

```bash
# 卸载旧包
npm uninstall @spaceymonk/react-radial-menu

# 安装新包
npm install @xiaorunbao/react-rainbow-menu
```

**代码改动**:

```diff
- import { Menu, MenuItem, SubMenu } from '@spaceymonk/react-radial-menu';
+ import { Menu, MenuItem, SubMenu } from '@xiaorunbao/react-rainbow-menu';
```

API 完全兼容，无需修改任何业务逻辑！✨

## 🐛 常见问题

### Q: 菜单位置偏移不正确？

**A**: 确保使用 `getBoundingClientRect()` 计算相对坐标，而不是直接使用 `clientX/clientY`。

```typescript
// ❌ 错误：直接使用鼠标坐标（如果容器不是全屏）
setPosition({ x: e.clientX, y: e.clientY });

// ✅ 正确：减去容器的偏移量
const offset = containerRef.current?.getBoundingClientRect();
if (offset) {
  setPosition({
    x: e.clientX - offset.left,
    y: e.clientY - offset.top
  });
}
```

### Q: 如何在菜单外部点击时关闭？

**A**: 库不会自动关闭菜单，你需要自己管理状态：

```tsx
<div onClick={() => setShow(false)}>
  <Menu show={show}>
    <MenuItem onItemClick={() => setShow(false)}>
      点击关闭
    </MenuItem>
  </Menu>
</div>
```

### Q: 子菜单不显示？

**A**: 确保每个层级的子菜单至少有 2 个子元素：

```tsx
<SubMenu itemView="Parent">
  {/* ✅ 至少需要 2 个子元素 */}
  <MenuItem>Child 1</MenuItem>
  <MenuItem>Child 2</MenuItem>
</SubMenu>
```

### Q: 动画卡顿怎么办？

**A**: 尝试以下优化：

1. 减小 `innerRadius` 和 `outerRadius`
2. 降低 `animationTimeout` 到 100-120ms
3. 使用单一动画而非组合动画
4. 确保 `maxLayers` 不超过 3

## 📊 性能基准

| 指标                 | 数值               |
| -------------------- | ------------------ |
| **Gzip 大小**  | ~8KB               |
| **首次渲染**   | < 16ms             |
| **动画帧率**   | 60 FPS             |
| **内存占用**   | ~2MB               |
| **最大层级数** | 无限制 (推荐 ≤ 3) |

*测试环境: Chrome 120, MacBook Pro M1, 5 个菜单项*

## 🤝 贡献指南

我们欢迎所有形式的贡献！请查看 [贡献指南](CONTRIBUTING.md) 了解详情。

### 开发环境搭建

```bash
# 克隆仓库
git clone https://github.com/xiaorunbao/react-rainbow-menu.git
cd react-rainbow-menu

# 安装依赖
npm install

# 启动开发服务器 (Storybook)
npm run storybook

# 构建生产版本
npm run rollup
```

📄 许可证

[MIT License](LICENSE) © 2024 [xiaorunbao](https://github.com/xiaorunbao)

---

## 🙏 致谢

感谢 [spaceymonk](https://github.com/spaceymonk) 创建了原始的 react-radial-menu 项目，本库在其基础上进行了功能增强和优化。

---

<div align="center">
