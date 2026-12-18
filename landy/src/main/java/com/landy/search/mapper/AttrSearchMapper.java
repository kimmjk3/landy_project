package com.landy.search.mapper;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

/**
 * [AttrSearchMapper] 속성검색 SQL
 * - 실제 SQL은 resources/mapper/search/AttrSearchMapper.xml 에 있음
 */
@Mapper
public interface AttrSearchMapper {

    /** 필지 목록 (PNU 앞자리로 검색) */
    List<Map<String, Object>> selectParcelList(String pnu);
}