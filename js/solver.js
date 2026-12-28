function solveModuli(known) {
        function has(a, b) {
            return (a in known) && (b in known);
        }

        const K = known.K;
        const E = known.E;
        const L = known.L;
        const G = known.G;
        const V = known.V;
        const M = known.M;

        function fromLG(lambda, shear) {
            if (Math.abs(lambda + shear) < 1e-12) {
                return { error: '分母 λ + G 为零，无法计算 E 和 ν。' };
            }
            return {
                K: lambda + (2 / 3) * shear,
                E: (shear * (3 * lambda + 2 * shear)) / (lambda + shear),
                L: lambda,
                G: shear,
                V: lambda / (2 * (lambda + shear)),
                M: lambda + 2 * shear
            };
        }

        if (has('L', 'G')) {
            const res = fromLG(L, G);
            return res.error ? res : { primary: res };
        }
        if (has('E', 'G')) {
            if (Math.abs(3 * G - E) < 1e-12) {
                return { error: '分母 3G - E 不能为零（此时 ν = 0.5，体积模量无穷大）。' };
            }
            return { primary: fromLG((G * (E - 2 * G)) / (3 * G - E), G) };
        }
        if (has('K', 'L')) {
            return { primary: fromLG(L, 1.5 * (K - L)) };
        }
        if (has('K', 'G')) {
            return { primary: fromLG(K - (2 / 3) * G, G) };
        }
        if (has('L', 'V')) {
            if (Math.abs(V) < 1e-12) {
                return { error: '当 ν = 0 时，拉梅常数 λ 恒为 0，无法单独由 (λ, ν) 唯一确定其他模量。' };
            }
            return { primary: fromLG(L, (L * (1 - 2 * V)) / (2 * V)) };
        }
        if (has('G', 'V')) {
            if (Math.abs(1 - 2 * V) < 1e-12) {
                return { error: '当 ν = 0.5 时，分母 1 - 2ν 为零（不可压缩材料）。' };
            }
            return { primary: fromLG((2 * G * V) / (1 - 2 * V), G) };
        }
        if (has('E', 'V')) {
            if (Math.abs(1 + V) < 1e-12 || Math.abs(1 - 2 * V) < 1e-12) {
                return { error: '泊松比 ν 不能等于 -1 或 0.5（分母为零）。' };
            }
            return { primary: fromLG((E * V) / ((1 + V) * (1 - 2 * V)), E / (2 * (1 + V))) };
        }
        if (has('K', 'V')) {
            if (Math.abs(1 + V) < 1e-12) {
                return { error: '泊松比 ν 不能等于 -1（分母为零）。' };
            }
            return { primary: fromLG((3 * K * V) / (1 + V), (3 * K * (1 - 2 * V)) / (2 * (1 + V))) };
        }
        if (has('K', 'E')) {
            if (Math.abs(9 * K - E) < 1e-12) {
                return { error: '分母 9K - E 不能为零。' };
            }
            return { primary: fromLG((3 * K * (3 * K - E)) / (9 * K - E), (3 * K * E) / (9 * K - E)) };
        }
        if (has('M', 'G')) {
            return { primary: fromLG(M - 2 * G, G) };
        }
        if (has('K', 'M')) {
            const shear = 0.75 * (M - K);
            return { primary: fromLG(K - (2 / 3) * shear, shear) };
        }
        if (has('L', 'M')) {
            return { primary: fromLG(L, 0.5 * (M - L)) };
        }
        if (has('M', 'V')) {
            if (Math.abs(1 - V) < 1e-12) {
                return { error: '泊松比 ν 不能等于 1（分母为零）。' };
            }
            return { primary: fromLG((M * V) / (1 - V), (M * (1 - 2 * V)) / (2 * (1 - V))) };
        }
        if (has('E', 'L')) {
            const a = 2;
            const b = 3 * L - E;
            const c = -E * L;
            const disc = b * b - 4 * a * c;
            if (disc < 0) {
                return { error: '给定的 (E, λ) 组合无实数解。' };
            }

            const g1 = (-b + Math.sqrt(disc)) / (2 * a);
            const g2 = (-b - Math.sqrt(disc)) / (2 * a);
            const r1 = fromLG(L, g1);
            const r2 = fromLG(L, g2);

            if (r1.error && r2.error) return r1;
            if (r1.error) return { primary: r2 };
            if (r2.error || Math.abs(g1 - g2) < 1e-10) return { primary: r1 };
            if (r1.G > 0 && r2.G <= 0) return { primary: r1, secondary: r2 };
            if (r2.G > 0 && r1.G <= 0) return { primary: r2, secondary: r1 };
            return { primary: r1, secondary: r2 };
        }
        if (has('E', 'M')) {
            if (Math.abs(M) < 1e-12) {
                return { error: 'P波模量 M 不能为零。' };
            }

            const a = 2 * M;
            const b = M - E;
            const c = E - M;
            const disc = b * b - 4 * a * c;
            if (disc < 0) {
                return { error: '给定的 (E, M) 组合无实数解（需满足 M ≥ E 或 M ≥ 9E）。' };
            }

            const v1 = (-b + Math.sqrt(disc)) / (2 * a);
            const v2 = (-b - Math.sqrt(disc)) / (2 * a);

            function calcFromEV(nu) {
                if (Math.abs(1 + nu) < 1e-12 || Math.abs(1 - 2 * nu) < 1e-12) {
                    return { error: '奇异点' };
                }
                return fromLG((E * nu) / ((1 + nu) * (1 - 2 * nu)), E / (2 * (1 + nu)));
            }

            const r1 = calcFromEV(v1);
            const r2 = calcFromEV(v2);

            if (r1.error && r2.error) {
                return { error: '给定的 (E, M) 组合落在奇异点上，无法求解。' };
            }
            if (r1.error) return { primary: r2 };
            if (r2.error || Math.abs(v1 - v2) < 1e-10) return { primary: r1 };

            const isNormal1 = r1.V >= 0 && r1.V < 0.5;
            const isNormal2 = r2.V >= 0 && r2.V < 0.5;
            if (isNormal1 && !isNormal2) return { primary: r1, secondary: r2 };
            if (isNormal2 && !isNormal1) return { primary: r2, secondary: r1 };
            return { primary: r1, secondary: r2 };
        }

        return { error: '未知参数组合' };
    }
