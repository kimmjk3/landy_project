/* =========================================================
 * 지도 설정값
 * ========================================================= */

const mapConfig = {
	  projection: 'EPSG:5179'                    // 지도 좌표계 (바로e맵 = UTM-K)
	, center: [953901.165, 1952032.081]          // 지도 중심점 (EPSG:5179, 서울시청)
	, zoom: 1
	, scales: [
		  8000000, 4000000, 2000000, 1000000, 500000, 250000, 125000, 60000
		, 30000, 15000, 8000, 4000, 2000, 1000, 500, 250
	]

	// 바로e맵 요청 정보
	, baroEMap: {
		  url: 'https://map.ngii.go.kr/openapi/Gettile.do'
		, key: 'F7A0795414D99BDD12E714F09CF187B6D1FF463233'
		, style: 'korean'
		, matrixSet: 'korean'
		, format: 'image/png'
	}
	
	// 배경지도 목록
	, basemap: {
		  eMapBasic: { name: '바로e맵', layer: 'korean_map' }
		, eMapWhite: { name: '백지도', layer: 'white_map' }
		, eMapSatellite: { name: '정사영상', layer: 'satellite_map' }
	}
	
	, defaultBasemap: 'eMapBasic'
	
	, geoserver: {
		wmsUrl: 'http://localhost:8081/geoserver/landy/wms'
	}
	
	// WMS 레이어 목록 (키 = 테이블명)
	, wmsLayers: {
		LSMD_CONT_LDREG: { name: '연속지적도', layer: 'landy:LSMD_CONT_LDREG' }
	}
	
	// 바로e맵 타일 체계
	, tileGrid: {
		  origin: [-200000, 4000000]             // 타일 시작점 (좌상단)
		, resolutions: [                         // 레벨별 1픽셀당 미터
			  2088.96, 1044.48, 522.24, 261.12, 130.56, 65.28, 32.64, 16.32
			, 8.16, 4.08, 2.04, 1.02, 0.51, 0.255, 0.1275, 0.06375
		]
		, matrixIds: [                           // resolutions와 1:1 레벨 이름
			  'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12'
			, 'L13', 'L14', 'L15', 'L16', 'L17', 'L18', 'L19', 'L20'
		]
	}
};