const KEYS = ['K', 'E', 'L', 'G', 'V', 'M'];
    let userInputs = [];
    let currentLanguage = 'zh';

    const translations = {
        zh: {
            title: '均质各向同性材料 · 弹性模量互算器',
            subtitle: '请在下方任意 <strong>2 个</strong> 参数框中输入数值，系统将自动锁定位点并计算出其余 <strong>4 个</strong> 弹性常数（注意保持各模量单位一致，如均为 GPa 或 MPa；泊松比无量纲）。',
            names: {
                K: '体积模量 (<i>K</i>)',
                E: '杨氏模量 (<i>E</i>)',
                L: '拉梅常数 (<i>&lambda;</i>)',
                G: '剪切模量 (<i>G</i>)',
                V: '泊松比 (<i>&nu;</i>)',
                M: 'P波模量 (<i>M</i>)'
            },
            pressureUnit: '压力单位',
            dimensionless: '无量纲',
            badgeKnown: '已知输入',
            badgeResult: '计算结果',
            badgeEmpty: '待输入',
            statusInitial: '当前已输入 {count} / 2 个已知参数，请继续输入另一个参数。',
            invalidNumber: '请输入有效的数字。',
            calculationError: '无法计算：',
            warningPoisson: '泊松比 ν = {value} 超出稳定材料常规范围 (-1, 0.5)',
            warningModulus: '部分模量小于或等于 0，不符合常规线弹性材料物理约束',
            calculationWarning: '计算完成（注意：{warnings}）',
            calculationComplete: '计算完成！已根据 ({k1}, {k2}) 求出其余全部弹性模量。',
            secondaryRoot: '提示（二次方程双解）：该已知组合在数学上存在另一组解：<br>',
            reset: '清空全部数值',
            demo: '填入示例（钢材：E=200, ν=0.3）',
            tipsTitle: '说明：',
            tips1: '1. 支持全部 15 种两两组合（包含经典的 10 组线性公式，以及 (K, M)、(λ, M)、(M, ν) 和二次方程组合 (E, λ)、(E, M)）。',
            tips2: '2. 更改已输入的两个值之一会实时更新结果；如需更换已知参数组合，请点击「清空全部数值」或直接删除其中一个已知输入框的内容。',
                formulaTitle: '均质各向同性材料的弹性模量换算公式',
    formulaSubtitle: '体积模量 (<var>K</var>) · 杨氏模量 (<var>E</var>) · 拉梅参数 (<var>&lambda;</var>) · 剪切模量 (<var>G</var>) · 泊松比 (<var>&nu;</var>) · P波模量 (<var>M</var>)',
    formulaNote: '<strong>换算公式：</strong>均质各向同性线弹性材料具有独特的弹性性质，因此知道弹性模量中的任意两种，就可由下列换算公式求出其他所有的弹性模量。',


            placeholders: { K: '输入 K 值', E: '输入 E 值', L: '输入 λ 值', G: '输入 G 值', V: '输入 ν 值', M: '输入 M 值' }
        },
        en: {
            title: 'Elastic Modulus Converter for Homogeneous Isotropic Materials',
            subtitle: 'Enter values for any <strong>2</strong> parameters below. The calculator will lock the inputs and calculate the remaining <strong>4</strong> elastic constants. Use consistent pressure units (for example, GPa or MPa); Poisson&apos;s ratio is dimensionless.',
            names: {
                K: 'Bulk Modulus (<i>K</i>)',
                E: 'Young&apos;s Modulus (<i>E</i>)',
                L: 'Lam&eacute; Constant (<i>&lambda;</i>)',
                G: 'Shear Modulus (<i>G</i>)',
                V: 'Poisson&apos;s Ratio (<i>&nu;</i>)',
                M: 'P-Wave Modulus (<i>M</i>)'
            },
            pressureUnit: 'Pressure unit',
            dimensionless: 'Dimensionless',
            badgeKnown: 'Known input',
            badgeResult: 'Calculated',
            badgeEmpty: 'Not entered',
            statusInitial: '{count} / 2 known parameters entered. Enter another parameter.',
            invalidNumber: 'Please enter a valid number.',
            calculationError: 'Calculation unavailable: ',
            warningPoisson: 'Poisson&apos;s ratio ν = {value} is outside the conventional stable range (-1, 0.5)',
            warningModulus: 'One or more moduli are less than or equal to 0, outside conventional linear-elastic constraints',
            calculationWarning: 'Calculation complete (Warning: {warnings})',
            calculationComplete: 'Calculation complete! The remaining moduli were obtained from ({k1}, {k2}).',
            secondaryRoot: 'Note (quadratic equation has two solutions): the known combination also has another mathematical solution:<br>',
            reset: 'Clear all values',
            demo: 'Load example (Steel: E=200, ν=0.3)',
            tipsTitle: 'Notes:',
            tips1: '1. Supports all 15 pair combinations, including 10 classical linear formulas and (K, M), (λ, M), (M, ν), plus quadratic combinations (E, λ) and (E, M).',
            tips2: '2. Changing either known value updates the results in real time. To switch parameter pairs, click "Clear all values" or delete one known input.',
                formulaTitle: 'Elastic Modulus Conversion Formulas for Homogeneous Isotropic Materials',
    formulaSubtitle: "Bulk Modulus (<var>K</var>) · Young's Modulus (<var>E</var>) · Lamé Constant (<var>&lambda;</var>) · Shear Modulus (<var>G</var>) · Poisson's Ratio (<var>&nu;</var>) · P-Wave Modulus (<var>M</var>)",
    formulaNote: '<strong>Conversion Formulas: </strong>Homogeneous isotropic linear elastic materials have unique elastic properties; therefore, knowing any two of the elastic moduli allows all other moduli to be calculated using the formulas below.',


            placeholders: { K: 'Enter K', E: 'Enter E', L: 'Enter λ', G: 'Enter G', V: 'Enter ν', M: 'Enter M' }
        }
    };

    function setLanguage(language) {
        currentLanguage = language;
        try {
            localStorage.setItem('elasticCalculatorLanguage', language);
        } catch (error) {
            // Storage may be unavailable when the page is opened from a restricted context.
        }
        document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
        document.getElementById('langZh').classList.toggle('active', language === 'zh');
        document.getElementById('langEn').classList.toggle('active', language === 'en');

        const text = translations[language];
        document.title = text.title;
        document.getElementById('pageTitle').textContent = text.title;
        document.getElementById('subtitle').innerHTML = text.subtitle;
        document.getElementById('resetButton').textContent = text.reset;
        document.getElementById('demoButton').textContent = text.demo;
        document.getElementById('tipsTitle').textContent = text.tipsTitle;
        document.getElementById('tipsLine1').textContent = text.tips1;
        document.getElementById('tipsLine2').textContent = text.tips2;
        document.getElementById('formulaSection').setAttribute('aria-label', text.formulaTitle);
        document.getElementById('formulaTitle').textContent = text.formulaTitle;
        document.getElementById('formulaSubtitle').innerHTML = text.formulaSubtitle;
        document.getElementById('formulaNote').innerHTML = text.formulaNote;


        KEYS.forEach(function(key) {
            document.getElementById('name-' + key).innerHTML = text.names[key];
            document.getElementById('val-' + key).placeholder = text.placeholders[key];
            document.getElementById('unit-' + key).textContent =
                key === 'V' ? text.dimensionless : text.pressureUnit;
        });

        updateStateAndCalculate();
    }


