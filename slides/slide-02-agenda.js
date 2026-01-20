/**
 * Slide 2: Agenda
 */
function renderSlide02() {
    return `
<section class="slide slide-02" data-slide="2">
    <div class="slide-header">
        <h2 class="slide-title">议程与逻辑线</h2>
    </div>
    <div class="slide-content">
        <div class="agenda-grid">
            <div class="agenda-block">
                <p class="eyebrow">逻辑线</p>
                <ol class="agenda-list list-stagger">
                    <li><span class="agenda-step">01</span>目标与原则对齐</li>
                    <li><span class="agenda-step">02</span>架构分层与接口</li>
                    <li><span class="agenda-step">03</span>端到端流程闭环</li>
                    <li><span class="agenda-step">04</span>人机工具协同</li>
                    <li><span class="agenda-step">05</span>质量治理与落地</li>
                </ol>
            </div>
            <div class="agenda-block">
                <p class="eyebrow">关键产出</p>
                <p class="muted">帮助团队在一个迭代周期内形成可复用的工程路径。</p>
                <div class="deliverable-list">
                    <span class="deliverable-chip">架构分层图</span>
                    <span class="deliverable-chip">流程闭环图</span>
                    <span class="deliverable-chip">协作协议</span>
                    <span class="deliverable-chip">质量门禁</span>
                    <span class="deliverable-chip">落地路线</span>
                </div>
            </div>
        </div>
    </div>
</section>
    `.trim();
}
