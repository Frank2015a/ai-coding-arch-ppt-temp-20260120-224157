/**
 * Slide 9: Roadmap
 */
function renderSlide09() {
    return `
<section class="slide slide-09" data-slide="9">
    <div class="slide-header">
        <h2 class="slide-title">落地路径与指标</h2>
    </div>
    <div class="slide-content">
        <div class="timeline">
            <div class="phase-card">
                <span class="phase-tag">P1</span>
                <div class="phase-title">试点验证</div>
                <div class="phase-duration">2-4 周</div>
                <ul class="phase-list list-stagger">
                    <li>选择高频模块与清晰边界</li>
                    <li>建立基线流程与模板</li>
                    <li>验证质量门禁可用性</li>
                </ul>
                <div class="phase-metrics">
                    <div><span>指标</span> 变更周期 / 回归缺陷</div>
                    <div><span>目标</span> 周期缩短 20%</div>
                </div>
            </div>
            <div class="phase-card">
                <span class="phase-tag">P2</span>
                <div class="phase-title">扩展复用</div>
                <div class="phase-duration">1-2 个季度</div>
                <ul class="phase-list list-stagger">
                    <li>覆盖多团队与多项目</li>
                    <li>沉淀上下文与知识库</li>
                    <li>统一协作协议与 SLA</li>
                </ul>
                <div class="phase-metrics">
                    <div><span>指标</span> 缺陷率 / 评审时长</div>
                    <div><span>目标</span> 评审效率提升 30%</div>
                </div>
            </div>
            <div class="phase-card">
                <span class="phase-tag">P3</span>
                <div class="phase-title">规模化治理</div>
                <div class="phase-duration">持续迭代</div>
                <ul class="phase-list list-stagger">
                    <li>自动化治理与成本分析</li>
                    <li>形成可观测的交付闭环</li>
                    <li>用数据驱动组织优化</li>
                </ul>
                <div class="phase-metrics">
                    <div><span>指标</span> DORA / 成本效率</div>
                    <div><span>目标</span> 稳定且可预测交付</div>
                </div>
            </div>
        </div>
    </div>
</section>
    `.trim();
}
