/**
 * Slide 8: Quality
 */
function renderSlide08() {
    return `
<section class="slide slide-08" data-slide="8">
    <div class="slide-header">
        <h2 class="slide-title">质量与治理门禁</h2>
    </div>
    <div class="slide-content">
        <div class="quality-grid">
            <div class="quality-block">
                <p class="eyebrow">质量门禁</p>
                <ul class="quality-list list-stagger">
                    <li>规范一致性（lint / format）</li>
                    <li>测试覆盖（unit / integration）</li>
                    <li>安全扫描（SCA / SAST）</li>
                    <li>变更评审（PR checklist）</li>
                    <li>运行回归（canary / rollback）</li>
                </ul>
            </div>
            <div class="quality-block">
                <p class="eyebrow">阶段责任</p>
                <table class="quality-table">
                    <thead>
                        <tr>
                            <th>阶段</th>
                            <th>门禁</th>
                            <th>责任</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>计划</td>
                            <td>范围确认 / 风险评估</td>
                            <td>产品 / 架构</td>
                        </tr>
                        <tr>
                            <td>实现</td>
                            <td>编码规范 / 自测</td>
                            <td>研发</td>
                        </tr>
                        <tr>
                            <td>合并</td>
                            <td>评审 / 自动化测试</td>
                            <td>Reviewer / CI</td>
                        </tr>
                        <tr>
                            <td>发布</td>
                            <td>监控 / 回滚预案</td>
                            <td>平台 / 运维</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</section>
    `.trim();
}
