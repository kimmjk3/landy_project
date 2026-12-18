package com.landy.search.web;

import java.util.HashMap;
import java.util.Map;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import com.landy.search.service.AttrSearchService;

import lombok.RequiredArgsConstructor;

/**
 * [AttrSearchController] 속성검색 (패널 화면 + 데이터)
 */
@Controller
@RequiredArgsConstructor
public class AttrSearchController {

    private final AttrSearchService attrSearchService;

    /**
     * 속성검색 패널 화면
     */
    @GetMapping("/search/attrSearchPanel")
    public String attrSearchPanel() {
        return "search/AttrSearchPanel";
    }

    /**
     * 시도 목록
     */
    @GetMapping("/api/regions/sido")
    @ResponseBody
    public Map<String, Object> getSidoList() throws Exception {
        Map<String, Object> result = new HashMap<>();
        result.put("list", attrSearchService.getSidoList());
        return result;
    }
    
    /**
     * 시군구 목록
     */
    @GetMapping("/api/regions/sigungu")
    @ResponseBody
    public Map<String, Object> getSigunguList(@RequestParam String sidoCode) throws Exception {
        Map<String, Object> result = new HashMap<>();
        result.put("list", attrSearchService.getSigunguList(sidoCode));
        return result;
    }
    
    /**
     * 읍면동 목록
     */
    @GetMapping("/api/regions/emd")
    @ResponseBody
    public Map<String, Object> getEmdList(@RequestParam String sigunguCode) throws Exception {
        Map<String, Object> result = new HashMap<>();
        result.put("list", attrSearchService.getEmdList(sigunguCode));
        return result;
    }
    
    /**
     * 리 목록
     */
    @GetMapping("/api/regions/ri")
    @ResponseBody
    public Map<String, Object> getRiList(@RequestParam String emdCode) throws Exception {
        Map<String, Object> result = new HashMap<>();
        result.put("list", attrSearchService.getRiList(emdCode));
        return result;
    }
    
    /**
     * 필지 목록 (지번 검색)
     * 파라미터: emdCode(필수), riCode, isMountain, bonbun, bubun
     */
    @GetMapping("/api/parcels")
    @ResponseBody
    public Map<String, Object> getParcelList(@RequestParam Map<String, String> params) {
        Map<String, Object> result = new HashMap<>();
        result.put("list", attrSearchService.getParcelList(params));
        return result;
    }
}