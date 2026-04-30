async function getVideo() {
  const url = document.getElementById("url").value
  const resDiv = document.getElementById("result")

  if (!url) {
    resDiv.innerHTML = "❗ Masukkan link dulu"
    return
  }

  resDiv.innerHTML = "⏳ Loading..."

  try {
    let res = await fetch(`https://api.tiklydown.eu.org/api/download?url=${encodeURIComponent(url)}`)
    let data = await res.json()

    console.log(data)

    if (!data || !data.video) {
      resDiv.innerHTML = "❌ Gagal ambil video (API error)"
      return
    }

    resDiv.innerHTML = `
      <div class="card">
        <img src="${data.cover}" />
        <p>${data.title || "Video TikTok"}</p>

        <a class="btn" href="${data.video}" target="_blank">⬇️ No Watermark</a>
        <a class="btn" href="${data.video_with_watermark}" target="_blank">🎥 With Watermark</a>
        <a class="btn" href="${data.music}" target="_blank">🎵 MP3</a>
      </div>
    `
  } catch (err) {
    console.error(err)
    resDiv.innerHTML = "⚠️ Error server / API mati"
  }
}
