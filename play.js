// 영상 링크는 새 탭 대신 페이지 안 플레이어로 엶. 채널 주소(@...)처럼 바꿀 수 없는 링크는 그대로 이동.
// 메인(index.html)과 지원처 페이지가 함께 씀. 모양은 style.css의 #play.
(() => {
  const play = document.createElement('dialog');
  play.id = 'play'; play.setAttribute('aria-labelledby', 'play-t');
  play.innerHTML = '<button class="close" type="button" aria-label="닫기"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>'
    + '<h3 id="play-t"></h3><iframe title="영상 플레이어" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'
    + '<p class="hint"><a target="_blank" rel="noopener">원본 사이트에서 보기</a></p>';
  document.body.append(play);
  const frame = play.querySelector('iframe');
  const embed = h => {
    const u = new URL(h), p = u.pathname.split('/'), yt = 'https://www.youtube-nocookie.com/embed/', end = 'autoplay=1&rel=0';
    const id = u.hostname === 'youtu.be' ? p[1] : u.hostname.endsWith('youtube.com') && (p[1] === 'watch' ? u.searchParams.get('v') : p[1] === 'shorts' && p[2]);
    if (id) return yt + id + '?' + end;
    if (u.hostname.endsWith('youtube.com') && p[1] === 'playlist') return yt + 'videoseries?list=' + u.searchParams.get('list') + '&' + end;
    if (u.hostname === 'drive.google.com' && p[1] === 'file') return 'https://drive.google.com/file/d/' + p[3] + '/preview';
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="http"]'), src = a && !play.contains(a) && embed(a.href); if (!src) return;
    e.preventDefault();
    // 제목 = 작업 이름(메인 카드·목록 팝업의 h3, 지원처 페이지는 가장 가까운 h2) · 링크 이름("영상 보기"처럼 '보기'로 끝나는 버튼 글자는 뺌)
    let el = a; while ((el = el.parentElement) && !el.querySelector('h2'));
    const head = (a.closest('.card, #pick')?.querySelector('h3') || el?.querySelector('h2'))?.textContent.trim() || '';
    const name = (a.firstChild?.textContent || '').trim(); // 목록 항목은 뒤의 <small>(출처) 빼고 첫 글자 덩어리만
    play.querySelector('h3').textContent = [head, /보기$/.test(name) || name === head ? '' : name].filter(Boolean).join(' · ');
    play.classList.toggle('tall', a.href.includes('/shorts/'));
    play.querySelector('.hint a').href = a.href;
    frame.src = src;
    document.querySelectorAll('dialog[open]').forEach(d => d.close()); // 목록 팝업 위에서 눌렀으면 목록은 닫음
    play.showModal();
  });
  play.querySelector('.close').onclick = () => play.close();
  play.onclick = e => { if (e.target === play) play.close(); };
  play.onclose = () => frame.src = 'about:blank'; // 닫으면 재생도 멈춤
})();
