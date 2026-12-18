<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Landy</title>

	<%@ include file="/WEB-INF/jsp/common/common-head.jsp" %>

	<!-- OpenLayers -->
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ol@10.4.0/ol.css">
	<script src="https://cdn.jsdelivr.net/npm/ol@10.4.0/dist/ol.js"></script>

	<!-- proj4 (좌표계 정의) -->
	<script src="https://cdnjs.cloudflare.com/ajax/libs/proj4js/2.11.0/proj4.js"></script>

	<!-- AG Grid (검색 결과 그리드) -->
	<script src="https://cdn.jsdelivr.net/npm/ag-grid-community@36.3.0/dist/ag-grid-community.min.js"></script>

	<!-- 페이지 CSS -->
	<link rel="stylesheet" href="${pageContext.request.contextPath}/css/main/index.css?v=${v}">

	<!-- 페이지 JS -->
	<script src="${pageContext.request.contextPath}/js/ui/MapControlPanel.js?v=${v}"></script>
	<script src="${pageContext.request.contextPath}/js/map/MapConfig.js?v=${v}"></script>
	<script src="${pageContext.request.contextPath}/js/map/MapManagement.js?v=${v}"></script>
	<script src="${pageContext.request.contextPath}/js/search/AttrSearch.js?v=${v}"></script>
	<script src="${pageContext.request.contextPath}/js/main/index.js?v=${v}"></script>

	<script>
		$(document).ready(() => MainPage.init());
	</script>
</head>
<body>

	<%@ include file="/WEB-INF/jsp/common/header.jsp" %>

	<main class="map-wrap">

		<!-- 검색 결과 패널 (왼쪽에서 펼쳐짐) -->
		<aside class="result-drawer" id="resultDrawer">
			<!-- 접기/펼치기 손잡이 -->
			<button type="button" class="result-drawer-toggle" onclick="attrSearch.toggleResult()" title="접기/펼치기">
				<svg class="result-drawer-toggle-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
					<polyline points="15 18 9 12 15 6"></polyline>
				</svg>
			</button>

			<div class="result-drawer-header">
				<span class="result-drawer-title">검색 결과</span>
				<span class="search-result-count" id="searchResultCount"></span>
				<button type="button" class="result-drawer-close" onclick="attrSearch.closeResult()">✕</button>
			</div>
			<div class="search-result-grid" id="searchResultGrid"></div>
		</aside>

		<!-- 상단 검색 -->
		<div class="search-box" id="searchBox">
			<button type="button" class="search-bar" onclick="attrSearch.toggle()">
				<svg class="search-bar-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<circle cx="11" cy="11" r="7"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
				<span class="search-bar-text">지번으로 검색</span>
				<svg class="search-bar-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<polyline points="6 9 12 15 18 9"></polyline>
				</svg>
			</button>
			<div id="panelContainer"></div>
		</div>

		<!-- 지도 -->
		<div id="map"></div>

		<!-- 확대/축소 -->
		<div class="map-zoom">
			<button type="button" onclick="mapManagement.zoomIn()">+</button>
			<button type="button" onclick="mapManagement.zoomOut()">−</button>
		</div>

		<!-- 배경지도 -->
		<div class="map-basemap">
			<button type="button" class="map-tool-btn" onclick="basemapMenu.toggle()" title="배경지도">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
					<polyline points="2 17 12 22 22 17"></polyline>
					<polyline points="2 12 12 17 22 12"></polyline>
				</svg>
			</button>
			<div class="map-submenu" id="basemapSubMenu">
				<button type="button" id="basemapItem-eMapBasic" onclick="basemapMenu.select('eMapBasic')">바로e맵</button>
				<button type="button" id="basemapItem-eMapWhite" onclick="basemapMenu.select('eMapWhite')">백지도</button>
				<button type="button" id="basemapItem-eMapSatellite" onclick="basemapMenu.select('eMapSatellite')">정사영상</button>
			</div>
		</div>

		<!-- 하단 정보 (좌표, 축척) -->
		<div class="bottom-info-box">
			<div class="coord">
				<span>X:</span>
				<span class="coord-value" id="txtCoordinatesX">-</span>
			</div>
			<div class="coord">
				<span>Y:</span>
				<span class="coord-value" id="txtCoordinatesY">-</span>
			</div>
			<select id="txtScale"></select>
		</div>

	</main>

</body>
</html>
