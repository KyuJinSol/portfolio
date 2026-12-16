const links = document.querySelectorAll(".tab-btn, .section-link");
const panels = document.querySelectorAll(".panel");

function showPanel(targetPanel, targetSelector) {
    links.forEach(function (menuLink) {
        if (menuLink.getAttribute("href") === targetSelector) {
            menuLink.classList.add("active");
        } else {
            menuLink.classList.remove("active");
        }
    });

    panels.forEach(function (panel) {
        panel.classList.remove("active", "panel-leaving", "panel-entering");
    });

    targetPanel.classList.add("active", "panel-entering");
}

links.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const targetSelector = link.getAttribute("href");
        const targetPanel = document.querySelector(targetSelector);
        const currentPanel = document.querySelector(".panel.active");

        if (targetPanel === null || targetPanel === currentPanel) {
            return;
        }

        if (currentPanel === null) {
            showPanel(targetPanel, targetSelector);
            return;
        }

        
        if (currentPanel.classList.contains("panel-leaving")) {
            return;
        }

        currentPanel.classList.remove("panel-entering");
        currentPanel.classList.add("panel-leaving");

        
        setTimeout(function () {
            showPanel(targetPanel, targetSelector);
        }, 400);
    });
});

// 다크 모드 전환
const modeButton = document.getElementById("mode");

if (modeButton !== null) {
    modeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            modeButton.textContent = "☀️ 라이트 모드";
        } else {
            modeButton.textContent = "🌙 다크 모드";
        }
    });
}

// 모바일 햄버거 메뉴
function setupMobileMenu() {
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const menu = document.getElementById("menu");

    if (hamburgerBtn === null) {
        return;
    }

    if (menu === null) {
        return;
    }

    hamburgerBtn.addEventListener("click", function () {
        menu.classList.toggle("active");
        if (menu.classList.contains("active")) {
            hamburgerBtn.textContent = "✕ 메뉴 닫기";
        } else {
            hamburgerBtn.textContent = "☰ 메뉴 열기";
        }
    });

    // 상단 메뉴나 마인드맵에서 섹션을 고르면 모바일 메뉴 닫기
    links.forEach(function (menuLink) {
        menuLink.addEventListener("click", function () {
            menu.classList.remove("active");
            hamburgerBtn.textContent = "☰ 메뉴 열기";
        });
    });
}

setupMobileMenu();

// 마인드맵에 AOS 등장 효과 적용
if (typeof AOS !== "undefined") {
    document.documentElement.classList.add("aos-ready");
    AOS.init({
        offset: 0,
        duration: 650,
        once: true
    });
}