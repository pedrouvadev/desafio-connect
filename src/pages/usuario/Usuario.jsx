import s from "./usuario.module.scss"
import { MdPlace } from "react-icons/md";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { MdDateRange } from "react-icons/md";


const Usuario = () => {
  return (
    <main className={s.main}>
        <section>
          <img src="https://avatars.githubusercontent.com/u/224335765?v=4" alt="Imagem do perfil do usuário" />
          <div className={s.div}>
              <h1>Pedro Uva</h1>
              <h2>Voluntário Atico</h2>
              <p>Apaixonado por fazer a diferença na comunidade. Acredito que pequenas ações podem transformar vidas e estou sempre em busca de novas oportunidades para ajudar.</p>
              <ul>
                <li><MdPlace /> São Paulo - SP</li>
                <li><MdOutlineAlternateEmail /> pedrouvadev@gmail.com</li>
                <li><MdDateRange /> Membro desde 2026</li>
              </ul>
              <ul>
                <li>Educação</li>
                <li>Meio Ambiente</li>
                <li>Assistência Social</li>
                <li>Assistência Social</li>
              </ul>
          </div>
        </section>

    </main>
  )
}

export default Usuario
