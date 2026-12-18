package com.landy.search.service;

import java.net.URI;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.landy.search.mapper.AttrSearchMapper;

import lombok.RequiredArgsConstructor;

/**
 * [AttrSearchService] 속성검색 - 브이월드 API 호출
 */
@Service
@RequiredArgsConstructor
public class AttrSearchService {

    @Value("${vworld.url}")
    private String vworldUrl;

    @Value("${vworld.key}")
    private String vworldKey;

    @Value("${vworld.domain}")
    private String vworldDomain;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final AttrSearchMapper attrSearchMapper;

    /**
     * 시도 목록
     */
    public List<Map<String, String>> getSidoList() throws Exception {
        return getRegionList("admCodeList", null);
    }
    
    /**
     * 시군구 목록
     * @param sidoCode 시도 코드 (2자리, 예: 11)
     */
    public List<Map<String, String>> getSigunguList(String sidoCode) throws Exception {
        return getRegionList("admSiList", sidoCode);
    }
    
    /**
     * 읍면동 목록
     * @param sigunguCode 시군구 코드 (5자리, 예: 11110)
     */
    public List<Map<String, String>> getEmdList(String sigunguCode) throws Exception {
        return getRegionList("admDongList", sigunguCode);
    }
    
    /**
     * 리 목록
     * @param emdCode 읍면동 코드 (8자리, 예: 41820250)
     */
    public List<Map<String, String>> getRiList(String emdCode) throws Exception {
        return getRegionList("admReeList", emdCode);
    }
    
    /**
     * 행정구역 목록 공통 호출 (브이월드 NED API)
     * @param operation  API 이름 (admCodeList, admSiList ...)
     * @param parentCode 상위 행정구역 코드 (시도 목록은 null)
     */
    private List<Map<String, String>> getRegionList(String operation, String parentCode) throws Exception {

        // 1. 요청 URL 만들기
        UriComponentsBuilder builder = UriComponentsBuilder
                .fromHttpUrl(vworldUrl + "/ned/data/" + operation)   // ← 바뀐 곳 A
                .queryParam("key", vworldKey)
                .queryParam("domain", vworldDomain)
                .queryParam("format", "json")
                .queryParam("numOfRows", 100)
                .queryParam("pageNo", 1);

        if (parentCode != null) {                                    // ← 바뀐 곳 B
            builder.queryParam("admCode", parentCode);
        }

        URI uri = builder.encode().build().toUri();

        // 2. 브이월드 호출 → JSON 트리로 읽기
        byte[] body = restTemplate.getForObject(uri, byte[].class);
        JsonNode root = objectMapper.readTree(body);

        // 3. admVOList.admVOList 배열 꺼내기
        JsonNode items = root.path("admVOList").path("admVOList");

        // 4. { code, name } 형태로 바꾸기
        List<Map<String, String>> list = new ArrayList<>();
        for (JsonNode item : items) {
            Map<String, String> row = new HashMap<>();
            row.put("code", item.path("admCode").asText());
            row.put("name", item.path("lowestAdmCodeNm").asText());  // ← 바뀐 곳 C
            list.add(row);
        }
        return list;
    }
    
    /**
     * 필지 목록 조회
     * @param params emdCode    읍면동 코드 (8자리, 필수)
     *               riCode     리 코드 (10자리, 동 지역이면 없음)
     *               isMountain 산 여부 ("true" / "false")
     *               bonbun     본번
     *               bubun      부번
     */
	public List<Map<String, Object>> getParcelList(Map<String, String> params) {
		String emdCode = params.get("emdCode");
		String riCode = params.get("riCode");
		boolean isMountain = Boolean.parseBoolean(params.get("isMountain"));
		String bonbun = params.get("bonbun");
		String bubun = params.get("bubun");

		// 1. 법정동 10자리: 리가 있으면 리 코드, 없으면(동 지역) 읍면동 + "00"
		String pnu = hasText(riCode) ? riCode : emdCode + "00";

		// 2. 본번이 있으면: 부번이 없어도 0000으로 보고 정확히 일치
		if (hasText(bonbun)) {
			pnu += (isMountain ? "2" : "1"); // 1: 일반, 2: 산
			pnu += String.format("%04d", Integer.parseInt(bonbun));
			pnu += String.format("%04d", hasText(bubun) ? Integer.parseInt(bubun) : 0);
			return attrSearchMapper.selectParcelList(pnu);
		}

		// 3. 본번이 없으면: 산만 체크했으면 산번지 전체, 아니면 동 전체
		if (isMountain) {
			pnu += "2";
		}
		return attrSearchMapper.selectParcelList(pnu + "%");
	}

	/** 값이 있는지 (null, 빈 문자열이면 false) */
	private boolean hasText(String value) {
		return value != null && !value.isEmpty();
	}
}