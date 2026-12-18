package com.landy.common.map;

import java.util.HashMap;

/**
 * DB 컬럼명을 camelCase 키로 바꿔 담는 Map
 * PNU → pnu, COL_ADM_SECT_CD → colAdmSectCd
 */
public class CamelMap extends HashMap<String, Object> {

    @Override
    public Object put(String key, Object value) {
        return super.put(toCamelCase(key), value);
    }

    private String toCamelCase(String key) {
        String lower = key.toLowerCase();
        StringBuilder result = new StringBuilder();
        boolean nextUpper = false;

        for (char c : lower.toCharArray()) {
            if (c == '_') {
                nextUpper = true;
                continue;
            }
            result.append(nextUpper ? Character.toUpperCase(c) : c);
            nextUpper = false;
        }
        return result.toString();
    }
}