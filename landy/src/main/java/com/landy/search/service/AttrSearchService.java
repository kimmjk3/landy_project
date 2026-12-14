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

/**
 * [AttrSearchService] 속성검색 - 브이월드 API 호출
 */
@Service
public class AttrSearchService {

    @Value("${vworld.url}")
    private String vworldUrl;

    @Value("${vworld.key}")
    private String vworldKey;

    @Value("${vworld.domain}")
    private String vworldDomain;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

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
}