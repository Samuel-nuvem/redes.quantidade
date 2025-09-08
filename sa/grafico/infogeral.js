const url = "https://raw.githubusercontent.com/guilhermeonrails/api/main/numero-usuarios.json"

async function vizinfogeral(params) {
    const res = await fetch(url)
    const dados = await res.json()
    console.log(dados);

 const Fac = (dados.Facebook * 1e6)
 const Youtube = parseInt(dados.Youtube * 1e6)
 const Wha = (dados.WhatsApp * 1e6)
 const Ins = (dados.Instagram * 1e6)
 const Tik = (dados.Tiktok * 1e6)
 const Wec = (dados.WeChat * 1e6)

 const paragrafo = document.createElement('p')
paragrafo.classList.add('graficos-container_texto')
paragrafo.innerHTML = `<h2> O Facbook tem <span>${Fac}<span/> Usuarios, O YouTub tem <span>${Youtube}<span/> Usuarios, O Whatszap tem <span>${Wha} <span/> Usuarios, O  Instagram tem <span>${Ins}<span/> Usuarios, O TikTok tem <span>${Tik}<span/> Usuarios, O WeChat tem <span>${Wec}<span/> Usuarios.<h2/> `
const pato = document.getElementById('graficos-container')


pato.appendChild(paragrafo)
}

vizinfogeral();