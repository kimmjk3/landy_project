/**
 * 메인 페이지 (지도)
 */
var MainPage = {

	/** 진입점: index.jsp 의 document.ready 에서 호출 */
	init: function() {
		window.mapManagement = new MapManagement('map', mapConfig);
		mapManagement.addWmsLayer('LSMD_CONT_LDREG');
		basemapMenu.setActiveItem(mapConfig.defaultBasemap); 
		this.initCoordinateDisplay();
		this.initScaleSelect(); 
	},

	initCoordinateDisplay: function() {
        const $elX = $('#txtCoordinatesX');
        const $elY = $('#txtCoordinatesY');
        
        function format(n) {
            return n.toLocaleString('en-US', {
                minimumFractionDigits: 3,
                maximumFractionDigits: 3
            });
        }
        
        mapManagement.map.on('pointermove', function (evt) {
            const coord = evt.coordinate;   // [x, y] (EPSG:5179)
            $elX.text(format(coord[0]));
            $elY.text(format(coord[1]));
        });
	},
	
    initScaleSelect: function () {
        const $sel = $('#txtScale');
        const view = mapManagement.view;

        // resolution(1픽셀당 m) → 축척 분모 (모니터 96dpi 기준)
        function resolutionToScale(resolution) {
            const metersPerPixel = 0.0254 / 96;   // 1인치 = 0.0254m, 1인치 = 96px
            return Math.round(resolution / metersPerPixel);
        }

        // 1. 옵션 만들기: value = 줌 레벨, 글자 = 축척
        let html = '';
        view.getResolutions().forEach(function (res, zoom) {
            html += '<option value="' + zoom + '">'
                  + resolutionToScale(res).toLocaleString('ko-KR')
                  + '</option>';
        });
        $sel.html(html);

        // 2. 지도 → 셀렉트: 줌이 바뀌면 셀렉트 값 맞추기
        function syncSelect() {
            $sel.val(Math.round(view.getZoom()));
        }
        view.on('change:resolution', syncSelect);
        syncSelect();   // 처음 한 번

        // 3. 셀렉트 → 지도: 고르면 그 줌으로 이동
        $sel.on('change', function () {
            view.animate({ zoom: Number(this.value), duration: 250 });
        });
    }

};