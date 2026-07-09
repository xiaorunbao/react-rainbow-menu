import { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { MenuItem, SubMenu } from "../components";
import Menu from "../components/Menu";

import "./Demo.stories.css";

export default {
  title: "Examples/Enhanced Menu with Selection State",
  component: Menu,
} as Meta<typeof Menu>;

export const EnhancedSelectionExample: StoryObj = {
  render: () => {
    const [show, setShow] = React.useState(false);
    const [selectedInfo, setSelectedInfo] = React.useState<{id: string, label: string, layer: number} | null>(null);
    
    return (
      <div className="demo-wrapper" style={{ background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)' }}>
        <h1 style={{ 
          fontSize: '28px', 
          marginBottom: '10px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontWeight: 'bold'
        }}>
          ✨ 增强版径向菜单 - 选中状态
        </h1>
        
        <p style={{ color: '#64748b', fontSize: '16px', marginBottom: '20px' }}>
          点击任意菜单项查看<strong style={{color: '#2563eb'}}>选中状态效果</strong> | 支持多层导航 | 平滑动画过渡
        </p>

        {/* 当前选中状态显示 */}
        <div style={{
          padding: '12px 20px',
          background: selectedInfo ? '#dbeafe' : '#f1f5f9',
          borderRadius: '8px',
          marginBottom: '20px',
          borderLeft: `4px solid ${selectedInfo ? '#2563eb' : '#94a3b8'}`,
          transition: 'all 0.3s ease'
        }}>
          <strong style={{ color: selectedInfo ? '#1e40af' : '#64748b' }}>
            {selectedInfo ? `🎯 已选中: ${selectedInfo.label} (第${selectedInfo.layer + 1}层)` : '📍 未选中任何项'}
          </strong>
        </div>
        
        <div
          onClick={() => setShow(!show)}
          onContextMenu={(e: React.MouseEvent<HTMLDivElement>) => {
            e.preventDefault();
            setShow(true);
          }}
          className="menu-wrapper"
          style={{ 
            width: "100%", 
            height: "650px", 
            position: "relative",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at center, #f8fafc 0%, #e2e8f0 100%)',
            borderRadius: '16px',
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)',
            cursor: 'pointer'
          }}
        >
          <Menu
            show={show}
            innerRadius={65}
            outerRadius={125}
            centerX={350}
            centerY={300}
            maxLayers={3}
            animation="fade"
            animationTimeout={150}
          >
            {/* ===== 第1层：主菜单 ===== */}
            <MenuItem 
              data="home" 
              onItemClick={(e, i, d) => setSelectedInfo({id: 'home', label: '🏠 首页', layer: 0})}
              style={{ fill: '#fef3c7' }}
            >
              <span style={{ fontSize: '13px' }}>🏠 首页</span>
            </MenuItem>

            <MenuItem 
              data="profile" 
              onItemClick={(e, i, d) => setSelectedInfo({id: 'profile', label: '👤 个人中心', layer: 0})}
              style={{ fill: '#dbeafe' }}
            >
              <span style={{ fontSize: '13px' }}>👤 个人</span>
            </MenuItem>

            {/* 子菜单：工具箱 */}
            <SubMenu
              data="tools-submenu"
              displayPosition="center"
              itemView={
                <span style={{ fontSize: '13px', fontWeight: '600', color: '#059669' }}>🛠️ 工具箱 →</span>
              }
              displayView={<span style={{ fontSize: '11px', color: '#dc2626', fontWeight: 'bold' }}>← 返回</span>}
              onItemClick={(e, i, d) => setSelectedInfo({id: 'tools', label: '🛠️ 工具箱', layer: 0})}
              style={{ fill: '#d1fae5' }}
            >
              {/* 第2层：工具项 */}
              <MenuItem 
                data="calculator"
                onItemClick={(e, i, d) => setSelectedInfo({id: 'calculator', label: '🧮 计算器', layer: 1})}
                style={{ fill: '#fce7f3' }}
              >
                <span style={{ fontSize: '12px' }}>🧮 计算器</span>
              </MenuItem>

              <MenuItem 
                data="notes"
                onItemClick={(e, i, d) => setSelectedInfo({id: 'notes', label: '📝 笔记', layer: 1})}
                style={{ fill: '#e0e7ff' }}
              >
                <span style={{ fontSize: '12px' }}>📝 笔记</span>
              </MenuItem>

              {/* 深层子菜单：高级功能 */}
              <SubMenu
                data="advanced-submenu"
                displayPosition="center"
                itemView={
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#7c3aed' }}>⚙️ 高级 →</span>
                }
                displayView={<span style={{ fontSize: '10px', color: '#dc2626', fontWeight: 'bold' }}>← 返回</span>}
                onItemClick={(e, i, d) => setSelectedInfo({id: 'advanced', label: '⚙️ 高级设置', layer: 1})}
                style={{ fill: '#ede9fe' }}
              >
                {/* 第3层：高级选项 */}
                <MenuItem 
                  data="settings"
                  onItemClick={(e, i, d) => setSelectedInfo({id: 'settings', label: '⚙️ 设置', layer: 2})}
                  style={{ fill: '#fecaca' }}
                >
                  <span style={{ fontSize: '11px' }}>⚙️ 设置</span>
                </MenuItem>

                <MenuItem 
                  data="security"
                  onItemClick={(e, i, d) => setSelectedInfo({id: 'security', label: '🔒 安全', layer: 2})}
                  style={{ fill: '#bfdbfe' }}
                >
                  <span style={{ fontSize: '11px' }}>🔒 安全</span>
                </MenuItem>

                <MenuItem 
                  data="backup"
                  onItemClick={(e, i, d) => setSelectedInfo({id: 'backup', label: '💾 备份', layer: 2})}
                  style={{ fill: '#bbf7d0' }}
                >
                  <span style={{ fontSize: '11px' }}>💾 备份</span>
                </MenuItem>
              </SubMenu>

              <MenuItem 
                data="help"
                onItemClick={(e, i, d) => setSelectedInfo({id: 'help', label: '❓ 帮助', layer: 1})}
                style={{ fill: '#fed7aa' }}
              >
                <span style={{ fontSize: '12px'}}>❓ 帮助</span>
              </MenuItem>
            </SubMenu>

            <MenuItem 
              data="messages" 
              onItemClick={(e, i, d) => setSelectedInfo({id: 'messages', label: '💬 消息', layer: 0})}
              style={{ fill: '#ccfbf1' }}
            >
              <span style={{ fontSize: '13px' }}>💬 消息</span>
            </MenuItem>

            <MenuItem 
              data="logout" 
              onItemClick={(e, i, d) => setSelectedInfo({id: 'logout', label: '🚪 退出', layer: 0})}
              style={{ fill: '#fee2e2' }}
            >
              <span style={{ fontSize: '13px' }}>🚪 退出</span>
            </MenuItem>
          </Menu>

          {/* 使用提示 */}
          {!show && (
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              pointerEvents: 'none'
            }}>
              <div style={{
                fontSize: '48px',
                marginBottom: '10px',
                opacity: 0.3
              }}>🎯</div>
              <div style={{ 
                color: '#94a3b8', 
                fontSize: '18px',
                fontWeight: '500'
              }}>
                点击或右键打开菜单
              </div>
              <div style={{ 
                color: '#cbd5e1', 
                fontSize: '14px',
                marginTop: '5px'
              }}>
                支持三层导航 · 选中状态 · 平滑动画
              </div>
            </div>
          )}
        </div>

        {/* 功能说明面板 */}
        <div style={{
          marginTop: '25px',
          padding: '20px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          <div>
            <h3 style={{ margin: '0 0 12px 0', color: '#1e293b', fontSize: '16px' }}>
              🎨 视觉特性
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#64748b', lineHeight: '1.8', fontSize: '14px' }}>
              <li><strong>选中高亮</strong>: 蓝色背景 + 阴影发光</li>
              <li><strong>脉冲动画</strong>: 选中项持续呼吸灯效果</li>
              <li><strong>悬停反馈</strong>: 轻微放大和亮度变化</li>
              <li><strong>文字增强</strong>: 选中时加粗+放大</li>
              <li><strong>边框强调</strong>: 选中项加粗边框</li>
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 12px 0', color: '#1e293b', fontSize: '16px' }}>
              🔧 交互功能
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#64748b', lineHeight: '1.8', fontSize: '14px' }}>
              <li><strong>单击选中</strong>: 点击菜单项切换选中状态</li>
              <li><strong>再次点击</strong>: 取消选中（切换模式）</li>
              <li><strong>状态追踪</strong>: 实时显示当前选中项信息</li>
              <li><strong>多层导航</strong>: 支持3层嵌套子菜单</li>
              <li><strong>返回按钮</strong>: 清晰的层级返回路径</li>
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 12px 0', color: '#1e293b', fontSize: '16px' }}>
              ⚡ 性能优化
            </h3>
            <ul style={{ margin: 0, paddingLeft: '20px', color: '#64748b', lineHeight: '1.8', fontSize: '14px' }}>
              <li><strong>CSS动画</strong>: 纯CSS实现，无JS性能开销</li>
              <li><strong>GPU加速</strong>: 使用transform和filter</li>
              <li><strong>缓存机制</strong>: useMemo避免重复计算</li>
              <li><strong>条件渲染</strong>: 仅渲染可见层级</li>
              <li><strong>平滑过渡</strong>: 150ms快速响应</li>
            </ul>
          </div>
        </div>
      </div>
    );
  },
};

export const MinimalistExample: StoryObj = {
  render: () => {
    const [show, setShow] = React.useState(false);
    
    return (
      <div className="demo-wrapper">
        <h1>极简风格示例</h1>
        <p>干净的界面，专注于核心交互</p>
        
        <div
          onClick={() => setShow(!show)}
          className="menu-wrapper"
          style={{ 
            width: "100%", 
            height: "500px",
            position: 'relative',
            background: '#fafafa',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Menu
            show={show}
            innerRadius={50}
            outerRadius={100}
            centerX={250}
            centerY={230}
            maxLayers={2}
            animation="scale"
            theme="dark"
          >
            <MenuItem data="a">A</MenuItem>
            <MenuItem data="b">B</MenuItem>
            
            <SubMenu displayPosition="center" itemView="Sub" displayView="←">
              <MenuItem data="c">C</MenuItem>
              <MenuItem data="d">D</MenuItem>
              <MenuItem data="e">E</MenuItem>
            </SubMenu>
            
            <MenuItem data="f">F</MenuItem>
          </Menu>
        </div>
      </div>
    );
  },
};