/**
 * 지도 관리 클래스
 */
class MapManagement {

	constructor(id, config) {
		this.config = config;   // 지도 설정값
		this.map = null;        // 지도 객체
		this.view = null;       // 뷰 객체
		this.baseLayer = null;  // 배경지도 레이어
		this.wmsLayers = {};      // ← 추가: 추가한 WMS 레이어 보관 (키 → 레이어)

		this.registerProjection();
		this.createMap(id);
	}

	// 좌표계 등록
	registerProjection() {
		proj4.defs('EPSG:5179',
			'+proj=tmerc +lat_0=38 +lon_0=127.5 +k=0.9996 ' +
			'+x_0=1000000 +y_0=2000000 +ellps=GRS80 +units=m +no_defs');
		ol.proj.proj4.register(proj4);
	}

	// 지도 생성
	createMap(id) {
		const config = this.config;

		// 축척 → 해상도(1픽셀당 m) 변환 (모니터 96dpi 기준)
		const resolutions = config.scales.map(scale => scale * 0.0254 / 96);

		this.view = new ol.View({
			  projection: config.projection
			, center: config.center
			, resolutions: resolutions               // ← tileGrid.resolutions 대신
			, zoom: config.zoom
		});

		this.baseLayer = new ol.layer.Tile();

		this.map = new ol.Map({
			  target: id
			, layers: [this.baseLayer]
			, view: this.view
			, controls: ol.control.defaults.defaults({ zoom: false })
		});

		this.switchBaseLayer(config.defaultBasemap);
	}

	// 바로e맵 Source 생성 (layerName: 'korean_map', 'white_map' ...)
	createBaroEMapSource(layerName) {
		const emap = this.config.baroEMap;
		const grid = this.config.tileGrid;

		return new ol.source.XYZ({
			  projection: this.config.projection
			, tileGrid: new ol.tilegrid.TileGrid({
				  origin: grid.origin
				, resolutions: grid.resolutions
				, tileSize: 256
			})
			// OpenLayers가 요청하는 타일 [z, x, y] → 바로e맵 URL로 변환
			, tileUrlFunction: (tileCoord) => {
				const z = tileCoord[0];
				const col = tileCoord[1];
				const row = tileCoord[2];

				return emap.url
					+ '?apikey=' + emap.key
					+ '&service=WMTS&request=GetTile&version=1.0.0'
					+ '&layer=' + layerName
					+ '&style=' + emap.style
					+ '&format=' + emap.format
					+ '&tilematrixset=' + emap.matrixSet
					+ '&tilematrix=' + grid.matrixIds[z]
					+ '&tilerow=' + row
					+ '&tilecol=' + col;
			}
		});
	}

	// 배경지도 전환 (key: 'eMapBasic', 'eMapWhite', 'eMapSatellite')
	switchBaseLayer(key) {
		const basemap = this.config.basemap[key];

		if (!basemap) {
			console.warn('없는 배경지도:', key);
			return;
		}

		this.baseLayer.setSource(this.createBaroEMapSource(basemap.layer));
		this.currentBasemap = key;   // 지금 켜진 배경지도 기억
	}
	
	// WMS 레이어 추가 (key: config.wmsLayers 의 키, 예: 'LSMD_CONT_LDREG')
	addWmsLayer(key) {
		const info = this.config.wmsLayers[key];

		if (!info) {
			console.warn('없는 WMS 레이어:', key);
			return null;
		}

		const layer = new ol.layer.Image({
			source: new ol.source.ImageWMS({
				  url: this.config.geoserver.wmsUrl
				, params: {
					  LAYERS: info.layer
					, FORMAT: 'image/png'
					, TRANSPARENT: true
					, VERSION: '1.1.1'
				}
				, ratio: 1
			})
		});

		this.map.addLayer(layer);
		this.wmsLayers[key] = layer;
		return layer;
	}

	// 줌 인
	zoomIn() {
		const zoom = this.view.getZoom();
		this.view.animate({ zoom: zoom + 1, duration: 250 });
	}

	// 줌 아웃
	zoomOut() {
		const zoom = this.view.getZoom();
		this.view.animate({ zoom: zoom - 1, duration: 250 });
	}
}