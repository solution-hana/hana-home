// 블로그·SNS 글의 '상담문의 1577-1497' 줄에서 넘어오는 전화 연결 화면.
// - 들어오면 '전화 누름' 1건을 집계 주소로 보낸다(건수·유입 분류만. 이름·연락처·검색어는 보내지 않는다).
// - 휴대폰이면 전화 화면을 바로 띄운다. 안 뜨는 앱(일부 앱 안 브라우저)은 화면의 버튼으로 건다.
(function () {
  var TEL = 'tel:1577-1497';
  var COUNTER = 'https://hana-lead.pages.dev/api/hit';
  // 주소 꼬리표 from= 값 → 집계 분류(정해진 목록만 통과)
  var FROM = { blog: 'naver_blog', youtube: 'youtube', instagram: 'instagram', threads: 'threads', tiktok: 'tiktok', kakao: 'kakao' };

  function source() {
    var from = '';
    try { from = new URLSearchParams(window.location.search).get('from') || ''; } catch (e) { from = ''; }
    if (Object.prototype.hasOwnProperty.call(FROM, from)) return FROM[from];
    var ref = (document.referrer || '').toLowerCase();
    if (ref.indexOf('blog.naver') !== -1) return 'naver_blog';
    if (ref.indexOf('naver') !== -1) return 'naver_etc';
    return 'other';
  }

  // 시험으로 눌러 볼 때는 주소에 t=test 를 붙인다. 실제 누름과 섞이지 않게 표시를 따로 보낸다.
  function camp() {
    var t = '';
    try { t = new URLSearchParams(window.location.search).get('t') || ''; } catch (e) { t = ''; }
    return t === 'test' ? 'call_link_test' : 'call_link';
  }

  var counted = false;
  function count() {
    if (counted) return;
    counted = true;
    var host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') return;
    try {
      fetch(COUNTER, {
        method: 'POST',
        body: JSON.stringify({ t: 'call', src: source(), route: '', path: '/call', page: '/call', camp: camp() }),
        headers: { 'Content-Type': 'text/plain' },
        keepalive: true,
        credentials: 'omit',
      }).catch(function () {});
    } catch (e) { /* 집계 실패는 무시 */ }
  }

  var button = document.getElementById('call');
  if (button) button.addEventListener('click', count);

  // 휴대폰에서만 자동으로 전화 화면을 띄운다(PC에서는 번호와 버튼만 보여 준다)
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) {
    count();
    window.setTimeout(function () { window.location.href = TEL; }, 200);
  }
})();
