/**
 * Slide 7: Components
 */
function renderSlide07() {
    return `
<section class="slide slide-07" data-slide="7">
    <div class="slide-header">
        <h2 class="slide-title">核心组件与数据流</h2>
    </div>
    <div class="slide-content">
        <div class="component-grid">
            <div class="component-card">
                <div class="component-title">Context Manager</div>
                <p class="component-desc">上下文抽取、裁剪与同步，保证信息相关性。</p>
            </div>
            <div class="component-card">
                <div class="component-title">Planner</div>
                <p class="component-desc">目标拆解、依赖排序与风险预案输出。</p>
            </div>
            <div class="component-card">
                <div class="component-title">Code Engine</div>
                <p class="component-desc">生成、修改与重构，保持编码风格一致。</p>
            </div>
            <div class="component-card">
                <div class="component-title">Reviewer</div>
                <p class="component-desc">静态分析、测试执行与评审反馈。</p>
            </div>
            <div class="component-card">
                <div class="component-title">Knowledge Base</div>
                <p class="component-desc">规范、案例、历史决策沉淀与检索。</p>
            </div>
            <div class="component-card">
                <div class="component-title">Telemetry</div>
                <p class="component-desc">成本、质量与交付指标的持续观测。</p>
            </div>
        </div>
        <div class="data-flow">
            <div class="flow-step">输入<span>需求 / 代码 / 约束</span></div>
            <div class="flow-step">中枢<span>计划 / 生成 / 评审</span></div>
            <div class="flow-step">输出<span>可部署变更 / 文档</span></div>
        </div>
    </div>
</section>
    `.trim();
}
