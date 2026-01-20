/**
 * Slide 6: Collaboration
 */
function renderSlide06() {
    return `
<section class="slide slide-06" data-slide="6">
    <div class="slide-header">
        <h2 class="slide-title">人-模型-工具协同</h2>
    </div>
    <div class="slide-content">
        <div class="collab-grid">
            <div class="collab-card">
                <h3>人类工程师</h3>
                <ul class="collab-list list-stagger">
                    <li>目标校准与优先级决策</li>
                    <li>关键设计与架构取舍</li>
                    <li>代码评审与风险把关</li>
                    <li>领域知识与上下文补充</li>
                </ul>
            </div>
            <div class="collab-card">
                <h3>AI Agent</h3>
                <ul class="collab-list list-stagger">
                    <li>任务拆解与方案草拟</li>
                    <li>代码生成与重构建议</li>
                    <li>文档与用例自动化</li>
                    <li>变更影响与风险提示</li>
                </ul>
            </div>
            <div class="collab-card">
                <h3>工具链</h3>
                <ul class="collab-list list-stagger">
                    <li>代码仓库与需求工单</li>
                    <li>Lint / Test / CI</li>
                    <li>依赖治理与安全扫描</li>
                    <li>监控、告警与发布</li>
                </ul>
            </div>
        </div>
        <div class="collab-footer">
            <span class="collab-pill">清晰输入输出</span>
            <span class="collab-pill">可验证回馈</span>
            <span class="collab-pill">最小上下文</span>
            <span class="collab-pill">责任可追溯</span>
        </div>
    </div>
</section>
    `.trim();
}
