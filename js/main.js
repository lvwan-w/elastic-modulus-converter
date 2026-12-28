KEYS.forEach(function(key) {
            document.getElementById('name-' + key).innerHTML = text.names[key];
            document.getElementById('val-' + key).placeholder = text.placeholders[key];
            document.getElementById('unit-' + key).textContent =
                key === 'V' ? text.dimensionless : text.pressureUnit;
        });

        updateStateAndCalculate();
    }

    function formatText(template, values) {
        let result = template;
        Object.keys(values || {}).forEach(function(key) {
            result = result.replace(new RegExp('\\{' + key + '\\}', 'g'), values[key]);
        });
        return result;
    }

    function translateError(error) {
        if (currentLanguage === 'zh') return error;

        const errorTranslations = {
            '分母 λ + G 为零，无法计算 E 和 ν。': 'The denominator λ + G is zero, so E and ν cannot be calculated.',
            '分母 3G - E 不能为零（此时 ν = 0.5，体积模量无穷大）。': 'The denominator 3G - E cannot be zero (ν = 0.5 would give an infinite bulk modulus).',
            '当 ν = 0 时，拉梅常数 λ 恒为 0，无法单独由 (λ, ν) 唯一确定其他模量。': 'When ν = 0, λ is 0 and (λ, ν) cannot uniquely determine the other moduli.',
            '当 ν = 0.5 时，分母 1 - 2ν 为零（不可压缩材料）。': 'When ν = 0.5, the denominator 1 - 2ν is zero (incompressible material).',
            '泊松比 ν 不能等于 -1 或 0.5（分母为零）。': 'Poisson\'s ratio ν cannot be -1 or 0.5 (division by zero).',
            '泊松比 ν 不能等于 -1（分母为零）。': 'Poisson\'s ratio ν cannot be -1 (division by zero).',
            '分母 9K - E 不能为零。': 'The denominator 9K - E cannot be zero.',
            '泊松比 ν 不能等于 1（分母为零）。': 'Poisson\'s ratio ν cannot be 1 (division by zero).',
            '给定的 (E, λ) 组合无实数解。': 'The given (E, λ) combination has no real solution.',
            'P波模量 M 不能为零。': 'The P-wave modulus M cannot be zero.',
            '给定的 (E, M) 组合无实数解（需满足 M ≥ E 或 M ≥ 9E）。': 'The given (E, M) combination has no real solution (it must satisfy M ≥ E or M ≥ 9E).',
            '奇异点': 'Singular point',
            '给定的 (E, M) 组合落在奇异点上，无法求解。': 'The given (E, M) combination falls on a singular point and cannot be solved.',
            '未知参数组合': 'Unknown parameter combination'
        };
        return errorTranslations[error] || error;
    }

    KEYS.forEach(function(key) {
        const inputEl = document.getElementById('val-' + key);
        inputEl.addEventListener('input', function() {
            handleInput(key);
        });
    });

    function handleInput(changedKey) {
        const valStr = document.getElementById('val-' + changedKey).value.trim();

        if (valStr === '') {
            userInputs = userInputs.filter(function(k) { return k !== changedKey; });
        } else {
            if (userInputs.indexOf(changedKey) === -1 && userInputs.length < 2) {
                userInputs.push(changedKey);
            }
        }
        updateStateAndCalculate();
    }

    function updateStateAndCalculate() {
        const statusBar = document.getElementById('statusBar');
        const statusText = document.getElementById('statusText');
        const secondaryBox = document.getElementById('secondaryRootBox');
        const text = translations[currentLanguage];
        secondaryBox.style.display = 'none';

        KEYS.forEach(function(key) {
            const card = document.getElementById('card-' + key);
            const badge = document.getElementById('badge-' + key);
            const input = document.getElementById('val-' + key);

            card.classList.remove('is-input', 'is-result');
            badge.classList.remove('badge-input', 'badge-result', 'badge-empty');

            if (userInputs.indexOf(key) !== -1) {
                card.classList.add('is-input');
                badge.classList.add('badge-input');
                badge.textContent = text.badgeKnown;
                input.readOnly = false;
            } else if (userInputs.length === 2) {
                card.classList.add('is-result');
                badge.classList.add('badge-result');
                badge.textContent = text.badgeResult;
                input.readOnly = true;
            } else {
                badge.classList.add('badge-empty');
                badge.textContent = text.badgeEmpty;
                input.readOnly = false;
                input.value = '';
            }
        });

        if (userInputs.length < 2) {
            statusBar.className = 'status-bar';
            statusText.textContent = formatText(text.statusInitial, { count: userInputs.length });
            return;
        }

        const k1 = userInputs[0];
        const k2 = userInputs[1];
        const v1 = parseFloat(document.getElementById('val-' + k1).value);
        const v2 = parseFloat(document.getElementById('val-' + k2).value);

        if (isNaN(v1) || isNaN(v2)) {
            statusBar.className = 'status-bar status-error';
            statusText.textContent = text.invalidNumber;
            return;
        }

        const knownObj = {};
        knownObj[k1] = v1;
        knownObj[k2] = v2;

        const solution = solveModuli(knownObj);
        if (solution.error) {
            statusBar.className = 'status-bar status-error';
            statusText.textContent = text.calculationError + translateError(solution.error);
            KEYS.forEach(function(k) {
                if (userInputs.indexOf(k) === -1) {
                    document.getElementById('val-' + k).value = '';
                }
            });
            return;
        }

        const res = solution.primary;
        KEYS.forEach(function(k) {
            if (userInputs.indexOf(k) === -1) {
                document.getElementById('val-' + k).value = formatNum(res[k]);
            }
        });

        const warnings = [];
        if (res.V <= -1 || res.V >= 0.5) {
            warnings.push(formatText(text.warningPoisson, { value: formatNum(res.V) }));
        }
        if (res.K <= 0 || res.E <= 0 || res.G <= 0 || res.M <= 0) {
            warnings.push(text.warningModulus);
        }

        if (warnings.length > 0) {
            statusBar.className = 'status-bar status-warn';
            statusText.textContent = formatText(text.calculationWarning, {
                warnings: warnings.join(currentLanguage === 'zh' ? '；' : '; ')
            });
        } else {
            statusBar.className = 'status-bar status-ok';
            statusText.textContent = formatText(text.calculationComplete, {
                k1: formatKeyName(k1),
                k2: formatKeyName(k2)
            });
        }

        if (solution.secondary) {
            const s = solution.secondary;
            secondaryBox.style.display = 'block';
            secondaryBox.innerHTML =
                text.secondaryRoot +
                'K = ' + formatNum(s.K) + ', &nbsp;' +
                'E = ' + formatNum(s.E) + ', &nbsp;' +
                '&lambda; = ' + formatNum(s.L) + ', &nbsp;' +
                'G = ' + formatNum(s.G) + ', &nbsp;' +
                '&nu; = ' + formatNum(s.V) + ', &nbsp;' +
                'M = ' + formatNum(s.M);
        }
    }

function formatNum(num) {
        if (!isFinite(num)) return '';
        return parseFloat(num.toPrecision(10)).toString();
    }

    function formatKeyName(k) {
        const map = { K: 'K', E: 'E', L: 'λ', G: 'G', V: 'ν', M: 'M' };
        return map[k] || k;
    }

    function resetAll() {
        userInputs = [];
        KEYS.forEach(function(k) {
            const el = document.getElementById('val-' + k);
            el.value = '';
            el.readOnly = false;
        });
        updateStateAndCalculate();
    }

    function fillDemo() {
        resetAll();
        document.getElementById('val-E').value = '200';
        handleInput('E');
        document.getElementById('val-V').value = '0.3';
        handleInput('V');
    }

    let savedLanguage = 'zh';
    try {
        savedLanguage = localStorage.getItem('elasticCalculatorLanguage') === 'en' ? 'en' : 'zh';
    } catch (error) {
        savedLanguage = 'zh';
    }
    setLanguage(savedLanguage);
