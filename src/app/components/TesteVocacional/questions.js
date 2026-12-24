// Each course appears once per question. These are interests, not aptitude scores.
const adm = 'administracao',
  contas = 'ciencias-contabeis',
  direito = 'direito'
const esporte = 'educacao-fisica-bacharelado',
  escola = 'educacao-fisica-licenciatura'
const enf = 'enfermagem',
  eng = 'engenharia-civil',
  beleza = 'estetica'
const far = 'farmacia',
  fisio = 'fisioterapia',
  fono = 'fonoaudiologia'
const nutri = 'nutricao',
  odonto = 'odontologia',
  ped = 'pedagogia'
const psi = 'psicologia',
  social = 'servico-social'

function ask(question, ...options) {
  return {
    question,
    options: options.map(([answer, ...areas]) => ({ answer, areas })),
  }
}

export const questions = [
  ask(
    'Que projeto você gostaria de conhecer primeiro?',
    ['Planejamento de um novo bairro', adm, contas, eng, direito],
    ['Oficinas de aprendizagem e inclusão', escola, ped, fono, social],
    ['Prevenção de doenças em uma comunidade', enf, far, nutri, odonto],
    ['Movimento, autoestima e bem-estar', esporte, beleza, fisio, psi],
  ),
  ask(
    'O que você gostaria de fazer em uma equipe?',
    ['Organizar recursos e conferir resultados', adm, contas, eng, far],
    ['Escutar pessoas e mediar conflitos', direito, psi, social, ped],
    [
      'Orientar exercícios e mudanças de hábitos',
      esporte,
      escola,
      fisio,
      nutri,
    ],
    ['Acompanhar atendimentos individuais', enf, beleza, fono, odonto],
  ),
  ask(
    'Qual assunto desperta mais curiosidade em você?',
    ['Como as pessoas aprendem e se comunicam', ped, psi, escola, fono],
    ['Como funcionam os serviços públicos', direito, social, contas, adm],
    ['Como materiais e produtos são testados', eng, beleza, far, odonto],
    ['Como o corpo se recupera de um esforço', esporte, fisio, nutri, enf],
  ),
  ask(
    'Qual oficina você escolheria?',
    ['Cuidado com a pele e higiene pessoal', beleza, enf, odonto, far],
    ['Jogos e esportes em grupo', esporte, escola, ped, fisio],
    ['Comunicação em situações de conflito', direito, psi, social, fono],
    ['Custos e logística de uma cozinha comunitária', eng, contas, adm, nutri],
  ),
  ask(
    'Qual tipo de problema você gostaria de investigar?',
    ['Dificuldades na leitura e na fala', ped, fono, psi, escola],
    ['Barreiras de acesso a moradia e serviços', eng, direito, social, adm],
    ['Qualidade e custo de produtos de consumo', contas, far, beleza, nutri],
    ['Dor e limitações de movimento', odonto, enf, fisio, esporte],
  ),
  ask(
    'Em uma feira, que atividade você escolheria?',
    [
      'Orientar visitantes sobre direitos e benefícios',
      direito,
      social,
      contas,
      ped,
    ],
    ['Demonstrar técnicas de cuidado pessoal', beleza, odonto, fisio, fono],
    [
      'Organizar um circuito de atividades ao ar livre',
      eng,
      adm,
      escola,
      esporte,
    ],
    ['Conversar sobre hábitos de saúde', nutri, far, enf, psi],
  ),
  ask(
    'Que ambiente você gostaria de explorar?',
    ['Um centro de reabilitação', fisio, fono, psi, enf],
    ['Uma escola com projetos comunitários', escola, ped, social, nutri],
    ['Um escritório de projetos e contratos', adm, contas, direito, eng],
    [
      'Um espaço de saúde e condicionamento físico',
      esporte,
      beleza,
      far,
      odonto,
    ],
  ),
  ask(
    'Qual habilidade você quer desenvolver?',
    ['Usar instrumentos de precisão', eng, odonto, far, beleza],
    ['Interpretar dados para tomar decisões', adm, contas, nutri, esporte],
    ['Explicar uma atividade de diferentes maneiras', escola, ped, fono, fisio],
    ['Acolher pessoas em situações difíceis', psi, enf, social, direito],
  ),
  ask(
    'Que tema você escolheria para uma pesquisa?',
    ['Segurança e condições de trabalho', direito, eng, fisio, enf],
    ['Desenvolvimento infantil', escola, ped, fono, psi],
    ['Consumo, renda e acesso à alimentação', contas, adm, social, nutri],
    ['Saúde, imagem corporal e desempenho', esporte, beleza, odonto, far],
  ),
  ask(
    'Que resultado traria mais satisfação para você?',
    ['Ver um projeto funcionar dentro do orçamento', adm, contas, eng, esporte],
    ['Ajudar uma família a encontrar apoio', direito, social, psi, enf],
    [
      'Acompanhar o progresso de quem aprende uma habilidade',
      escola,
      ped,
      fono,
      fisio,
    ],
    [
      'Orientar escolhas de produtos e cuidados diários',
      beleza,
      odonto,
      far,
      nutri,
    ],
  ),
]

export function suggest(answers, courses) {
  const scores = new Map()
  for (const areas of answers) {
    for (const uid of areas) scores.set(uid, (scores.get(uid) || 0) + 1)
  }
  return courses
    .filter(({ uid }) => scores.has(uid))
    .sort(
      (a, b) =>
        scores.get(b.uid) - scores.get(a.uid) ||
        a.title.localeCompare(b.title, 'pt-BR'),
    )
    .slice(0, 3)
}
