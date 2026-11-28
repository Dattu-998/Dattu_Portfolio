// Cost-based threshold explainer.
// For a calibrated classifier, the expected-cost-minimising cut-off is
// t* = C_falseAlarm / (C_falseAlarm + C_missedFraud).
(function () {
    const fn = document.getElementById('fn');
    const fp = document.getElementById('fp');
    if (!fn || !fp) return;

    const fnOut = document.getElementById('fn-out');
    const fpOut = document.getElementById('fp-out');
    const tOut = document.getElementById('t-out');
    const whyOut = document.getElementById('why-out');
    const ticks = document.querySelector('.axis .ticks');
    const markCost = document.querySelector('.mark-cost');
    const markDefault = document.querySelector('.mark-default');

    // log10 axis from 0.001 to 1 mapped onto x = 20..500
    const X0 = 20, X1 = 500, LMIN = -3, LMAX = 0;
    const x = (p) => X0 + (Math.log10(Math.max(p, 1e-3)) - LMIN) / (LMAX - LMIN) * (X1 - X0);

    const ns = 'http://www.w3.org/2000/svg';
    [0.001, 0.01, 0.1, 0.5, 1].forEach((p) => {
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('x1', x(p)); line.setAttribute('x2', x(p));
        line.setAttribute('y1', 52); line.setAttribute('y2', 60);
        const text = document.createElementNS(ns, 'text');
        text.setAttribute('x', x(p)); text.setAttribute('y', 82);
        text.textContent = String(p);
        ticks.append(line, text);
    });

    const place = (g, px) => {
        g.querySelectorAll('line').forEach((l) => { l.setAttribute('x1', 0); l.setAttribute('x2', 0); });
        g.querySelectorAll('circle, text').forEach((el) => el.setAttribute(el.tagName === 'circle' ? 'cx' : 'x', 0));
        g.setAttribute('transform', `translate(${px} 0)`);
    };
    place(markDefault, x(0.5));
    place(markCost, x(0.5));

    const money = (v) => '$' + Number(v).toLocaleString('en-US');
    const fmt = (t) => (t >= 0.1 ? t.toFixed(2) : t >= 0.01 ? t.toFixed(3) : t.toFixed(4));

    function update() {
        const cFN = Number(fn.value);
        const cFP = Number(fp.value);
        const t = cFP / (cFP + cFN);
        fnOut.textContent = money(cFN);
        fpOut.textContent = money(cFP);
        tOut.textContent = fmt(t);
        const r = cFN / cFP;
        const times = (v) => (v >= 10 ? Math.round(v) : v.toFixed(1)) + '×';
        if (Math.abs(r - 1) < 0.05) {
            whyOut.textContent = 'Both mistakes cost the same, so 0.5 really is the right cut-off.';
        } else if (r > 1) {
            whyOut.textContent = `A missed fraud costs ${times(r)} a false alarm, so the model should be far more willing to raise a hand.`;
        } else {
            whyOut.textContent = `A false alarm costs ${times(1 / r)} a missed fraud, so the model should be more cautious before flagging.`;
        }
        markCost.style.transform = `translateX(${x(t)}px)`;
        markCost.removeAttribute('transform');
        // keep label from colliding with the 0.5 label
        const label = markCost.querySelector('text');
        label.setAttribute('y', Math.abs(x(t) - x(0.5)) < 70 ? 94 : 22);
    }

    fn.addEventListener('input', update);
    fp.addEventListener('input', update);
    update();
})();
