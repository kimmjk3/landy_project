/**
 * 공통 유틸
 */
window.Landy = window.Landy || {};

/** contextPath를 붙인 URL 반환 */
Landy.url = function (path) {
    return (window.APP_CONTEXT_PATH || '') + path;
};
