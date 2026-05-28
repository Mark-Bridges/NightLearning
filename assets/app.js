async function loadLessons() {
  const response = await fetch('data/lessons.json');
  if (!response.ok) {
    throw new Error('Unable to load lesson data.');
  }
  return response.json();
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderIndex(lessons) {
  const languageGroups = document.getElementById('language-groups');
  const recentLessons = document.getElementById('recent-lessons');
  if (!languageGroups || !recentLessons) {
    return;
  }

  const grouped = lessons.reduce((acc, lesson) => {
    const key = `${lesson.language} • ${lesson.level}`;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(lesson);
    return acc;
  }, {});

  languageGroups.innerHTML = Object.entries(grouped)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, entries]) => {
      return `<section class="group"><h3>${escapeHtml(key)}</h3><p class="muted">${entries.length} lesson(s)</p></section>`;
    })
    .join('');

  const sorted = [...lessons].sort((a, b) => (a.published || '').localeCompare(b.published || '')).reverse();
  recentLessons.innerHTML = sorted
    .map((lesson) => {
      return `<li><a href="lesson.html?id=${encodeURIComponent(lesson.id)}">${escapeHtml(lesson.title)}</a><div class="muted">${escapeHtml(lesson.language)} · ${escapeHtml(lesson.level)} · ${escapeHtml(lesson.theme)}</div></li>`;
    })
    .join('');
}

function renderLesson(lessons) {
  const params = new URLSearchParams(window.location.search);
  const lessonId = params.get('id');
  const lesson = lessons.find((entry) => entry.id === lessonId);

  const lessonTitle = document.getElementById('lesson-title');
  const lessonMeta = document.getElementById('lesson-meta');
  const lessonContent = document.getElementById('lesson-content');
  if (!lessonTitle || !lessonMeta || !lessonContent) {
    return;
  }

  if (!lesson) {
    lessonTitle.textContent = 'Lesson not found';
    lessonMeta.textContent = 'Check the lesson link and try again.';
    lessonContent.innerHTML = '<p class="muted">No lesson data was found for this ID.</p>';
    return;
  }

  document.title = `${lesson.title} | Night Learning`;
  lessonTitle.textContent = lesson.title;
  lessonMeta.textContent = `${lesson.language} · ${lesson.level} · ${lesson.theme}`;

  const downloadLinks = (lesson.downloads || [])
    .map((download) => `<li><a href="${encodeURI(download.path)}">${escapeHtml(download.label)}</a></li>`)
    .join('');

  lessonContent.innerHTML = `
    <p><strong>Video title:</strong> ${escapeHtml(lesson.title)}</p>
    <p><strong>Language:</strong> ${escapeHtml(lesson.language)}</p>
    <p><strong>Framework/Level:</strong> ${escapeHtml(lesson.level)}</p>
    <p><strong>Lesson theme:</strong> ${escapeHtml(lesson.theme)}</p>
    <p><strong>YouTube video:</strong> <a href="${encodeURI(lesson.youtubeUrl)}" target="_blank" rel="noopener">Watch on YouTube</a></p>
    <h2>Clean Review Transcript</h2>
    <p class="transcript">${escapeHtml(lesson.cleanTranscript)}</p>
    ${downloadLinks ? `<h2>Downloads</h2><ul class="download-list">${downloadLinks}</ul>` : ''}
  `;
}

loadLessons()
  .then((lessons) => {
    renderIndex(lessons);
    renderLesson(lessons);
  })
  .catch((error) => {
    const targets = ['language-groups', 'recent-lessons', 'lesson-content'];
    targets.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        element.innerHTML = `<p class="muted">${escapeHtml(error.message)}</p>`;
      }
    });
  });
