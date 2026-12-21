/* ============================================================
   自选页面：简易计算器 calculator.js
   作者：章晓豪  学号：24010101148
   知识点：第12章 函数 / 运算符 / 流程控制；第13章 DOM 与事件
   ============================================================ */

'use strict';

const calcDisplay = document.getElementById('calcDisplay');
const calcHistory = document.getElementById('calcHistory');
const historyList = document.getElementById('historyList');

// current：当前显示的操作数；previous：上一个操作数；op：运算符
// overwrite：输入下一个数字时是否覆盖当前显示（按下运算符或等号后为 true）
let current = '0';
let previous = null;
let op = null;
let overwrite = false;

// 运算符转成显示符号
function symbol(o) {
    return { '+': '+', '-': '−', '*': '×', '/': '÷' }[o] || o;
}

// 刷新屏幕
function render() {
    calcDisplay.textContent = current;
    calcHistory.textContent = (op !== null && previous !== null)
        ? previous + ' ' + symbol(op) : '';
}

// 四则运算核心：根据运算符计算两个数，除数为 0 时返回错误标记
function calculate(a, b, operator) {
    a = parseFloat(a);
    b = parseFloat(b);
    let result = 0;
    switch (operator) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/':
            if (b === 0) return 'Error';
            result = a / b;
            break;
    }
    // 消除浮点误差，最多保留 10 位小数
    return String(Math.round(result * 1e10) / 1e10);
}

// 输入数字或小数点
function inputNumber(num) {
    if (overwrite) {
        current = num === '.' ? '0.' : num;
        overwrite = false;
        return;
    }
    if (num === '.') {
        if (!current.includes('.')) current += '.';
    } else {
        current = current === '0' ? num : current + num;
    }
}

// 按下运算符：支持连续运算（如 1+2+3）
function chooseOperator(nextOp) {
    if (op !== null && previous !== null && !overwrite) {
        const result = calculate(previous, current, op);
        if (result === 'Error') {
            showError();
            return;
        }
        current = result;
        previous = result;
    } else {
        previous = current;
    }
    op = nextOp;
    overwrite = true;
    render();
}

// 按下等号
function equals() {
    if (op === null || previous === null) return;
    const expression = previous + ' ' + symbol(op) + ' ' + current;
    const result = calculate(previous, current, op);

    if (result === 'Error') {
        showError();
        return;
    }
    addHistory(expression, result);
    current = result;
    previous = null;
    op = null;
    overwrite = true;
    render();
}

function showError() {
    current = '不能除以 0';
    previous = null;
    op = null;
    overwrite = true;
    render();
}

// 清空（C）
function clearAll() {
    current = '0';
    previous = null;
    op = null;
    overwrite = false;
    render();
}

// 删除末位（退格）
function deleteLast() {
    if (overwrite) return;
    current = current.length > 1 ? current.slice(0, -1) : '0';
    render();
}

// 正负号切换
function toggleSign() {
    if (current === '0' || current === '不能除以 0') return;
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
    render();
}

// 百分比
function percent() {
    current = String(Math.round(parseFloat(current) / 100 * 1e10) / 1e10);
    render();
}

// 用 DOM 操作把一条计算记录添加到历史列表顶部
function addHistory(expression, result) {
    // 首次产生记录时移除“暂无记录”占位项
    const emptyTip = historyList.querySelector('.empty-tip');
    if (emptyTip) emptyTip.remove();

    const li = document.createElement('li');

    const exprSpan = document.createElement('span');
    exprSpan.className = 'expr';
    exprSpan.textContent = expression + ' =';

    const resSpan = document.createElement('span');
    resSpan.className = 'res';
    resSpan.textContent = result;

    li.appendChild(exprSpan);
    li.appendChild(resSpan);
    historyList.prepend(li);
}

// 事件委托：统一处理计算器按钮点击
document.querySelector('.calc-keys').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    // 先按功能动作判断，避免运算符按钮的 data-value 被当成数字
    switch (btn.dataset.action) {
        case 'operator': chooseOperator(btn.dataset.value); return;
        case 'equals': equals(); return;
        case 'clear': clearAll(); return;
        case 'delete': deleteLast(); return;
        case 'sign': toggleSign(); return;
        case 'percent': percent(); return;
    }

    // 其余为数字 / 小数点按钮
    if (btn.dataset.value !== undefined) {
        inputNumber(btn.dataset.value);
        render();
    }
});

// 键盘支持：数字、+ - * /、回车、退格、Esc
document.addEventListener('keydown', (e) => {
    const key = e.key;
    if (/^[0-9.]$/.test(key)) { inputNumber(key); render(); }
    if (['+', '-', '*', '/'].includes(key)) chooseOperator(key);
    if (key === 'Enter' || key === '=') { e.preventDefault(); equals(); }
    if (key === 'Backspace') deleteLast();
    if (key === 'Escape') clearAll();
});

render();