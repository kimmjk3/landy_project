/* =========================================================
 * 속성검색
 * ========================================================= */

const attrSearch = {

	// 검색바 클릭: 열려 있으면 닫고, 닫혀 있으면 열기
	toggle() {
		if ($('#searchBox').hasClass('open')) {
			this.close();
		} else {
			this.open();
		}
	}

	// 패널 열기: 처음이면 JSP를 받아와서 붙이고, 이미 있으면 보이기만
	, open() {
		$('#searchBox').addClass('open');

		if ($('#attrSearchPanel').length) {
			$('#attrSearchPanel').show();
			return;
		}

		$.ajax({
			  url: Landy.url('/search/attrSearchPanel')
			, type: 'GET'
			, dataType: 'html'
			, success: (html) => {
				$('#panelContainer').append(html);
				this.bindEvents();
				this.loadOptions('/api/regions/sido', {}, 'sido', '시도');
			}
			, error: (err) => console.error('[attrSearch.open]', err)
		});
	}

	// 패널 닫기 (숨기기)
	, close() {
		$('#searchBox').removeClass('open');
		$('#attrSearchPanel').hide();
	}
	
	// 이벤트 연결 (패널이 붙은 다음에 한 번만)
	, bindEvents() {
		$('#sido').on('change', () => this.onChangeSido());
		$('#sigungu').on('change', () => this.onChangeSigungu());
		$('#emd').on('change', () => this.onChangeEmd());
	}

	// 시도 선택 → 하위 콤보 비우고 시군구 불러오기
	, onChangeSido() {
		const sidoCode = $('#sido').val();

		// 1. 하위 콤보 전부 비우기
		this.resetOptions('sigungu', '시군구');
		this.resetOptions('emd', '읍면동');
		this.resetOptions('ri', '리');

		// 2. 시도를 골랐으면 시군구 불러오기
		if (sidoCode) {
			this.loadOptions('/api/regions/sigungu', { sidoCode }, 'sigungu', '시군구');
		}
	}
	
	// 시군구 선택 → 하위 콤보 비우고 읍면동 불러오기
	, onChangeSigungu() {
		const sigunguCode = $('#sigungu').val();

		// 1. 하위 콤보 비우기
		this.resetOptions('emd', '읍면동');
		this.resetOptions('ri', '리');

		// 2. 시군구를 골랐으면 읍면동 불러오기
		if (sigunguCode) {
			this.loadOptions('/api/regions/emd', { sigunguCode }, 'emd', '읍면동');
		}
	}
	
	// 읍면동 선택 → 리 콤보 비우고 리 불러오기
	, onChangeEmd() {
		const emdCode = $('#emd').val();

		this.resetOptions('ri', '리');

		if (emdCode) {
			this.loadOptions('/api/regions/ri', { emdCode }, 'ri', '리');
		}
	}

	// 셀렉트박스 옵션 채우기 (시도/시군구/읍면동/리 공통)
	, loadOptions(url, params, selectId, placeholder) {
		const $select = $('#' + selectId);

		$.ajax({
			  url: Landy.url(url)
			, type: 'GET'
			, data: params
			, dataType: 'json'
			, success: (data) => {
				let html = `<option value="">${placeholder}</option>`;
				(data.list || []).forEach(item => {
					html += `<option value="${item.code}">${item.name}</option>`;
				});
				$select.html(html);
			}
			, error: (err) => console.error('[attrSearch.loadOptions]', err)
		});
	}
	
	// 셀렉트박스를 안내 문구 하나만 남기고 비우기
	, resetOptions(selectId, placeholder) {
		$('#' + selectId).html(`<option value="">${placeholder}</option>`);
	}
};