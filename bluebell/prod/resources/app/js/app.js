/* App-phone navigation. Menu data comes from the permission-filtered session tree. */
(function (window, $) {
    'use strict';

    function normalizePath(path) {
        var value = (path || '').split('?')[0].replace(/;jsessionid=[^/;?]*/gi, '');
        var prefix = window.contextPath || '';
        if (prefix && (value === prefix || value.indexOf(prefix + '/') === 0)) {
            value = value.substring(prefix.length);
        }
        return value;
    }

    function resolve(menuList, path) {
        if (!Array.isArray(menuList) || !menuList.length) return null;
        path = normalizePath(path);
        var candidates = [];
        var i, j, depth1, children, url;
        // A child exact match takes precedence over a parent's landing URL.
        for (i = 0; i < menuList.length; i++) {
            depth1 = menuList[i];
            children = depth1.children || [];
            for (j = 0; j < children.length; j++) {
                url = normalizePath(children[j].menuUrl);
                if (url && url === path) return { depth1: depth1, depth2: children[j] };
                candidates.push({ depth1: depth1, depth2: children[j], url: url });
            }
            candidates.push({ depth1: depth1, depth2: null, url: normalizePath(depth1.menuUrl) });
        }
        for (i = 0; i < menuList.length; i++) {
            url = normalizePath(menuList[i].menuUrl);
            if (url && url === path) return { depth1: menuList[i], depth2: null };
        }
        var best = null;
        var longest = -1;
        for (i = 0; i < candidates.length; i++) {
            url = candidates[i].url;
            if (!/[A-Z][a-z]*\.do$/.test(url)) continue;
            var stem = url.replace(/[A-Z][a-z]*\.do$/, '');
            if (path.indexOf(stem) === 0 && /^[A-Z].*\.do$/.test(path.substring(stem.length)) && stem.length > longest) {
                best = { depth1: candidates[i].depth1, depth2: candidates[i].depth2 };
                longest = stem.length;
            }
        }
        return best;
    }

    function escapeHtml(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
        });
    }

    function buildSubTabs(depth1, depth2) {
        var children = depth1 && depth1.children || [];
        var links = [];
        children.forEach(function (menu) {
            if (menu.menuDspYn !== 'Y' || menu.moveType === 'F') return;
            var url = menu.menuUrl || '';
            var prefix = window.contextPath || '';
            // Only application paths belong in this navigation; never execute menu strings.
            if (!/^\/(?![\/\\])/.test(url)) return;
            if (prefix && url.indexOf(prefix + '/') !== 0) url = prefix + url;
            var active = depth2 && String(menu.menuSeq) === String(depth2.menuSeq);
            links.push('<a href="' + escapeHtml(url) + '"' + (active ? ' class="on" aria-current="page"' : '') + '>' + escapeHtml(menu.menuName) + '</a>');
        });
        return links.length ? '<nav class="h-tab">' + links.join('') + '</nav>' : '';
    }

    window.AppUi = { resolve: resolve, buildSubTabs: buildSubTabs };

    $(function () {
        if (!document.body.classList.contains('app-phone')) return;
        var data = document.getElementById('appMenuData');
        window.appMenuList = data ? JSON.parse(data.getAttribute('data-menu')) : [];
        // 관리자 저장 시 XSS 필터가 메뉴명을 엔티티로 저장(& → &amp;) → 한 번 풀어야 출력 시 이중 이스케이프 안 됨
        (function decodeMenuName(list) {
            $.each(list || [], function (i, m) {
                m.menuName = $('<textarea>').html(m.menuName == null ? '' : m.menuName).text();
                decodeMenuName(m.children);
            });
        })(window.appMenuList);
        var path = normalizePath(window.location.pathname);
        var current = resolve(window.appMenuList, path);
        // 화면이 menuSeq를 넘기면(대시보드 지표 탭처럼 URL로 못 찾는 화면) 그 메뉴를 우선
        var navSeq = String($('#pageNavi').data('menuSeq') || '');
        if (navSeq) {
            window.appMenuList.some(function (d1) {
                return (d1.children || []).some(function (d2) {
                    if (String(d2.menuSeq) !== navSeq) return false;
                    current = { depth1: d1, depth2: d2 };
                    return true;
                });
            });
        }
        // 앱에는 PC 서브메뉴(#subGnb)가 없어 pageNavigation이 타이틀을 못 채움 → 2depth 메뉴명으로
        // 비었거나 화면이 접미사만 붙인 경우(applyI의 ' 조회/신청')만 앞에 메뉴명을 넣음
        var $pageTitle = $('#pageTitle');
        if (current && current.depth2 && /^(\s|$)/.test($pageTitle.text())) {
            $pageTitle.text(current.depth2.menuName + $pageTitle.text());
        }
        var tab = '';
        if (path.indexOf('/main/') === 0) {
            tab = 'home';
        } else if (/^\/help\/board\/bbkNews[A-Z]/.test(path) && $('.tabbar .tb-news').length) {
            tab = 'news';
        } else if (current) {
            tab = { '11': 'course', '100000103': 'study', '100000660': 'team' }[String(current.depth1.menuSeq)] || '';
        }
        $('.tabbar li').removeClass('on');
        if (tab) $('.tabbar .tb-' + tab).addClass('on').find('a').attr('aria-current', 'page');

        var header = $('.app-header.h-sub');
        if (header.length) {
            header.find('.h-title').text(current ? current.depth1.menuName : ($('.sub-tit').first().text() || ''));
            header.append(buildSubTabs(current && current.depth1, current && current.depth2));
            var active = header.find('.h-tab a.on')[0];
            if (active) {
                var nav = active.parentNode;
                nav.scrollLeft = active.offsetLeft - nav.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
            }
        }
        $('.app-header .btn-back').on('click', function () {
            if (window.history.length > 1) window.history.back();
            else window.location.href = (window.contextPath || '') + '/main/main.do';
        });

        // [퍼블 2026-12-24 테스트 이슈 15번] 스크롤 내리면 헤더 숨김(body.app-header-hide), 올리면 보임. 숨김 모양은 app.css
        var headerEl = document.querySelector('.app-header');
        if (headerEl) {
            var lastY = window.pageYOffset;
            var ticking = false;
            var SCROLL_GAP = 8; // px. 이만큼 움직여야 방향으로 인정 (손떨림 무시)
            var updateHeader = function () {
                ticking = false;
                var maxY = document.documentElement.scrollHeight - window.innerHeight;
                var y = Math.min(Math.max(window.pageYOffset, 0), Math.max(maxY, 0)); // iOS 위·아래 튕김 무시
                var diff = y - lastY;
                if (Math.abs(diff) < SCROLL_GAP) return;
                if (diff > 0 && y > headerEl.offsetHeight) document.body.classList.add('app-header-hide');
                else if (diff < 0) document.body.classList.remove('app-header-hide');
                lastY = y;
            };
            window.addEventListener('scroll', function () {
                if (ticking) return;
                ticking = true;
                window.requestAnimationFrame(updateHeader);
            }, { passive: true });
        }
    });
})(window, jQuery);
