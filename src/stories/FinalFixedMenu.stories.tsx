import { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { MenuItem, SubMenu } from "../components";
import Menu from "../components/Menu";

import "./Demo.stories.css";

export default {
  title: "Examples/FINAL - Perfect Three Layer Menu",
  component: Menu,
} as Meta<typeof Menu>;

export const FinalPerfectExample: StoryObj = {
  render: () => {
    const [show, setShow] = React.useState(false);
    const [log, setLog] = React.useState<string[]>([]);
    
    const addLog = (msg: string) => {
      setLog(prev => [`${new Date().toLocaleTimeString()}: ${msg}`, ...prev].slice(0, 10));
    };
    
    return (
      <div className="demo-wrapper">
        <h1>🎯完美三层菜单</h1>
        <p style={{ color: '#059669', fontWeight: 'bold', fontSize: '16px' }}>
          ✅ 已修复：重叠问题 + 字体分离问题
        </p>
        
        <div
          onClick={() => setShow(!show)}
          onContextMenu={(e: React.MouseEvent<HTMLDivElement>) => {
            e.preventDefault();
            setShow(true);
            addLog('右键打开菜单');
          }}
          className="menu-wrapper"
          style={{ 
            width: "100%", 
            height: "700px", 
            position: "relative",
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
        >
          {/* 菜单位置 - 居中偏下 */}
          <div style={{ position: 'absolute', top: '55%', left: '50%', transform: 'translate(-50%, -50%)' }}>
            <Menu
              show={show}
              innerRadius={70}
              outerRadius={130}
              centerX={260}
              centerY={200}
              maxLayers={3}
              animation="fade"
              animationTimeout={120}
            >
              {/* ===== 第1层：内圈 (半径 70-130) ===== */}
              <MenuItem 
                data="l1-item1" 
                onItemClick={() => addLog('点击 L1-①')}
                style={{ fill: '#ef4444' }}
              >
                <span style={{ 
                  fontSize: '14px', 
                  fontWeight: 'bold',
                  color: 'white',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                }}>L1-①</span>
              </MenuItem>

              <MenuItem 
                data="l1-item2" 
                onItemClick={() => addLog('点击 L1-②')}
                style={{ fill: '#f59e0b' }}
              >
                <span style={{ 
                  fontSize: '14px', 
                  fontWeight: 'bold',
                  color: 'white',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                }}>L1-②</span>
              </MenuItem>

              {/* 进入第2层 */}
              <SubMenu
                data="submenu-l2"
                displayPosition="center"
                itemView={
                  <span style={{ 
                    fontSize: '13px', 
                    fontWeight: 'bold',
                    color: '#1e40af'
                  }}>→ L2 →</span>
                }
                displayView={
                  <span style={{ 
                    fontSize: '12px', 
                    color: '#dc2626',
                    fontWeight: 'bold'
                  }}>← L1</span>
                }
                onItemClick={() => addLog('点击进入第2层')}
                onDisplayClick={() => addLog('从第2层返回第1层')}
                style={{ fill: '#3b82f6' }}
              >
                {/* ===== 第2层：中圈 (半径 130-190) ===== */}
                <MenuItem 
                  data="l2-item1" 
                  onItemClick={() => addLog('点击 L2-①')}
                  style={{ fill: '#10b981' }}
                >
                  <span style={{ 
                    fontSize: '13px', 
                    fontWeight: 'bold',
                    color: 'white',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                  }}>L2-①</span>
                </MenuItem>

                <MenuItem 
                  data="l2-item2" 
                  onItemClick={() => addLog('点击 L2-②')}
                  style={{ fill: '#8b5cf6' }}
                >
                  <span style={{ 
                    fontSize: '13px', 
                    fontWeight: 'bold',
                    color: 'white',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                  }}>L2-②</span>
                </MenuItem>

                {/* 进入第3层 */}
                <SubMenu
                  data="submenu-l3"
                  displayPosition="center"
                  itemView={
                    <span style={{ 
                      fontSize: '12px', 
                      fontWeight: 'bold',
                      color: '#065f46'
                    }}>→ L3 →</span>
                  }
                  displayView={
                    <span style={{ 
                      fontSize: '11px', 
                      color: '#dc2626',
                      fontWeight: 'bold'
                    }}>← L2</span>
                  }
                  onItemClick={() => addLog('点击进入第3层 ✨')}
                  onDisplayClick={() => addLog('从第3层返回第2层')}
                  style={{ fill: '#06b6d4' }}
                >
                  {/* ===== 第3层：外圈 (半径 190-250) ===== */}
                  <MenuItem 
                    data="l3-item1" 
                    onItemClick={() => addLog('✅ 点击 L3-① (最外层!)')}
                    style={{ fill: '#ec4899' }}
                  >
                    <span style={{ 
                      fontSize: '12px', 
                      fontWeight: 'bold',
                      color: 'white',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                    }}>L3-①</span>
                  </MenuItem>

                  <MenuItem 
                    data="l3-item2" 
                    onItemClick={() => addLog('✅ 点击 L3-② (最外层!)')}
                    style={{ fill: '#f97316' }}
                  >
                    <span style={{ 
                      fontSize: '12px', 
                      fontWeight: 'bold',
                      color: 'white',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                    }}>L3-②</span>
                  </MenuItem>

                  <MenuItem 
                    data="l3-item3" 
                    onItemClick={() => addLog('✅ 点击 L3-③ (最外层!)')}
                    style={{ fill: '#84cc16' }}
                  >
                    <span style={{ 
                      fontSize: '12px', 
                      fontWeight: 'bold',
                      color: 'white',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                    }}>L3-③</span>
                  </MenuItem>
                </SubMenu>

                <MenuItem 
                  data="l2-item4" 
                  onItemClick={() => addLog('点击 L2-④')}
                  style={{ fill: '#f43f5e' }}
                >
                  <span style={{ 
                    fontSize: '13px', 
                    fontWeight: 'bold',
                    color: 'white',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                  }}>L2-④</span>
                </MenuItem>
              </SubMenu>

              <MenuItem 
                data="l1-item4" 
                onItemClick={() => addLog('点击 L1-④')}
                style={{ fill: '#8b5cf6' }}
              >
                <span style={{ 
                  fontSize: '14px', 
                  fontWeight: 'bold',
                  color: 'white',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                }}>L1-④</span>
              </MenuItem>
            </Menu>
          </div>
          
          {/* 操作日志面板 */}
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255,255,255,0.95)',
            padding: '15px',
            borderRadius: '12px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            maxWidth: '300px',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ margin: '0 0 10px 0', color: '#1e293b', borderBottom: '2px solid #3b82f6', paddingBottom: '8px' }}>
              📋 操作日志
            </h3>
            <div style={{ maxHeight: '250px', overflowY: 'auto', fontSize: '12px', fontFamily: 'monospace' }}>
              {log.length === 0 ? (
                <p style={{ color: '#94a3b8', margin: 0 }}>等待操作...</p>
              ) : (
                log.map((entry, i) => (
                  <div key={i} style={{ 
                    padding: '4px 0', 
                    borderBottom: i < log.length - 1 ? '1px solid #e2e8f0' : 'none',
                    color: i === 0 ? '#059669' : '#64748b'
                  }}>
                    {entry}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* 使用说明面板 */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '20px',
            background: 'rgba(255,255,255,0.95)',
            padding: '20px',
            borderRadius: '12px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            maxWidth: '350px',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ margin: '0 0 15px 0', color: '#1e293b', fontSize: '18px' }}>
              🎯 测试步骤
            </h3>
            
            <div style={{ marginBottom: '15px', padding: '12px', background: '#fef3c7', borderRadius: '8px', borderLeft: '4px solid #f59e0b' }}>
              <strong style={{ color: '#92400e' }}>✅ 验证要点：</strong>
              <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px', color: '#92400e', fontSize: '13px' }}>
                <li>三层完全分离，无重叠</li>
                <li>文字在扇形中心位置</li>
                <li>箭头图标正确显示</li>
                <li>返回按钮功能正常</li>
              </ul>
            </div>

            <ol style={{ margin: 0, paddingLeft: '20px', color: '#475569', lineHeight: '1.8' }}>
              <li><strong>右键</strong> 或 <strong>点击</strong> 打开菜单</li>
              <li>看到<strong style={{color:'#ef4444'}}>红色(L1)</strong>内圈，4个项</li>
              <li>点击 <strong>"→ L2 →"</strong> 打开第2层</li>
              <li>✅ <strong>L1仍可见</strong>+ 新增<strong style={{color:'#10b981'}}>绿色/紫色(L2)</strong>中圈</li>
              <li>点击 <strong>"→ L3 →"</strong> 打开第3层</li>
              <li>✅ <strong>三层同时可见</strong>+ 最外层<strong style={{color:'#ec4899'}}>粉色/橙色(L3)</strong></li>
              <li>使用 <strong>"← Back"</strong> 按钮逐层返回</li>
            </ol>

            <div style={{ marginTop: '15px', padding: '12px', background: '#dbeafe', borderRadius: '8px', borderLeft: '4px solid #3b82f6' }}>
              <strong style={{ color: '#1e40af' }}>📐 布局参数：</strong>
              <div style={{ marginTop: '8px', fontSize: '12px', color: '#1e40af', fontFamily: 'monospace' }}>
                <div>innerRadius=70, outerRadius=130</div>
                <div>maxLayers=3, deltaRadius=60</div>
                <div style={{ marginTop: '4px', paddingTop: '4px', borderTop: '1px dashed #93c5fd' }}>
                  <div>L1: 70-130 (宽度60)</div>
                  <div>L2: 130-190 (宽度60)</div>
                  <div>L3: 190-250 (宽度60)</div>
                  <div style={{ marginTop: '4px', fontWeight: 'bold' }}>总尺寸: 500×500px</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
};

export const SimpleCleanTest: StoryObj = {
  render: () => {
    const [show, setShow] = React.useState(false);
    
    return (
      <div className="demo-wrapper">
        <h1>简洁测试 - 无干扰版本</h1>
        <p>纯净环境，专注验证布局是否正确</p>
        
        <div
          onClick={() => setShow(!show)}
          className="menu-wrapper"
          style={{ 
            width: "100%", 
            height: "600px",
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f8fafc'
          }}
        >
          <Menu
            show={show}
            innerRadius={60}
            outerRadius={110}
            centerX={300}
            centerY={280}
            maxLayers={3}
            animation="scale"
          >
            {/* L1 */}
            <MenuItem>A</MenuItem>
            <MenuItem>B</MenuItem>
            
            <SubMenu displayPosition="center" itemView="Sub" displayView="←">
              {/* L2 */}
              <MenuItem>C</MenuItem>
              <MenuItem>D</MenuItem>
              
              <SubMenu displayPosition="bottom" itemView="Deep" displayView="←">
                {/* L3 */}
                <MenuItem>E</MenuItem>
                <MenuItem>F</MenuItem>
                <MenuItem>G</MenuItem>
              </SubMenu>
              
              <MenuItem>H</MenuItem>
            </SubMenu>
            
            <MenuItem>I</MenuItem>
          </Menu>
        </div>
      </div>
    );
  },
};