document.addEventListener('DOMContentLoaded', () => {
  const projectLinks = document.querySelectorAll('.project-link');
  const projectDetail = document.getElementById('project-detail');
  const closeBtn = document.getElementById('closeDetail');
  const detailContents = document.querySelectorAll('.detail-content');

  projectLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const detailId = link.getAttribute('data-detail');

      // Sembunyikan semua detail terlebih dahulu
      detailContents.forEach(dc => dc.classList.remove('active'));

      // Tampilkan detail yang dipilih
      document.getElementById(detailId).classList.add('active');
      projectDetail.classList.remove('hidden');
      projectDetail.scrollIntoView({behavior: 'smooth'});
    });
  });

  closeBtn.addEventListener('click', () => {
    projectDetail.classList.add('hidden');
  });
});
