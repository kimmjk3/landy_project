<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8" %>

<!-- 속성검색 패널 (검색바 아래로 펼쳐짐) -->
<section class="search-panel" id="attrSearchPanel">

    <div class="search-combo">
        <select id="sido"><option value="">시도</option></select>
        <select id="sigungu"><option value="">시군구</option></select>
        <select id="emd"><option value="">읍면동</option></select>
        <select id="ri"><option value="">리</option></select>
    </div>

    <div class="search-jibun">
        <label class="chk-mountain"><input type="checkbox" id="isMountain"> 산</label>
        <input type="text" id="bonbun" placeholder="본번" maxlength="4">
        <span>-</span>
        <input type="text" id="bubun" placeholder="부번" maxlength="4">
        <button type="button" class="search-btn" id="searchBtn">검색</button>
    </div>

</section>