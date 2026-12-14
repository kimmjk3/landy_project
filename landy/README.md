# Landy

지도 기반 토지 조회 서비스 (개인 포트폴리오)

## 스택
- Java 11 / Spring Boot 2.7.18
- JSP + JSTL, jQuery 3.7.1
- Gradle 7.6.1 (Wrapper)
- 패키징: WAR (내장 Tomcat 실행 + 외부 WAS 배포 둘 다 가능)

## 실행
```bash
./gradlew bootRun        # Windows: gradlew.bat bootRun
```
http://localhost:8080

## 빌드
```bash
./gradlew build          # build/libs/landy-0.0.1-SNAPSHOT.war
```

## 구조
```
src/main/java/com/landy
├── LandyApplication.java
├── ServletInitializer.java
├── config/WebConfig.java
├── common/AppConstants.java
├── main/web/MainController.java
└── utils/WebUtils.java
src/main/webapp
├── WEB-INF/jsp/common  (common-head, header)
├── WEB-INF/jsp/main    (index)
├── css/ js/ images/
```
