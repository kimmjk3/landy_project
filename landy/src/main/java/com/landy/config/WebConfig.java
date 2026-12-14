package com.landy.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * [WebConfig] Spring MVC 공통 설정
 * - 인터셉터, CORS, 정적 리소스 등은 필요해지면 여기에 추가
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        // 예) registry.addInterceptor(new XxxInterceptor()).addPathPatterns("/**");
    }
}
