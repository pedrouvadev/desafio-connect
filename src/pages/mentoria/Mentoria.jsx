import s from "../Style.module.scss"
import InfoCard from "../../components/infoCard/InfoCard"
import mentoria from "../../assets/imagens/mentoria.png"
import compartilhe from "../../assets/imagens/compartilhe.png"
import acompanhamento from "../../assets/imagens/acompanhamento.png"

const Mentoria = () => {
  return (
    <main className={s.main}>
      <h1>Mentoria</h1>
      <section>
        <article>
          <InfoCard 
          img = {mentoria}
          alt = "Imagem de uma pessoa carregando uma caixa com alimentos"
          subtitulo = "Mentoria de Carreira e Emprego"
          paragrafo = "Orientação sobre currículo, entrevistas e primeiros passos no mercado de trabalho."
          textoBotao = "Quero Participar"
          />
        </article>
        <article>
          <InfoCard 
          img = {compartilhe}
          alt = "Imagem de uma pessoa carregando uma caixa com alimentos"
          subtitulo = "Compartilhe Experiência"
          paragrafo = "Oriente jovens e profissionais iniciantes em sua área."
          textoBotao = "Quero Participar"
          />
        </article>
        <article>
          <InfoCard 
          img = {acompanhamento}
          alt = "Imagem de uma pessoa carregando uma caixa com alimentos"
          subtitulo = "Acompanhamento"
          paragrafo = "Participe como guia em jornadas de aprendizado e desenvolvimento."
          textoBotao = "Quero Participar"
          />        
        </article>
      </section>
    </main>
  )
}

export default Mentoria
