<%@ page contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<section class="search-panel" id="attrSearchPanel">

    <!-- 지역 선택 -->
    <div class="search-combo">
        <select id="sido"><option value="">시도</option></select>
        <select id="sigungu"><option value="">시군구</option></select>
        <select id="emd"><option value="">읍면동</option></select>
        <select id="ri"><option value="">리</option></select>
    </div>

    <!-- 지번 입력 -->
    <div class="search-jibun">
        <label class="chk-mountain">
            <input type="checkbox" id="isMountain"> 산
        </label>
        <input type="text" id="bonbun" maxlength="4" placeholder="본번">
        <input type="text" id="bubun" maxlength="4" placeholder="부번">
        <button type="button" class="search-btn" id="searchBtn">검색</button>
    </div>

</section>
