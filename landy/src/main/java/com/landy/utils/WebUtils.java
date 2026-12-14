package com.landy.utils;

import javax.servlet.http.HttpServletRequest;

/**
 * [WebUtils] HTTP 요청 공통 유틸리티
 */
public final class WebUtils {
    private WebUtils() {}

    /** 리버스 프록시(Nginx 등)를 고려한 실제 클라이언트 IP 추출 */
    public static String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        if (ip != null && ip.contains(",")) {
            ip = ip.split(",")[0].trim();
        }
        return ip;
    }
}
