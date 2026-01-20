/**
 * Slide 4: Layers
 */
function renderSlide04() {
    return `
<section class="slide slide-04" data-slide="4">
    <div class="slide-header">
        <h2 class="slide-title">AI Coding 架构分层</h2>
    </div>
    <div class="slide-content">
        <div class="layer-grid">
            <div class="layer-stack">
                <div class="layer-item">
                    <div class="layer-label">Intent</div>
                    <div class="layer-content">
                        <h3>目标与约束层</h3>
                        <p>需求澄清、验收标准、风险边界</p>
                    </div>
                </div>
                <div class="layer-item">
                    <div class="layer-label">Context</div>
                    <div class="layer-content">
                        <h3>上下文与知识层</h3>
                        <p>代码库、规范、依赖、历史决策</p>
                    </div>
                </div>
                <div class="layer-item">
                    <div class="layer-label">Plan</div>
                    <div class="layer-content">
                        <h3>规划与拆解层</h3>
                        <p>任务分解、优先级、风险预案</p>
                    </div>
                </div>
                <div class="layer-item">
                    <div class="layer-label">Act</div>
                    <div class="layer-content">
                        <h3>生成与修改层</h3>
                        <p>代码生成、重构、配置调整</p>
                    </div>
                </div>
                <div class="layer-item">
                    <div class="layer-label">Verify</div>
                    <div class="layer-content">
                        <h3>验证与交付层</h3>
                        <p>测试、评审、发布与回滚</p>
                    </div>
                </div>
            </div>
            <div class="layer-notes">
                <p class="eyebrow">关键产出</p>
                <ul class="layer-list list-stagger">
                    <li>需求清单与验收标准</li>
                    <li>上下文摘要与约束</li>
                    <li>可执行任务计划</li>
                    <li>代码变更与测试</li>
                    <li>发布记录与监控指标</li>
                </ul>
            </div>
        </div>
    </div>
</section>
    `.trim();
}
