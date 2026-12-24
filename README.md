<h1 align="center">
  Landing Page de Matrículas da Faculdade Zacarias de Góes
</h1>

<br>

![Arte Site Matrículas](https://github.com/vitorhenr1que/fazag-cursos/assets/85037374/5b2510f0-0241-4372-89d6-b262ef993529)


<br>

## 📝 Descrição 

Landing Page + CMS + Ferramentas de Tráfego Pago (Pixel e Google Ads)
-  [matriculas.fazag.edu.br](https://matriculas.fazag.edu.br/)

## 🚀 Tecnologias

Esse projeto foi desenvolvido com as seguintes tecnologias:

- HTML
- CSS
- SASS
- JavaScript
- React / NextJS 13+
- Prismic CMS

## 🔗 Links

<p align="left">
 
 <a href="https://www.linkedin.com/in/vitor-henrique-130b46159/" alt="Linkedin">
  <img src="https://img.shields.io/badge/-Linkedin-0A66C2?style=for-the-badge&logo=Linkedin&logoColor=FFFFFF&link=https://www.linkedin.com/in/vitor-henrique-130b46159/"/> 
 </a>

  <a href="#" alt="Portfolio">
  <img src="https://img.shields.io/badge/my_portfolio-000?style=for-the-badge&logo=ko-fi&logoColor=white&link="/>
 </a>

 </p>
 
## 💻 Autor<br>
<table style="border-radius: 10px;">
  <tr>
    <td align="center">
      <a href="https://github.com/vitorhenr1que">
        <img src="https://avatars.githubusercontent.com/u/85037374?v=4" width="100px;" /><br>
        <sub>
          <b>Vitor Henrique</b>
        </sub>
      </a>
    </td>
  </tr>
</table>

-----

  <h3 align="center"> Desenvolvido por <a href="https://www.linkedin.com/in/vitor-henrique-130b46159/">Vitor Henrique</a> ☕</h3>

## Verificação da campanha 2027.1

Execute `node --test tests/conversao.test.mjs` com Node 24 e `npm run build`.

- **Matrizes** — O modelo de e-mail externo usa `https://fazag.edu.br/static/matrizes/{uid}.pdf`. Valide o conteúdo e o período de cada PDF antes de incluir o UID em `APPROVED_CURRICULA` no servidor. Separe os UIDs com vírgulas. Sem aprovação ou sem resposta PDF ao HEAD, a ficha oferece consulta pelo WhatsApp. Os 16 endereços retornaram 404 na revisão.
- **Teste vocacional** — As opções e os pesos são exploratórios e precisam de revisão pedagógica. Verifique as chaves do modelo de e-mail externo antes de ampliar `services/quizEmail.js`. O resultado em tela e a impressão independem desse modelo.
- **Ingresso** — Na troca de período, confira os códigos da Qualinfo e a oferta de Psicologia em `services/courses.js`. A Qualinfo também listou Terapia Ocupacional, sem ficha no catálogo Prismic. Valide a oferta antes de incluí-la.
- **Medição** — O evento `portal_outbound` indica somente a abertura do portal. A confirmação de inscrição e matrícula depende de retorno do sistema acadêmico. O identificador de jornada e a origem ficam na sessão da aba e na camada de dados. O controle de reenvio evita repetir o cadastro enquanto o formulário permanece montado.
