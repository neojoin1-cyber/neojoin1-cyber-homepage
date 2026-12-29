document.querySelectorAll('.category-film').forEach(section => {
  const video = section.querySelector('video')
  const button = section.querySelector('.category-film-play')
  if (!video || !button) return
  button.addEventListener('click', async () => {
    button.hidden = true
    try { await video.play() } catch { button.hidden = false }
  })
  video.addEventListener('play', () => { button.hidden = true })
})
