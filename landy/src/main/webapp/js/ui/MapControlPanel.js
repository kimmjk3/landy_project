/* =========================================================
 * 지도 우측 메뉴 (배경지도 등)
 * ========================================================= */

const basemapMenu = {
	
	corrent: null

	// 서브메뉴 열기/닫기 전환
	, toggle() {
		$('#basemapSubMenu').toggleClass('open');
	}

	// 서브메뉴 닫기
	, close() {
		$('#basemapSubMenu').removeClass('open');
	}
	
	// 배경지도 선택
	, select(key) {
		this.close();
		this.setActiveItem(key);
		mapManagement.switchBaseLayer(key);
		this.current = key;
	}
	
	// 선택된 항목 강조 표시
	, setActiveItem(key) {
		$('#basemapSubMenu .basemapItem').removeClass('selected');
		$('#basemapItem-' + key).addClass('selected');
	}
};

// 메뉴 바깥을 클릭하면 닫기
$(document).on('click', (e) => {
	const $wrap = $('.map-basemap');

	// 클릭한 곳이 배경지도 영역(버튼 + 메뉴) 밖이면 닫기
	if ($wrap.length && !$.contains($wrap[0], e.target)) {
		basemapMenu.close();
	}
});