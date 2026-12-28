const tidebudShots = [
  ['zoom', 'A morning on the island', 'A cat and a rabbit among diamond-shaped fields of ripe crops.'],
  ['combined', 'Combining mutations', 'The field journal previews gold, crystal and lightning effects on a single carrot.'],
  ['rain', 'A change in the weather', 'Rain streaks across the farm as the forecast counts down to the next change.'],
  ['automation', 'Choosing what runs while I’m away', 'Seven individual switches for jobs from watering to selling crops.']
]

function tidebudCard() {
  return `<a class="islandCard" href="#tidebud" aria-haspopup="dialog">
    <img src="tidebud/zoom.png" width="1280" height="720" alt="">
    <span><b>Tidebud Island</b><small>Cozy farming game · Godot 4</small></span>
    <i aria-hidden="true">↗</i>
  </a>`
}

function openTidebud() {
  const repo = 'https://github.com/lucywang02262006-prog/Tidebud-Island'
  const download = 'https://raw.githubusercontent.com/lucywang02262006-prog/Tidebud-Island/playtest-0.5.5/Tidebud-0.5.5-'
  show(`<div class="islandNote" aria-labelledby="islandTitle">
    <div class="islandGallery">
      <img width="1280" height="720" alt="">
      <div class="islandControls">
        <button type="button" aria-label="Previous screenshot">←</button>
        <span aria-live="polite"></span>
        <button type="button" aria-label="Next screenshot">→</button>
      </div>
    </div>
    <section>
      <div class="islandKicker">Game journal &nbsp; / &nbsp; Alpha 0.5.5</div>
      <h2 id="islandTitle">Tidebud Island</h2>
      <p>I built a small island farm inspired by Chinese ink paintings. Watch the weather, plant a few seeds and see what grows. If a carrot turns to gold, you can leave it in the field forever.</p>
      <p>Crops keep growing for up to 24 hours offline. I paired GDScript with a Godot shader to give each mutation the same look in the field, backpack and journal.</p>
      <div class="islandLinks">
        <a href="${download}Windows-x64.zip" download>Windows <span>↓</span></a>
        <a href="${download}macOS.zip" download>macOS <span>↓</span></a>
      </div>
      <small>Download the ZIP and extract it to play. The Mac build is unnotarized and hasn’t been tested on a Mac.</small>
      <a class="islandSource" href="${repo}" target="_blank" rel="noopener noreferrer">View source on GitHub ↗</a>
    </section>
  </div>`)

  const note = inside.querySelector('.islandNote')
  const [prev, next] = note.querySelectorAll('button')
  const image = note.querySelector('img')
  let index = 0
  function slide(delta) {
    index = (index + delta + tidebudShots.length) % tidebudShots.length
    const [file, title, alt] = tidebudShots[index]
    image.src = 'tidebud/' + file + '.png'
    image.alt = alt
    note.querySelector('.islandControls span').textContent = `${index+1} / ${tidebudShots.length} · ${title}`
  }
  prev.onclick = () => slide(-1)
  next.onclick = () => slide(1)
  function onKey(e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      slide(e.key === 'ArrowLeft' ? -1 : 1)
    }
  }
  slide(0)
  detail.scrollTop = 0
  detail.setAttribute('aria-labelledby', 'islandTitle')
  detail.addEventListener('keydown', onKey)
  detail.addEventListener('close', () => {
    detail.removeEventListener('keydown', onKey)
    detail.removeAttribute('aria-labelledby')
    if (location.hash !== '#tidebud' || detail.open) return
    history.replaceState(null, '', '#technology')
    document.title = 'Technology · Lucy Wang'
    stage.querySelector('.islandCard')?.focus()
  }, {once:true})
}
