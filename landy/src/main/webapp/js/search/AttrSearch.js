const attrSearch = {

	// 검색 결과 그리드 (처음 검색할 때 한 번만 만들어요)
	grid: null

	// 검색바 열기/닫기
	, toggle() {
		if ($('#searchBox').hasClass('open')) {
			this.close();
		} else {
			this.open();
		}
	}

	// 열기: 패널이 없으면 JSP 조각을 불러와서 붙여요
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

	// 닫기
	, close() {
		$('#searchBox').removeClass('open');
		$('#attrSearchPanel').hide();
	}

	// 이벤트 연결 (패널이 붙은 다음에 한 번만)
	, bindEvents() {
		$('#sido').on('change', () => this.onChangeSido());
		$('#sigungu').on('change', () => this.onChangeSigungu());
		$('#emd').on('change', () => this.onChangeEmd());

		// 검색
		$('#searchBtn').on('click', () => this.search());

		// 본번·부번: 숫자만 입력, Enter로 검색
		$('#bonbun, #bubun')
			.on('input', function () {
				this.value = this.value.replace(/[^0-9]/g, '');
			})
			.on('keydown', (e) => {
				if (e.key === 'Enter') this.search();
			});
	}

	// 시도 변경 → 시군구 조회
	, onChangeSido() {
		this.resetOptions('sigungu', '시군구');
		this.resetOptions('emd', '읍면동');
		this.resetOptions('ri', '리');

		const sidoCode = $('#sido').val();
		if (!sidoCode) return;

		this.loadOptions('/api/regions/sigungu', { sidoCode }, 'sigungu', '시군구');
	}

	// 시군구 변경 → 읍면동 조회
	, onChangeSigungu() {
		this.resetOptions('emd', '읍면동');
		this.resetOptions('ri', '리');

		const sigunguCode = $('#sigungu').val();
		if (!sigunguCode) return;

		this.loadOptions('/api/regions/emd', { sigunguCode }, 'emd', '읍면동');
	}

	// 읍면동 변경 → 리 조회
	, onChangeEmd() {
		this.resetOptions('ri', '리');

		const emdCode = $('#emd').val();
		if (!emdCode) return;

		this.loadOptions('/api/regions/ri', { emdCode }, 'ri', '리');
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
				const list = data.list || [];

				let html = `<option value="">${placeholder}</option>`;
				list.forEach(item => {
					html += `<option value="${item.code}">${item.name}</option>`;
				});
				$select.html(html);

				// 고를 게 없으면 비활성화 (예: 리가 없는 동 지역)
				$select.prop('disabled', list.length === 0);
			}
			, error: (err) => console.error('[attrSearch.loadOptions]', err)
		});
	}

	// 셀렉트박스를 안내 문구 하나만 남기고 비우기
	, resetOptions(selectId, placeholder) {
		$('#' + selectId)
			.html(`<option value="">${placeholder}</option>`)
			.prop('disabled', false);
	}

	// 필지 검색
	, search() {
		const emdCode = $('#emd').val();
		const $ri = $('#ri');
		const riCode = $ri.val();

		// 1. 검사
		if (!emdCode) {
			alert('읍면동까지 선택하세요.');
			return;
		}
		if (!$ri.prop('disabled') && !riCode) {
			alert('리를 선택하세요.');
			return;
		}
		if (!$('#bonbun').val() && $('#bubun').val()) {
			alert('본번을 입력하세요.');
			$('#bonbun').focus();
			return;
		}

		// 2. 본번을 넣었으면 4자리로 맞춰서 입력칸에 다시 보여주기 (1 → 0001, 부번 없으면 0000)
		const $bonbun = $('#bonbun');
		const $bubun = $('#bubun');
		if ($bonbun.val()) {
			$bonbun.val($bonbun.val().padStart(4, '0'));
			$bubun.val(($bubun.val() || '0').padStart(4, '0'));
		}

		// 3. 파라미터
		const params = {
			  emdCode
			, isMountain: $('#isMountain').is(':checked')
			, bonbun: $bonbun.val()
			, bubun: $bubun.val()
		};
		if (riCode) {
			params.riCode = riCode;
		}

		// 4. 검색 당시의 지역명 (주소 칸에 씀)
		let regionName = $('#sido option:selected').text()
			+ ' ' + $('#sigungu option:selected').text()
			+ ' ' + $('#emd option:selected').text();

		// 리는 골랐을 때만 붙이기 (서울은 리가 없음)
		if (riCode) {
			regionName += ' ' + $('#ri option:selected').text();
		}

		// 5. 검색바에 검색 조건 표시 (예: 서울특별시 강남구 역삼동 산 0001-0000)
		let keyword = regionName;
		if (params.isMountain) {
			keyword += ' 산';
		}
		if (params.bonbun) {
			keyword += ' ' + params.bonbun + '-' + params.bubun;
		}
		$('.search-bar-text').text(keyword);
		$('#searchBox').addClass('has-keyword');

		// 6. 조회
		$.ajax({
			  url: Landy.url('/api/parcels')
			, type: 'GET'
			, data: params
			, dataType: 'json'
			, success: (data) => this.renderResult(data.list || [], regionName)
			, error: (err) => console.error('[attrSearch.search]', err)
		});
	}

	// PNU → 지번 (본번 4자리-부번 4자리, 예: 0012-0001)
	, toBunji(pnu) {
		return pnu.substring(11, 15) + '-' + pnu.substring(15, 19);
	}

	// 지번 컬럼 → 지목 (마지막 한 글자, 예: "12-1 대" → 대)
	, toJimok(jibun) {
		return jibun.trim().slice(-1);
	}

	// 검색 결과 그리드 생성
	, initGrid() {
		const gridOptions = {
			  columnDefs: [
				  { headerName: '주소', field: 'address', flex: 2, tooltipField: 'address' }
				, { headerName: '지번', field: 'bunji', flex: 1 }
				, { headerName: '지목', field: 'jimok', width: 70 }
			  ]
			, defaultColDef: {
				  sortable: true
				, resizable: true
			  }
			, rowData: []
			, localeText: {
				  noRowsToShow: '검색 결과가 없습니다.'
			  }
		};

		this.grid = agGrid.createGrid(document.getElementById('searchResultGrid'), gridOptions);
	}

	// 검색 결과 그리기
	, renderResult(list, regionName) {
		// 1. 결과 패널 열기
		$('.map-wrap').addClass('has-result result-open');

		// 2. 건수
		$('#searchResultCount').text(`${list.length.toLocaleString()}건`);

		// 3. 화면에 보여줄 칸 만들기 (주소, 지번, 지목)
		const rows = list.map(item => ({
			  ...item
			, address: regionName
			, bunji: this.toBunji(item.pnu)
			, jimok: this.toJimok(item.jibun)
		}));

		// 4. 그리드가 없으면 만들고, 데이터 넣기
		if (!this.grid) {
			this.initGrid();
		}
		this.grid.setGridOption('rowData', rows);
	}

	// 결과 패널 접기/펼치기
	, toggleResult() {
		$('.map-wrap').toggleClass('result-open');
	}

	// 결과 패널 닫기 (손잡이까지 숨김)
	, closeResult() {
		$('.map-wrap').removeClass('has-result result-open');

		// 검색바 문구 원래대로
		$('.search-bar-text').text('지번으로 검색');
		$('#searchBox').removeClass('has-keyword');
	}
};