/**
 * Slide 3: Principles
 */
function renderSlide03() {
    return `
<section class="slide slide-03" data-slide="3">
    <div class="slide-header">
        <h2 class="slide-title">架构设计原则</h2>
    </div>
    <div class="slide-content">
        <div class="principle-grid">
            <div class="principle-card">
                <div class="principle-title">需求驱动</div>
                <p class="principle-desc">以业务价值与约束作为架构第一输入。</p>
            </div>
            <div class="principle-card">
                <div class="principle-title">边界清晰</div>
                <p class="principle-desc">模块与上下文隔离，降低耦合与变更成本。</p>
            </div>
            <div class="principle-card">
                <div class="principle-title">最小闭环</div>
                <p class="principle-desc">每一步都有可验证产出，缩短反馈周期。</p>
            </div>
            <div class="principle-card">
                <div class="principle-title">证据优先</div>
                <p class="principle-desc">用测试与数据替代主观判断，减少返工。</p>
            </div>
            <div class="principle-card">
                <div class="principle-title">可演进</div>
                <p class="principle-desc">支持插件化与多 Agent 扩展，便于迭代。</p>
            </div>
            <div class="principle-card">
                <div class="principle-title">可治理</div>
                <p class="principle-desc">权限、成本与风险可控，确保规模化落地。</p>
            </div>
        </div>
    </div>
</section>
    `.trim();
}
