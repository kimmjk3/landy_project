<%@ page pageEncoding="UTF-8" %>
<%-- 캐시 무효화용 버전값: 요청마다 바뀌어서 css/js를 항상 최신으로 받아옴 --%>
<% request.setAttribute("v", System.currentTimeMillis()); %>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>
    window.APP_CONTEXT_PATH = '${pageContext.request.contextPath}';
</script>
<link rel="stylesheet" href="${pageContext.request.contextPath}/css/common/common.css?v=${v}">
<script src="${pageContext.request.contextPath}/js/vendor/jquery.min.js"></script>
<script src="${pageContext.request.contextPath}/js/common/common.js?v=${v}"></script>
