package com.landy.main.web;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

/**
 * [MainController] 메인 페이지 라우팅
 */
@Controller
public class MainController {

    @RequestMapping({"/", "/main"})
    public String index() {
        return "main/index";
    }
}
