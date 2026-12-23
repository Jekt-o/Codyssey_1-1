const formatStars = new Intl.NumberFormat('ko-KR');
const htmlEntities = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => htmlEntities[character]);

export const renderProjectCard = ({ name, description, language, stargazers_count: stars }, githubUsername) => {
  const url = `https://github.com/${githubUsername}/${encodeURIComponent(name)}`;

  return `
    <article class="project-card">
      <h3>${escapeHtml(name)}</h3>
      <p>${escapeHtml(description || '저장소 설명이 없습니다.')}</p>
      <div class="project-meta">
        <span class="project-language">${escapeHtml(language || '언어 미표시')}</span>
        <span class="project-stars">별 ${formatStars.format(stars ?? 0)}</span>
      </div>
      <a class="project-link" href="${url}" aria-label="GitHub에서 ${escapeHtml(name)} 보기">
        저장소 보기 <span aria-hidden="true">↗</span>
      </a>
    </article>`;
};
