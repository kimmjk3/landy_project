<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <%@ include file="/WEB-INF/jsp/common/common-head.jsp" %>
    <title>Landy</title>
    
    <!-- OpenLayers (지도 라이브러리) -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ol@10.4.0/ol.css">
    <script src="https://cdn.jsdelivr.net/npm/ol@10.4.0/dist/ol.js"></script>
    <!-- proj4 (좌표계 변환: 바로e맵은 EPSG:5179) -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.11.0/proj4.js"></script>
    
    <link rel="stylesheet" href="${pageContext.request.contextPath}/css/main/index.css?v=${v}">
    
    <script src="${pageContext.request.contextPath}/js/ui/MapControlPanel.js?v=${v}"></script>
    <script src="${pageContext.request.contextPath}/js/map/MapConfig.js?v=${v}"></script>
    <script src="${pageContext.request.contextPath}/js/map/MapManagement.js?v=${v}"></script>
    <script src="${pageContext.request.contextPath}/js/search/AttrSearch.js?v=${v}"></script>
    <script src="${pageContext.request.contextPath}/js/main/index.js?v=${v}"></script>
    
    <script>
        $(document).ready(function () {
            MainPage.init();
        });
    </script>
</head>
<body>
    <%@ include file="/WEB-INF/jsp/common/header.jsp" %>

    <main class="map-wrap">
    
        <!-- 상단 검색 -->
        <div class="search-box" id="searchBox">
            <button type="button" class="search-bar" onclick="attrSearch.toggle();">
                <svg class="search-bar-icon" width="18" height="18" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                    <circle cx="11" cy="11" r="7"/>
                    <path d="m20 20-4-4"/>
                </svg>
                <span class="search-bar-text">지번으로 검색</span>
                <svg class="search-bar-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                </svg>
            </button>

            <!-- 상세 검색 패널이 붙을 자리 (ajax로 받아온 JSP 조각) -->
            <div id="panelContainer"></div>
        </div>
    
        <div id="map"></div>
        <div class="map-zoom">
            <button type="button" onclick="mapManagement.zoomIn();" title="확대">+</button>
            <button type="button" onclick="mapManagement.zoomOut();" title="축소">−</button>
        </div>
        
        <!-- 배경지도 -->
        <div class="map-basemap">
            <button type="button" id="basemapBtn" class="map-tool-btn"
                    onclick="basemapMenu.toggle();" title="배경지도">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" stroke-width="2" stroke-linejoin="round">
                    <path d="M12 3 2 8l10 5 10-5-10-5Z"/>
                    <path d="m2 13 10 5 10-5"/>
                </svg>
            </button>

            <div id="basemapSubMenu" class="map-submenu">
                <button type="button" class="basemapItem" id="basemapItem-eMapBasic" onclick="basemapMenu.select('eMapBasic');">바로e맵</button>
                <button type="button" class="basemapItem" id="basemapItem-eMapWhite" onclick="basemapMenu.select('eMapWhite');">백지도</button>
                <button type="button" class="basemapItem" id="basemapItem-eMapSatellite" onclick="basemapMenu.select('eMapSatellite');">정사영상</button>
            </div>
        </div>
        
        <!-- 하단 정보 (좌표) -->
        <div class="bottom-info-box">
            <div class="coord">
                <label for="txtScale" class="coord-label">1 :</label>
                <select id="txtScale"></select>
            </div>
            <div class="coord">
                <span class="coord-label">X :</span>
                <span id="txtCoordinatesX" class="coord-value">-</span>
            </div>
            <div class="coord">
                <span class="coord-label">Y :</span>
                <span id="txtCoordinatesY" class="coord-value">-</span>
            </div>
        </div>
    </main>
</body>
</html>
