import Link from "next/link";
import styles from './style.module.scss'

export default function Matriculas() {
    return (
        <div className={styles.container}>
            <h1>Inscrições UNIFAZAG 2027.1</h1>

            <div className={styles.containerLinks}>
                <h3>Selecione sua Forma de Ingresso:</h3>
                <div className={styles.linkContainer}>
                <Link className={styles.link} target="_blank" href={'https://portais.qualinfonet.com.br/fazag/portalcandidato.vestibular.php?acao=directclean&vest_codigo=20271A'}>Vestibular Online</Link>
                <Link className={styles.link} target="_blank" href={'https://portais.qualinfonet.com.br/fazag/portalcandidato.vestibular.php?acao=directclean&vest_codigo=20271E'}>Nota do ENEM</Link>
                <Link className={styles.link} target="_blank" href={'https://portais.qualinfonet.com.br/fazag/portalcandidato.vestibular.php?acao=directclean&vest_codigo=20271T'}>Transferência Externa</Link>
                <Link className={styles.link} target="_blank" href={'https://portais.qualinfonet.com.br/fazag/portalcandidato.vestibular.php?acao=directclean&vest_codigo=20271S'}>Segunda Graduação</Link>
                </div>
                <div className={styles.linkContinueContainer}>
                <span>Já escolheu sua Forma de Ingresso?</span>
                <Link className={styles.linkAcess}target="_blank" href={'https://portais.qualinfonet.com.br/fazag/portalcandidato.vestibular.php'}>Continuar de Onde Parei</Link>
                </div>
                
            </div>
        </div>
    )
}