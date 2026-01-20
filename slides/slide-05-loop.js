/**
 * Slide 5: Loop
 */
function renderSlide05() {
    return `
<section class="slide slide-05" data-slide="5">
    <div class="slide-header">
        <h2 class="slide-title">端到端流程闭环</h2>
    </div>
    <div class="slide-content center">
        <div class="mermaid">
%%{init: {'themeVariables': {'fontSize': '20px'}, 'flowchart': {'nodeSpacing': 60, 'rankSpacing': 80}}}%%
flowchart LR
    A[需求澄清] --> B[上下文构建]
    B --> C[计划分解]
    C --> D[生成与修改]
    D --> E[验证与评审]
    E --> F[交付与监控]
    E -- 反馈修正 --> B
    F -- 运行数据 --> B
        </div>
        <p class="flow-caption">持续反馈保证架构与实现保持同频迭代。</p>
    </div>
</section>
    `.trim();
}
