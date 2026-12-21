/* ============================================================
   个人博客系统 公共脚本 main.js
   作者：章晓豪  学号：24010101148
   说明：所有页面通过 <script src="js/main.js" defer></script> 引入，
        按页面中是否存在对应元素决定是否执行，体现“行为层”分离。
   ============================================================ */

'use strict';

/* ---------- 移动端导航展开 / 收起 ---------- */
const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('.nav-list');
if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
        navList.classList.toggle('open');
    });
}

/* ---------- 第9/13章：返回顶部按钮（BOM 滚动事件） ---------- */
const backTopBtn = document.querySelector('.back-top');
if (backTopBtn) {
    window.addEventListener('scroll', () => {
        // 滚动超过 300px 时显示按钮
        if (window.scrollY > 300) {
            backTopBtn.classList.add('show');
        } else {
            backTopBtn.classList.remove('show');
        }
    });
    backTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ---------- 第13章：管理员登录表单校验 ---------- */
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // 静态页面：阻止默认提交，用 JS 模拟登录

        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        const errorBox = document.getElementById('loginError');

        if (username === '') {
            errorBox.textContent = '请输入管理员用户名';
            document.getElementById('username').focus();
            return;
        }
        if (password === '') {
            errorBox.textContent = '请输入密码';
            document.getElementById('password').focus();
            return;
        }
        if (password.length < 6) {
            errorBox.textContent = '密码长度不能少于 6 位';
            return;
        }

        // 演示账号：admin / 123456
        if (username === 'admin' && password === '123456') {
            errorBox.style.color = '#10b981';
            errorBox.textContent = '登录成功，正在进入后台…';
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 700);
        } else {
            errorBox.textContent = '用户名或密码错误（演示账号 admin / 123456）';
        }
    });
}


/* ---------- 第13章：后台文章表格 全选 / 取消 / 反选 ---------- */
const selectAllBox = document.getElementById('selectAll');
const rowBoxes = document.getElementsByName('articleCheck');

if (selectAllBox && rowBoxes.length > 0) {
    // 全选 / 取消全选
    selectAllBox.addEventListener('change', () => {
        for (let i = 0; i < rowBoxes.length; i++) {
            rowBoxes[i].checked = selectAllBox.checked;
        }
    });

    // 反选：遍历 NodeList 逐个取反
    const invertBtn = document.getElementById('invertBtn');
    if (invertBtn) {
        invertBtn.addEventListener('click', () => {
            for (let i = 0; i < rowBoxes.length; i++) {
                rowBoxes[i].checked = !rowBoxes[i].checked;
            }
            syncSelectAll();
        });
    }

    // 根据每行勾选状态同步全选框
    function syncSelectAll() {
        let checkedCount = 0;
        for (let i = 0; i < rowBoxes.length; i++) {
            if (rowBoxes[i].checked) checkedCount++;
        }
        selectAllBox.checked = checkedCount === rowBoxes.length;
    }

    for (let i = 0; i < rowBoxes.length; i++) {
        rowBoxes[i].addEventListener('change', syncSelectAll);
    }
}

/* ---------- 第13章：后台欢迎提示 + 倒计时（setTimeout / setInterval） ---------- */
const toast = document.getElementById('toast');
function showToast(message, duration = 2600) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
}

if (document.body.dataset.page === 'admin') {
    // 进入后台延迟弹出欢迎提示
    setTimeout(() => showToast('欢迎回来，管理员！'), 500);

    // 倒计时：重复启动前先清除旧定时器，避免越走越快
    const countdownEl = document.getElementById('countdown');
    let seconds = 30;
    let timerId = null;

    function startCountdown() {
        if (timerId !== null) clearInterval(timerId); // 关键：先清旧定时器
        seconds = 30;
        if (countdownEl) countdownEl.textContent = seconds + ' 秒';
        timerId = setInterval(() => {
            seconds--;
            if (countdownEl) countdownEl.textContent = seconds + ' 秒';
            if (seconds <= 0) {
                clearInterval(timerId);
                timerId = null;
                if (countdownEl) countdownEl.textContent = '已自动刷新';
            }
        }, 1000);
    }
    startCountdown();

    const restartTimerBtn = document.getElementById('restartTimer');
    if (restartTimerBtn) {
        restartTimerBtn.addEventListener('click', startCountdown);
    }

    // window.open 必须放在用户点击事件中，避免被浏览器拦截
    const openPublishBtn = document.getElementById('openPublish');
    if (openPublishBtn) {
        openPublishBtn.addEventListener('click', () => {
            window.open('publish.html', '_blank', 'width=900,height=700');
        });
    }

    // 批量删除：读取勾选项数量
    const batchDeleteBtn = document.getElementById('batchDelete');
    if (batchDeleteBtn) {
        batchDeleteBtn.addEventListener('click', () => {
            let count = 0;
            for (let i = 0; i < rowBoxes.length; i++) {
                if (rowBoxes[i].checked) count++;
            }
            if (count === 0) {
                showToast('请先勾选要操作的文章', 2000);
                return;
            }
            if (confirm('确定删除选中的 ' + count + ' 篇文章吗？（演示，不会真正删除）')) {
                showToast('已删除 ' + count + ' 篇文章（演示）');
            }
        });
    }
}

/* ---------- 第12/13章：发布文章 字数统计与提交校验 ---------- */
const publishForm = document.getElementById('publishForm');
if (publishForm) {
    const titleInput = document.getElementById('title');
    const contentArea = document.getElementById('content');
    const titleCount = document.getElementById('titleCount');
    const contentCount = document.getElementById('contentCount');
    const TITLE_MAX = 40;

    // 标题字数实时统计
    if (titleInput && titleCount) {
        titleInput.addEventListener('input', () => {
            const len = titleInput.value.length;
            titleCount.textContent = len + ' / ' + TITLE_MAX;
            titleCount.classList.toggle('over', len > TITLE_MAX);
        });
    }

    // 正文字数实时统计
    if (contentArea && contentCount) {
        contentArea.addEventListener('input', () => {
            contentCount.textContent = contentArea.value.length + ' 字';
        });
    }

    publishForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = titleInput.value.trim();
        const content = contentArea.value.trim();
        const category = document.getElementById('category').value;
        const errorBox = document.getElementById('publishError');

        if (title === '') {
            errorBox.textContent = '文章标题不能为空';
            titleInput.focus();
            return;
        }
        if (title.length > TITLE_MAX) {
            errorBox.textContent = '标题不能超过 ' + TITLE_MAX + ' 个字';
            return;
        }
        if (category === '') {
            errorBox.textContent = '请选择文章分类';
            return;
        }
        if (content.length < 20) {
            errorBox.textContent = '正文不少于 20 个字（当前 ' + content.length + ' 字）';
            contentArea.focus();
            return;
        }

        errorBox.style.color = '#10b981';
        errorBox.textContent = '发布成功，2 秒后返回后台…';
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 2000);
    });

    // 重置时同步清空字数统计
    publishForm.addEventListener('reset', () => {
        if (titleCount) titleCount.textContent = '0 / ' + TITLE_MAX;
        if (contentCount) contentCount.textContent = '0 字';
        const errorBox = document.getElementById('publishError');
        if (errorBox) errorBox.textContent = '';
    });
}


/* ---------- 第5章：文章详情 音频播放控制 ---------- */
const audioPlayer = document.getElementById('audioPlayer');
const audioToggle = document.getElementById('audioToggle');
const volumeRange = document.getElementById('volumeRange');
if (audioPlayer && audioToggle) {
    audioToggle.addEventListener('click', () => {
        if (audioPlayer.paused) {
            audioPlayer.play();
            audioToggle.textContent = '暂停';
        } else {
            audioPlayer.pause();
            audioToggle.textContent = '播放';
        }
    });
    audioPlayer.addEventListener('ended', () => {
        audioToggle.textContent = '播放';
    });
    if (volumeRange) {
        volumeRange.addEventListener('input', () => {
            audioPlayer.volume = volumeRange.value / 100;
        });
    }
}