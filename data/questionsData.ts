import { Curriculum } from '../types';

export const questionsData: Curriculum = {
  metadata: {
    studentName: "Ana Júlia",
    mentorName: "Melo",
    welcomeMessage: "Foque nos seus estudos, Ana Júlia. O jaleco está cada dia mais perto!"
  },
  subjects: [
    {
      id: "leis-ponderais",
      title: "Leis Ponderais & Atomística",
      icon: "atom",
      phases: [
        {
          id: "p1-1",
          title: "Fase 1: Diagnóstico Inicial",
          description: "Conceitos fundamentais de Lavoisier, Proust e Modelos Atômicos.",
          locked: false,
          questions: [
            {
              id: "q1-1",
              text: "A Lei de Lavoisier, fundamental para a estequiometria moderna, postula a conservação das massas em sistemas fechados. Considere a decomposição térmica do Carbonato de Cálcio (CaCO₃) em um recipiente hermético. Se iniciarmos com 100g de CaCO₃ e obtivermos 56g de CaO, qual a massa de CO₂ formada?",
              data: "Reação: CaCO₃ → CaO + CO₂",
              context: "💡 Entenda o Contexto: Na natureza, nada se cria, nada se perde, tudo se transforma. Se você tem 100g de ingredientes, o bolo final (mais a fumaça que saiu) tem que pesar 100g.",
              hint: "Massa dos Reagentes = Massa dos Produtos. 100 = 56 + X.",
              options: [
                { id: "a", text: "44g" },
                { id: "b", text: "56g" },
                { id: "c", "text": "44g", "correct": true },
                { id: "d", text: "100g" }
              ],
              explanation: "Pela Lei de Lavoisier: 100g (CaCO₃) = 56g (CaO) + X (CO₂). Logo, X = 100 - 56 = <mark>44g</mark>."
            },
            {
              id: "q1-2",
              text: "O modelo atômico de Rutherford-Bohr explica a emissão de luz colorida em fogos de artifício. O que ocorre com os elétrons durante esse processo?",
              context: "💡 Entenda o Contexto: Elétrons são como crianças em degraus de uma escada. Se você dá energia (doce), elas pulam para um degrau mais alto. Quando a energia acaba, elas voltam para o degrau original e devolvem a energia.",
              hint: "O elétron absorve energia para subir e libera luz para descer.",
              options: [
                { id: "a", text: "O núcleo vibra e emite luz." },
                { id: "b", text: "Elétrons absorvem luz ao pular para camadas internas." },
                { id: "c", text: "Elétrons saltam para camadas externas e, ao retornar, emitem fótons.", correct: true },
                { id: "d", text: "Elétrons colidem e geram faíscas." }
              ],
              explanation: "Ao receber energia (calor), o elétron salta para uma camada mais externa (estado excitado). Ao retornar ao estado fundamental, libera a energia absorvida na forma de <mark>luz (fóton)</mark>."
            },
            {
              id: "q1-3",
              text: "Um átomo neutro de Ferro (Fe) possui número atômico 26 e número de massa 56. Quantos prótons, nêutrons e elétrons ele possui?",
              data: "Z = 26, A = 56",
              context: "💡 Entenda o Contexto: Z (número atômico) é o RG do elemento (prótons). A (massa) é o peso total (prótons + nêutrons). Em átomo neutro, prótons = elétrons.",
              hint: "P = Z. E = P (se neutro). N = A - Z.",
              options: [
                { id: "a", text: "26 P, 26 E, 30 N", correct: true },
                { id: "b", text: "26 P, 30 E, 26 N" },
                { id: "c", text: "30 P, 30 E, 26 N" },
                { id: "d", text: "56 P, 56 E, 26 N" }
              ],
              explanation: "Z = 26, logo <mark>P = 26</mark>. Como é neutro, <mark>E = 26</mark>. Massa A = 56, logo N = A - Z = 56 - 26 = <mark>30 Nêutrons</mark>."
            },
            {
              id: "q1-4",
              text: "Qual a principal limitação do modelo atômico de Dalton (Bola de Bilhar) frente às descobertas posteriores?",
              context: "💡 Entenda o Contexto: Dalton achava que o átomo era a menor coisa do mundo, indivisível. Depois descobriram que tinha coisa dentro dele.",
              hint: "Se o átomo tem elétrons e prótons, ele pode ser dividido?",
              options: [
                { id: "a", text: "Não explicava a conservação da massa." },
                { id: "b", text: "Considerava o átomo indivisível, ignorando partículas subatômicas.", correct: true },
                { id: "c", text: "Não explicava a formação de moléculas." },
                { id: "d", text: "Afirmava que átomos de elementos diferentes eram iguais." }
              ],
              explanation: "Dalton postulou que o átomo era <mark>indivisível</mark>. A descoberta do elétron (Thomson) provou que o átomo é divisível e composto por partículas menores."
            },
            {
              id: "q1-5",
              text: "O experimento de Rutherford (lâmina de ouro) mostrou que a maior parte das partículas alfa passava direto. O que isso provou?",
              context: "💡 Entenda o Contexto: Se você chuta bolas em um gol e 99% passam direto, o gol está vazio. Se 1% bate e volta, tem algo muito duro e pequeno lá.",
              hint: "O átomo não é maciço.",
              options: [
                { id: "a", text: "O átomo é maciço." },
                { id: "b", text: "O átomo é um pudim de passas." },
                { id: "c", text: "O átomo tem grandes espaços vazios e um núcleo denso.", correct: true },
                { id: "d", text: "Os elétrons estão no núcleo." }
              ],
              explanation: "A maioria das partículas atravessou sem desvio, provando que o átomo é <mark>majoritariamente vazio</mark> (eletrosfera), com um núcleo denso e positivo."
            },
            {
              id: "q1-6",
              text: "Isótopos são átomos do mesmo elemento que possuem:",
              context: "💡 Entenda o Contexto: São 'irmãos gêmeos' que pesam diferente. Mesmo DNA (prótons), mas um comeu mais (nêutrons).",
              hint: "Iso = mesmo. Topos = lugar (na tabela). Mesmo número atômico.",
              options: [
                { id: "a", text: "Mesmo número de massa e diferente número atômico." },
                { id: "b", text: "Mesmo número de nêutrons." },
                { id: "c", text: "Mesmo número atômico e diferente número de massa.", correct: true },
                { id: "d", text: "Diferente número de prótons." }
              ],
              explanation: "Isótopos têm o mesmo número de prótons (Z), o que define o elemento, mas diferente número de nêutrons, logo diferente massa (A)."
            },
            {
              id: "q1-7",
              text: "Qual a distribuição eletrônica correta para o Sódio (Na, Z=11) no estado fundamental?",
              context: "💡 Entenda o Contexto: Diagrama de Linus Pauling. 1s, 2s, 2p, 3s...",
              hint: "Siga a ordem de energia. O sódio tem 11 elétrons.",
              options: [
                { id: "a", text: "1s² 2s² 2p⁶ 3s²" },
                { id: "b", text: "1s² 2s² 2p⁶ 3s¹", correct: true },
                { id: "c", text: "1s² 2s² 2p⁵ 3s²" },
                { id: "d", text: "1s² 2s² 2p⁶ 3p¹" }
              ],
              explanation: "Somando os elétrons: 2 + 2 + 6 + 1 = 11. A ordem energética correta termina em <mark>3s¹</mark>."
            },
            {
              id: "q1-8",
              text: "Na Tabela Periódica, os elementos da Família 17 (Halogênios) têm qual característica em comum na camada de valência?",
              context: "💡 Entenda o Contexto: Eles estão quase cheios. Só falta 1 para completar 8.",
              hint: "Família 17 (antiga 7A).",
              options: [
                { id: "a", text: "1 elétron na última camada." },
                { id: "b", text: "7 elétrons na última camada.", correct: true },
                { id: "c", text: "8 elétrons na última camada." },
                { id: "d", text: "São metais alcalinos." }
              ],
              explanation: "Os Halogênios (F, Cl, Br, I) possuem <mark>7 elétrons</mark> na camada de valência e tendem a ganhar 1 elétron."
            },
            {
              id: "q1-9",
              text: "O raio atômico cresce em qual sentido na Tabela Periódica?",
              context: "💡 Entenda o Contexto: Quanto mais camadas (para baixo), maior o átomo. Quanto mais prótons puxando (para a direita), mais 'apertado' ele fica.",
              hint: "Para baixo (mais camadas) e para a esquerda (menos atração nuclear).",
              options: [
                { id: "a", text: "Para cima e para a direita." },
                { id: "b", text: "Para baixo e para a direita." },
                { id: "c", text: "Para baixo e para a esquerda.", correct: true },
                { id: "d", text: "Para cima e para a esquerda." }
              ],
              explanation: "O raio aumenta para baixo (aumento de camadas) e para a esquerda (diminuição da carga nuclear efetiva, que atrai menos os elétrons)."
            },
            {
              id: "q1-10",
              text: "Uma ligação iônica ocorre tipicamente entre:",
              context: "💡 Entenda o Contexto: Um quer dar (Metal) e o outro quer receber (Ametal). Opostos se atraem.",
              hint: "Metal + Ametal.",
              options: [
                { id: "a", text: "Dois metais." },
                { id: "b", text: "Dois ametais." },
                { id: "c", text: "Um metal e um ametal.", correct: true },
                { id: "d", text: "Um gás nobre e um metal." }
              ],
              explanation: "A ligação iônica envolve a transferência de elétrons de um <mark>Metal</mark> (que perde) para um <mark>Ametal</mark> (que ganha)."
            },
            {
              id: "q1-11",
              text: "Segundo o modelo atômico de Bohr, o que acontece quando um elétron salta de uma camada mais interna para uma mais externa?",
              context: "💡 Entenda o Contexto: Para subir a escada (se afastar do núcleo), você precisa de energia. Para descer, você devolve energia (luz).",
              hint: "Ele precisa ganhar energia.",
              options: [
                { id: "a", text: "Ele libera energia na forma de luz." },
                { id: "b", text: "Ele absorve energia (quantum).", correct: true },
                { id: "c", text: "Ele colide com o núcleo." },
                { id: "d", text: "Ele se transforma em um próton." }
              ],
              explanation: "Para saltar para um nível de energia maior (mais externo), o elétron deve <mark>absorver</mark> uma quantidade específica de energia (quantum)."
            },
            {
              id: "q1-12",
              text: "Qual a diferença entre Número de Massa (A) e Massa Atômica?",
              context: "💡 Entenda o Contexto: Número de Massa é contagem simples (prótons + nêutrons). Massa Atômica é a média ponderada de todos os isótopos da natureza.",
              hint: "Um é inteiro, o outro é média.",
              options: [
                { id: "a", text: "São sinônimos." },
                { id: "b", text: "Número de Massa é a soma de prótons e elétrons." },
                { id: "c", text: "Número de Massa é a soma de prótons e nêutrons; Massa Atômica é a média ponderada dos isótopos.", correct: true },
                { id: "d", text: "Massa Atômica é sempre o dobro do Número Atômico." }
              ],
              explanation: "O Número de Massa (A) é a soma de prótons e nêutrons de um átomo específico. A Massa Atômica é a <mark>média ponderada</mark> das massas dos isótopos naturais do elemento."
            }
          ]
        },
        {
          id: "p1-2",
          title: "Fase 2: Aprofundamento",
          description: "Exercícios de fixação e aplicação.",
          locked: false,
          icon: "beaker", // 👈 2. ADICIONE ISSO AQUI EM CADA FASE!
          questions: []
        },
        { id: "p1-3", title: "Fase 3: Desafio Intermediário", description: "Aumentando a complexidade.", locked: false, questions: [
  {
    "id": "q1-3-1",
    "text": "<strong>Prática de Laboratório: A Queima da Palha de Aço.</strong><br/><br/>Em uma feira de ciências, um aluno pesa uma palha de aço (bombril) em uma balança de precisão e anota a massa: 10 gramas. Em seguida, ele coloca fogo na palha de aço em cima da balança, num ambiente aberto. Após a queima total, ele percebe que a balança agora marca 11 gramas. Um colega diz que a Lei de Lavoisier ('na natureza nada se cria, nada se perde') está errada, pois 1 grama de matéria foi 'criado' do nada. O que realmente aconteceu para a massa aumentar?",
    "context": "💡 <strong>Contexto Prático:</strong> Lavoisier diz que a massa não muda, mas isso só é perfeitamente visível se o pote estiver FECHADO. Se o pote está aberto, coisas do ar podem entrar na reação ou sair dela.",
    "hint": "⚠️ <strong>Pense nos Reagentes:</strong><br/><br/>Para o ferro da palha de aço queimar (entrar em combustão), ele precisa reagir com um gás que está no ar. Esse gás gruda no ferro formando a ferrugem (óxido). O gás tem massa?",
    "options": [
      {
        "id": "a",
        "text": "A Lei de Lavoisier foi quebrada, pois reações de combustão geram massa a partir do calor."
      },
      {
        "id": "b",
        "text": "A balança quebrou devido ao calor da combustão, alterando a medição final."
      },
      {
        "id": "c",
        "text": "Ocorreu a absorção de umidade do ar, que molhou a palha de aço durante a queima."
      },
      {
        "id": "d",
        "text": "O Oxigênio do ar reagiu com o ferro e se juntou a ele. O 1 grama a mais é exatamente a massa do oxigênio que foi consumido do ar.",
        "correct": true
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. O Princípio de Lavoisier:</strong> A lei da conservação das massas é absoluta! A massa dos reagentes é SEMPRE igual à dos produtos. <br/><br/><strong>2. O Pulo do Gato (Sistema Aberto):</strong> O aluno esqueceu que a reação não é apenas 'Ferro virando cinza'. A reação é: <mark>Ferro + Oxigênio do ar → Óxido de Ferro</mark>. <br/><br/><strong>3. A Matemática:</strong> Se no final temos 11g de ferrugem e no início tínhamos 10g de ferro, esse <mark>1 grama extra</mark> não surgiu do nada, ele é o gás oxigênio que estava invisível no ar, reagiu e ficou 'preso' na forma sólida."
  },
  {
    "id": "q1-3-2",
    "text": "<strong>A Receita do Bolo Químico: Lei de Proust.</strong><br/><br/>A Lei de Proust (Proporções Definidas) funciona como uma receita culinária rigorosa. Para formar exatos 18 gramas de água (H₂O), a natureza exige que 2 gramas de Hidrogênio reajam com 16 gramas de Oxigênio. Um aluno de química resolve fazer um experimento e coloca em um recipiente fechado 4 gramas de Hidrogênio e os mesmos 16 gramas de Oxigênio, e acende uma faísca. O que acontecerá no final dessa reação?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagine que para fazer 1 sanduíche você precisa de 2 pães e 1 queijo. Se você tiver 4 pães e apenas 1 queijo, você não faz 2 sanduíches. Você faz 1 sanduíche e sobram 2 pães. Na química, chamamos isso de 'Reagente em Excesso'.",
    "hint": "⚠️ <strong>Siga a proporção exata:</strong><br/><br/>A regra diz: 16g de Oxigênio SÓ aceitam casar com 2g de Hidrogênio. Se você colocou 4g de Hidrogênio, tem gente sobrando nessa festa!",
    "options": [
      {
        "id": "a",
        "text": "Formarão 20 gramas de água, pois toda a massa deve se conservar e se juntar."
      },
      {
        "id": "b",
        "text": "Formarão 18 gramas de água e sobrarão 2 gramas de Hidrogênio intactos no recipiente.",
        "correct": true
      },
      {
        "id": "c",
        "text": "A reação não acontecerá, pois a proporção errada bloqueia a química."
      },
      {
        "id": "d",
        "text": "Formarão 36 gramas de água, pois a quantidade de Hidrogênio dobrou."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Receita (Proust):</strong> A proporção é fixa: 2g de H para 16g de O. O Oxigênio é o <mark>Reagente Limitante</mark>. Ele dita o ritmo. Como só temos 16g de Oxigênio, a reação só pode consumir os 2g de Hidrogênio correspondentes.<br/><br/><strong>2. A Sobra (Excesso):</strong> O aluno colocou 4g de Hidrogênio. Como a reação só gastou 2g, os outros <mark>2 gramas de Hidrogênio sobram intactos</mark> flutuando no pote, sem reagir. Eles são o <em>Reagente em Excesso</em>.<br/><br/><strong>3. O Produto Final:</strong> No pote teremos os 18g de água formados + 2g de gás Hidrogênio que sobraram (totalizando os 20g iniciais, respeitando Lavoisier!)."
  },
  {
    "id": "q1-3-3",
    "text": "<strong>Identidade Atômica: O RG do Elemento.</strong><br/><br/>O alumínio (Al) é um metal muito usado no nosso dia a dia, desde latinhas de refrigerante até aviões. Na tabela periódica, a representação do isótopo mais comum do alumínio nos diz que seu Número Atômico (Z) é 13 e seu Número de Massa (A) é 27. Com base nessas informações, determine a quantidade exata de Prótons, Elétrons e Nêutrons em um átomo de alumínio no seu estado neutro.",
    "context": "💡 <strong>Contexto Prático:</strong> O átomo é formado por um núcleo pesado (Prótons + Nêutrons) e uma eletrosfera leve (Elétrons). O Número Atômico (Z) é como se fosse o CPF do átomo: ele diz quem o átomo é.",
    "hint": "⚠️ <strong>Use as fórmulas básicas de atomística:</strong><br/><br/>1. Z = Prótons (p).<br/>2. Se o átomo é neutro (não tem carga + ou -), o número de elétrons é igual ao de prótons.<br/>3. A Massa (A) é a soma do que está no núcleo: Prótons + Nêutrons. Para achar os nêutrons, é só diminuir: A - Z.",
    "options": [
      {
        "id": "a",
        "text": "13 prótons, 14 elétrons e 13 nêutrons."
      },
      {
        "id": "b",
        "text": "13 prótons, 13 elétrons e 27 nêutrons."
      },
      {
        "id": "c",
        "text": "27 prótons, 27 elétrons e 14 nêutrons."
      },
      {
        "id": "d",
        "text": "13 prótons, 13 elétrons e 14 nêutrons.",
        "correct": true
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Achando os Prótons:</strong> O número atômico é Z = 13. Portanto, temos <mark>13 prótons</mark>.<br/><br/><strong>2. Achando os Elétrons:</strong> Como o átomo é neutro, a quantidade de cargas positivas anula as negativas. Logo, temos <mark>13 elétrons</mark>.<br/><br/><strong>3. Achando os Nêutrons:</strong> A massa (A=27) é a soma de Prótons + Nêutrons. <br/>A = p + n<br/>27 = 13 + n<br/>n = 27 - 13 = <mark>14 nêutrons</mark>. <br/><br/>Sempre lembre dessa subtração simples: Massa - Prótons = Nêutrons."
  },
  {
    "id": "q1-3-4",
    "text": "<strong>Formação de Íons: O Segredo do Sal de Cozinha.</strong><br/><br/>O sal que colocamos na comida é o Cloreto de Sódio (NaCl). Nesse composto, o Sódio não está na sua forma de metal neutro (que explodiria na água), mas sim na forma de um íon Cátion: o $Na^+$. Sabendo que o átomo neutro de Sódio tem Número Atômico Z=11 e Massa A=23, o que aconteceu com as partículas subatômicas do Sódio para ele se transformar no íon $Na^+$?",
    "context": "💡 <strong>Contexto Prático:</strong> Metais querem se estabilizar. Para isso, eles jogam elétrons fora! O sinal de MAIS (+) no íon confunde muita gente. Lembre-se que elétron é uma partícula NEGATIVA.",
    "hint": "⚠️ <strong>Cuidado com o sinal:</strong><br/><br/>Se o Sódio ficou com carga +1, isso significa que ele GANHOU alguma coisa ou PERDEU negatividade?<br/>Atenção: Os prótons (que são positivos e ficam no núcleo) NUNCA podem ser alterados, senão você muda o elemento químico!",
    "options": [
      {
        "id": "a",
        "text": "O átomo ganhou 1 próton no núcleo, ficando com 12 prótons."
      },
      {
        "id": "b",
        "text": "O átomo perdeu 1 elétron da sua eletrosfera, passando de 11 para 10 elétrons.",
        "correct": true
      },
      {
        "id": "c",
        "text": "O átomo ganhou 1 elétron na eletrosfera, passando de 11 para 12 elétrons."
      },
      {
        "id": "d",
        "text": "O átomo perdeu 1 nêutron, diminuindo sua massa para 22."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A regra de ouro do núcleo:</strong> Você <mark>NUNCA</mark> perde ou ganha prótons em reações químicas normais. Se o Sódio (Z=11) perdesse 1 próton, ele viraria Neônio (Z=10). Isso não existe na cozinha!<br/><br/><strong>2. O Paradoxo do Cátion:</strong> O íon é positivo ($Na^+$). Como o elétron tem carga negativa, para o átomo ficar positivo, ele precisa se livrar da negatividade! <br/><br/><strong>3. A Conta:</strong> O átomo neutro tinha 11 prótons (+) e 11 elétrons (-). Ao virar $Na^+$, ele <mark>perdeu 1 elétron</mark>. Agora ele tem 11 prótons (+) e apenas 10 elétrons (-). A sobra de uma carga positiva gera o sinal de +."
  },
  {
    "id": "q1-3-5",
    "text": "<strong>Arqueologia e Isótopos: O Teste do Carbono-14.</strong><br/><br/>Para descobrir a idade de fósseis e múmias, os cientistas usam a técnica do Carbono-14. Na natureza, quase todo o carbono é do tipo Carbono-12 ($^{12}_{6}\\text{C}$), mas existe uma pequena fração de Carbono-14 ($^{14}_{6}\\text{C}$) que é radioativo e decai com o tempo. Ao compararmos esses dois tipos de átomos de Carbono, qual é a única diferença física na estrutura subatômica deles?",
    "context": "💡 <strong>Contexto Prático:</strong> A palavra 'Isótopos' tem a letra 'P' no meio, o que nos lembra que eles têm o mesmo número de Prótons. Se eles são Carbono, obrigatoriamente têm Z=6.",
    "hint": "⚠️ <strong>Faça a subtração para achar os nêutrons:</strong><br/><br/>Carbono-12: Massa 12, Prótons 6. Nêutrons = 12 - 6.<br/>Carbono-14: Massa 14, Prótons 6. Nêutrons = 14 - 6.<br/>Quem é diferente aí?",
    "options": [
      {
        "id": "a",
        "text": "O Carbono-14 possui 2 prótons a mais que o Carbono-12."
      },
      {
        "id": "b",
        "text": "O Carbono-14 possui 2 elétrons a mais na camada de valência."
      },
      {
        "id": "c",
        "text": "O Carbono-14 possui 2 nêutrons a mais no seu núcleo em relação ao Carbono-12.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Não há diferença estrutural, o Carbono-14 apenas absorveu mais calor."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. O que são Isótopos?</strong> São átomos do <mark>mesmo elemento químico</mark> (mesmo Z = 6 prótons), mas que possuem massas diferentes.<br/><br/><strong>2. De onde vem a diferença de massa?</strong> Se o número de prótons não pode mudar, a única coisa que pode deixar o átomo 'mais gordinho' são os nêutrons.<br/>• Carbono-12: 12 - 6 = 6 nêutrons.<br/>• Carbono-14: 14 - 6 = 8 nêutrons.<br/><br/><strong>Conclusão:</strong> O Carbono-14 tem exatamente <mark>2 nêutrons a mais</mark> no núcleo. É esse peso extra que o deixa instável (radioativo) e perfeito para datar fósseis!"
  },
  {
    "id": "q1-3-6",
    "text": "<strong>Irmãos de Massa: O Conceito de Isóbaros.</strong><br/><br/>Analisando duas amostras no laboratório, um estudante encontra o átomo de Argônio ($^{40}_{18}\\text{Ar}$) e o átomo de Cálcio ($^{40}_{20}\\text{Ca}$). Ele nota que ambos possuem o número 40 na parte superior de suas representações. Na química, quando átomos de elementos diferentes possuem a mesma massa, como eles são chamados e por que a massa deles é igual apesar de serem elementos distintos?",
    "context": "💡 <strong>Contexto Prático:</strong> Você pode ter duas caixas do mesmo peso, mas com conteúdos diferentes. Uma caixa tem 18 maçãs e 22 laranjas (Argônio). A outra tem 20 maçãs e 20 laranjas (Cálcio). No final, as duas caixas têm 40 frutas no total.",
    "hint": "⚠️ <strong>Lembre-se dos prefixos:</strong><br/><br/>Iso<strong>P</strong>opos = mesmo número de Prótons.<br/>Iso<strong>N</strong>otonos = mesmo número de Nêutrons.<br/>Isó<strong>B</strong>aros ('Baros' = peso/massa) = mesmo número de Massa (A).",
    "options": [
      {
        "id": "a",
        "text": "Eles são Isótopos, pois a massa atômica compensa a diferença de prótons."
      },
      {
        "id": "b",
        "text": "Eles são Isóbaros. Eles têm a mesma massa total porque a soma de prótons e nêutrons em ambos resulta em 40.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Eles são Isótonos, pois possuem 40 nêutrons em seus núcleos."
      },
      {
        "id": "d",
        "text": "Eles são Isoeletrônicos, pois dividem a mesma massa na eletrosfera."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. O que define o elemento?</strong> O número de baixo (Prótons). O Argônio tem 18, o Cálcio tem 20. São elementos completamente diferentes.<br/><br/><strong>2. O Cálculo do Núcleo:</strong><br/>• Argônio (Ar): 18 prótons + 22 nêutrons = Massa <mark>40</mark>.<br/>• Cálcio (Ca): 20 prótons + 20 nêutrons = Massa <mark>40</mark>.<br/><br/><strong>3. A Nomenclatura:</strong> Átomos com o mesmo número de Massa (A) mas números atômicos diferentes são classificados como <mark>Isóbaros</mark>."
  },
  {
    "id": "q1-3-7",
    "text": "<strong>Lavoisier e os Cálculos: A Reação do Cálcario.</strong><br/><br/>O calcário (Carbonato de Cálcio - CaCO₃) é muito usado na agricultura para corrigir a acidez do solo. Quando aquecemos 100 gramas de calcário em um forno industrial fechado, ele se decompõe totalmente, formando 56 gramas de cal viva (Óxido de Cálcio - CaO) e liberando o gás Carbônico (CO₂). Usando a Lei da Conservação das Massas, qual foi a massa de gás carbônico produzida nessa reação?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a aplicação matemática direta da Lei de Lavoisier: Massa dos Reagentes = Massa dos Produtos. É como uma balança que tem que ficar em equilíbrio perfeito.",
    "hint": "⚠️ <strong>Monte a equação:</strong><br/><br/>Reagente: Calcário (100g)<br/>Produtos: Cal Viva (56g) + Gás Carbônico (Xg)<br/>100 = 56 + X. Faça a conta!",
    "options": [
      {
        "id": "a",
        "text": "100 gramas."
      },
      {
        "id": "b",
        "text": "56 gramas."
      },
      {
        "id": "c",
        "text": "44 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "156 gramas."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Estruturando a Reação:</strong><br/>CaCO₃  →  CaO + CO₂<br/>100g  →  56g  +  Xg<br/><br/><strong>2. Aplicando Lavoisier:</strong> A massa total antes da seta tem que ser igual à massa total depois da seta.<br/>100 = 56 + X<br/>X = 100 - 56<br/>X = <mark>44 gramas</mark>.<br/><br/><strong>Conclusão:</strong> Foram gerados 44 gramas de Gás Carbônico. Se o forno estivesse aberto, a balança marcaria apenas 56g no final, pois o gás iria embora, mas como o forno é fechado, a massa se conserva perfeitamente na leitura!"
  },
  {
    "id": "q1-3-8",
    "text": "<strong>A Média Ponderada da Tabela: O Mistério do Cloro 35,5.</strong><br/><br/>Se você olhar na Tabela Periódica, a massa atômica do Cloro é 35,5 u. Isso costuma confundir os alunos: 'Como pode existir meio próton ou meio nêutron?'. A resposta é que o 35,5 não é a massa de UM átomo, mas sim a média ponderada de todos os isótopos de Cloro do planeta. Sabendo que na natureza o Cloro é formado por ~75% de isótopos de massa 35 e ~25% de isótopos de massa 37, por que a média final é 35,5 e não 36 (que é o número exatamente no meio)?",
    "context": "💡 <strong>Contexto Prático:</strong> Pense nas suas notas da escola. Se você tira 10 numa prova que vale peso 3, e tira 5 numa prova que vale peso 1, a sua média final vai ficar muito mais perto do 10 do que do 5.",
    "hint": "⚠️ <strong>Análise a porcentagem (o peso da média):</strong><br/><br/>A média sempre é 'puxada' para perto do isótopo que existe em maior quantidade (maior abundância). Quem domina a natureza? O Cloro-35 (75%) ou o Cloro-37 (25%)?",
    "options": [
      {
        "id": "a",
        "text": "Porque o Cloro-35 existe em quantidade muito maior (75%), 'puxando' o valor da média ponderada para mais perto de 35.",
        "correct": true
      },
      {
        "id": "b",
        "text": "Porque o isótopo de massa 37 é muito pesado e afunda no oceano, não entrando no cálculo."
      },
      {
        "id": "c",
        "text": "Porque a Tabela Periódica desconta a massa dos elétrons, que valem 0,5 u."
      },
      {
        "id": "d",
        "text": "Porque os 25% restantes da mistura são de átomos de hidrogênio."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Matemática da Média Ponderada:</strong> O cálculo real é: [(35 x 75) + (37 x 25)] / 100 = 35,5.<br/><br/><strong>2. O Significado Físico:</strong> O número 35,5 é apenas uma estatística. Não existe nenhum átomo de Cloro com massa 35,5 passeando por aí! O que existe são 3 átomos de massa 35 para cada 1 átomo de massa 37. Como o <mark>Cloro-35 é muito mais abundante</mark>, a média atômica final da Tabela Periódica fica fortemente atraída para o valor dele."
  },
  {
    "id": "q1-3-9",
    "text": "<strong>Diagrama de Linus Pauling: A Camada de Valência do Fósforo.</strong><br/><br/>O Fósforo (P) é um ametal essencial para a vida, presente no nosso DNA. Seu Número Atômico (Z) é 15. Um aluno de segundo ano precisa descobrir qual é a 'Camada de Valência' (a camada mais distante do núcleo) desse átomo, para saber como ele faz ligações químicas. Após fazer a distribuição eletrônica dos 15 elétrons (1s² 2s² 2p⁶...), quantos elétrons o aluno encontrará na camada de valência do Fósforo?",
    "context": "💡 <strong>Contexto Prático:</strong> A distribuição de Pauling organiza os elétrons em camadas (1, 2, 3...) e subníveis (s, p, d, f). A Camada de Valência é simplesmente o nível com o número MAIOR da frente. Você precisa somar todos os elétrons que estão nesse nível.",
    "hint": "⚠️ <strong>Faça a distribuição passo a passo:</strong><br/><br/>1. Distribuindo 15: 1s² (2) ... 2s² (4) ... 2p⁶ (10) ... 3s² (12) ... faltam 3, então termina em 3p³ (15).<br/>2. O nível mais alto alcançado foi o Nível 3 (Camada M).<br/>3. Some TODOS os elétrons que estão no nível 3: tem os do 3s² e os do 3p³.",
    "options": [
      {
        "id": "a",
        "text": "3 elétrons."
      },
      {
        "id": "b",
        "text": "5 elétrons.",
        "correct": true
      },
      {
        "id": "c",
        "text": "15 elétrons."
      },
      {
        "id": "d",
        "text": "2 elétrons."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Distribuição Completa:</strong> Seguindo as diagonais de Pauling para 15 elétrons, temos: <mark>1s² 2s² 2p⁶ 3s² 3p³</mark>.<br/><br/><strong>2. Identificando a Camada de Valência:</strong> É o maior coeficiente principal (o número grande na frente das letras). O maior número é o 3 (Camada M).<br/><br/><strong>3. Somando os Elétrons:</strong> No nível 3, temos o subnível '3s' (com 2 elétrons) e o '3p' (com 3 elétrons). Somando: 2 + 3 = <mark>5 elétrons de valência</mark>.<br/><br/>Por isso o Fósforo está no Grupo 15 (Antiga família 5A) da Tabela Periódica!"
  },
  {
    "id": "q1-3-10",
    "text": "<strong>A Estabilidade dos Gases Nobres (Isoeletrônica).</strong><br/><br/>Os Gases Nobres (como o Neônio) são famosos por não reagirem com ninguém, pois já possuem 8 elétrons na camada de valência (estabilidade do octeto). Muitos átomos ganham ou perdem elétrons para ficar com a mesma quantidade de elétrons que um Gás Nobre, tornando-se 'Isoeletrônicos' a ele. O Neônio (Ne) possui Z=10. Qual dos íons abaixo ganhou ou perdeu elétrons de tal forma que se tornou ISOELETRÔNICO ao átomo de Neônio neutro?",
    "context": "💡 <strong>Contexto Prático:</strong> Isoeletrônico = Mesmo número total de elétrons. O Neônio neutro tem 10 elétrons. Você tem que achar qual opção, após fazer a continha de 'ganhar ou perder', termina com 10 elétrons cravados.",
    "hint": "⚠️ <strong>Faça o teste de cada alternativa:</strong><br/><br/>- O Oxigênio (O) tem Z=8. O íon é O²⁻ (Sinal negativo significa que ele GANHOU 2 elétrons). 8 + 2 = ?<br/>- O Magnésio (Mg) tem Z=12. O íon é Mg⁺ (Sinal positivo significa que ele PERDEU 1 elétron). 12 - 1 = ?",
    "options": [
      {
        "id": "a",
        "text": "Cátion de Magnésio: Mg⁺ (Z=12)"
      },
      {
        "id": "b",
        "text": "Ânion Cloreto: Cl⁻ (Z=17)"
      },
      {
        "id": "c",
        "text": "Ânion de Oxigênio: O²⁻ (Z=8)",
        "correct": true
      },
      {
        "id": "d",
        "text": "Cátion de Alumínio: Al⁺ (Z=13)"
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. O Alvo:</strong> Precisamos de um íon que tenha exatamente <mark>10 elétrons</mark> na sua conta final, para imitar o Neônio (Z=10).<br/><br/><strong>2. O Teste do Ânion de Oxigênio (O²⁻):</strong><br/>• O átomo neutro de Oxigênio tem 8 prótons e 8 elétrons.<br/>• A carga -2 indica que ele é um ânion e <mark>GANHOU 2 elétrons</mark>. (Lembre: elétron é negativo!).<br/>• Matemática final: 8 + 2 = <mark>10 elétrons</mark>.<br/><br/><strong>Conclusão:</strong> O O²⁻ alcançou a sonhada estabilidade do Neônio, sendo Isoeletrônico a ele!"
  },
  {
    "id": "q1-3-11",
    "text": "<strong>Proporções em Excesso: O Bolo que Sobrou.</strong><br/><br/>Vamos aplicar a Lei de Proust com uma pitada de malícia. A reação de formação da amônia (NH₃) é: 14g de Nitrogênio (N₂) reagem totalmente com 3g de Hidrogênio (H₂), formando 17g de Amônia. Em um recipiente de laboratório, um aluno mistura 14g de Nitrogênio com 5g de Hidrogênio. Qual será a massa de Amônia produzida e qual substância sobrarão intacta (reagente em excesso)?",
    "context": "💡 <strong>Contexto Prático:</strong> A natureza não faz 'puxadinhos'. Se a proporção máxima de Hidrogênio que reage com 14g de Nitrogênio é de apenas 3g, todo o Hidrogênio extra que você colocar vai ficar de braços cruzados no pote.",
    "hint": "⚠️ <strong>Siga a receita estrita:</strong><br/><br/>A receita pede: 14g N + 3g H = 17g Amônia.<br/>O que você tem: 14g N + 5g H.<br/>A reação consome as 14g de N e consome APENAS as 3g de H que ela precisa. O resto sobra.",
    "options": [
      {
        "id": "a",
        "text": "Serão formados 19g de Amônia e não haverá sobras."
      },
      {
        "id": "b",
        "text": "Serão formados 17g de Amônia e sobrarão 2g de Nitrogênio."
      },
      {
        "id": "c",
        "text": "Serão formados 17g de Amônia e sobrarão 2g de Hidrogênio em excesso.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A reação formará 14g de Amônia e sobrarão 5g de Hidrogênio."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Identificando o Excesso:</strong> A proporção de Proust fixa que 14g de N₂ reagem APENAS com 3g de H₂. Como o aluno adicionou 5g de H₂, temos <mark>2 gramas a mais</mark> de Hidrogênio do que o necessário.<br/><br/><strong>2. O Produto Formado:</strong> A reação para no momento em que o reagente limitante (Nitrogênio) acaba. Ela produziu os <mark>17 gramas de Amônia</mark> padrão da receita.<br/><br/><strong>3. O Cenário Final:</strong> Dentro do pote teremos os 17g de Amônia (produto) e mais os <mark>2g de gás Hidrogênio</mark> que sobraram sem reagir."
  },
  {
    "id": "q1-3-12",
    "text": "<strong>Subníveis Mais Energéticos: A Diferenciação do Átomo.</strong><br/><br/>Ao fazer o diagrama de Linus Pauling para o Titânio (Ti, Z=22), a distribuição eletrônica em ordem crescente de energia termina em: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d². O subnível 3d² é chamado de 'subnível mais energético', pois foi o último a ser preenchido no diagrama das setas diagonais. Porém, qual é a 'camada de valência' (camada mais externa) do átomo de Titânio?",
    "context": "💡 <strong>Contexto Prático:</strong> Cuidado para não confundir 'Subnível mais energético' (o último a ser preenchido na linha torta de Pauling) com 'Camada de Valência' (a camada que fica fisicamente mais distante do núcleo, o número maior!).",
    "hint": "⚠️ <strong>Olhe os números grandes na frente das letras:</strong><br/><br/>O número grande indica o andar (nível/camada). Qual é o maior 'andar' que o átomo de Titânio atingiu na distribuição acima? Foi o 3d ou ele construiu um andar número 4?",
    "options": [
      {
        "id": "a",
        "text": "A camada de valência é a camada 3 (M), onde se localiza o 3d²."
      },
      {
        "id": "b",
        "text": "A camada de valência é a camada 4 (N), representada pelo subnível 4s².",
        "correct": true
      },
      {
        "id": "c",
        "text": "O Titânio não possui camada de valência, pois é um metal de transição."
      },
      {
        "id": "d",
        "text": "A camada de valência e o subnível mais energético são sempre iguais em todos os átomos."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Subnível Mais Energético:</strong> É sempre o último da fila do diagrama de Pauling. Neste caso, é o <mark>3d²</mark>.<br/><br/><strong>2. Camada de Valência:</strong> É o nível (casca) mais distante fisicamente do núcleo. É o MAIOR coeficiente principal. Na distribuição (... 4s² 3d²), o nível 4 é maior que o nível 3. Logo, a camada de valência é a <mark>Camada 4 (N), contendo os 2 elétrons do 4s²</mark>.<br/><br/><strong>Conclusão:</strong> Essa é a grande 'pegadinha' dos metais de transição no Ensino Médio! O elétron que dá mais trabalho para ser colocado (mais energético) fica no nível 3, mas a pele do átomo, que encosta em outras moléculas, já está no nível 4."
  }
] },
        {
          id: "p1-4", title: "Fase 4: Desafio Avançado", description: "Problemas complexos.", locked: true, questions: [
            {
              "id": "q1-4-1",
              "text": "<strong>Caso Clínico: Espectrometria de Massas em Toxicologia.</strong><br/><br/>Um paciente dá entrada na UTI com suspeita de envenenamento por um metal pesado. A equipe forense utiliza um Espectrômetro de Massas para analisar o sangue do paciente. O aparelho separa os átomos da amostra com base na sua relação massa/carga (m/z), desviando-os através de um campo magnético. O laudo revela dois picos distintos para o mesmo elemento agressor: um pico correspondente à massa 206 e outro à massa 208. O advogado de defesa alega que o exame é falho, pois 'um elemento químico puro e isolado na natureza não pode apresentar duas massas diferentes no sangue'. Avalie a alegação da defesa com base nos conceitos de atomística.",
              "context": "💡 <strong>Contexto Prático (Forense):</strong> A espectrometria de massas é o 'padrão-ouro' na toxicologia e doping. Ela joga os átomos em uma curva magnética. Átomos mais pesados fazem uma curva mais aberta, átomos mais leves fazem uma curva mais fechada. O que define a massa do átomo é o seu núcleo.",
              "hint": "⚠️ <strong>Atenção à Pegadinha:</strong><br/><br/>1. O que identifica um elemento químico? É a massa ou o número de prótons (Z)?<br/>2. Um mesmo elemento pode ter átomos com números diferentes de nêutrons na natureza?<br/>3. Como chamamos átomos do mesmo elemento (mesmo Z) que têm massas diferentes (A)? A defesa entende de isótopos?",
              "options": [
                {
                  "id": "a",
                  "text": "A defesa está correta. Segundo a Lei de Proust, um elemento metálico puro deve apresentar massa atômica invariável e exata em qualquer amostra biológica."
                },
                {
                  "id": "b",
                  "text": "A defesa está errada. O laudo demonstra a presença de Isótopos do elemento. Eles possuem o mesmo número de prótons (sendo o mesmo metal), mas diferem no número de nêutrons, gerando massas diferentes no aparelho.",
                  "correct": true
                },
                {
                  "id": "c",
                  "text": "A defesa está parcialmente correta. O exame falhou porque a máquina detectou Isóbaros, que são metais diferentes com a mesma massa, confundindo o diagnóstico."
                },
                {
                  "id": "d",
                  "text": "A defesa está errada, pois a diferença de massa (206 para 208) ocorre devido à perda de elétrons na corrente sanguínea, fenômeno conhecido como ionização."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Erro do Advogado:</strong> Ele assumiu que o modelo de Dalton (onde todos os átomos de um elemento são esferas idênticas de mesma massa) ainda é válido. Isso é química do século XIX!<br/><br/><strong>2. O Conceito Moderno:</strong> A identidade de um elemento é ditada APENAS pelo seu número atômico (Prótons, $Z$). O metal pesado em questão (Chumbo, Pb, Z=82) existe na natureza na forma de <mark>Isótopos</mark>. O Chumbo-206 e o Chumbo-208 têm os mesmos 82 prótons (por isso ambos causam o envenenamento), mas o Pb-208 possui 2 nêutrons a mais em seu núcleo.<br/><br/><strong>Conclusão:</strong> O espectrômetro de massas é perfeitamente capaz de detectar essas frações isotópicas separadamente. O exame é válido e o envenenamento por isótopos de chumbo é comprovado."
            },
            {
              "id": "q1-4-2",
              "text": "<strong>Caso Clínico: Oxigenação Hiperbárica e Leis Ponderais.</strong><br/><br/>A inalação de altas concentrações de Oxigênio (O₂) em câmaras hiperbáricas é usada para tratar infecções necrotizantes, pois o O₂ é tóxico para bactérias anaeróbias. O gás Ozônio (O₃), embora seja formado exclusivamente pelo mesmo elemento (Oxigênio), é extremamente tóxico para os pulmões humanos, causando fibrose severa mesmo em baixas concentrações. Observando que 32g de O₂ e 48g de O₃ são formados pelo mesmo elemento, mas com propriedades biológicas radicalmente diferentes, qual princípio químico fundamental explica como quantidades diferentes de um mesmo elemento geram substâncias completamente distintas?",
              "context": "💡 <strong>Contexto Prático (Medicina Hiperbárica):</strong> O₂ e O₃ são Alótropos. O primeiro te mantém vivo, o segundo destrói suas vias aéreas. A diferença biológica brutal vem da matemática da formação das moléculas.",
              "hint": "⚠️ <strong>Reflita sobre a formulação das Leis Ponderais:</strong><br/><br/>Lavoisier = Conservação da Massa.<br/>Proust = Proporção Constante para a MESMA substância (ex: O₂ será sempre O₂).<br/>Quem foi que disse que os mesmos elementos, combinando-se em quantidades (múltiplas) diferentes, podem formar compostos diferentes com funções diferentes?",
              "options": [
                {
                  "id": "a",
                  "text": "Lei de Lavoisier (Conservação das Massas)."
                },
                {
                  "id": "b",
                  "text": "Lei de Proust (Proporções Definidas)."
                },
                {
                  "id": "c",
                  "text": "Lei de Dalton (Proporções Múltiplas).",
                  "correct": true
                },
                {
                  "id": "d",
                  "text": "Lei de Gay-Lussac (Expansão Volumétrica)."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. Dissecando as Leis:</strong> A Lei de Proust rege a constituição de <mark>um único composto</mark> (uma amostra de O₂ do Brasil é igual a uma amostra de O₂ da China).<br/><br/><strong>2. O Enigma dos Alótropos:</strong> A <mark>Lei das Proporções Múltiplas de Dalton</mark> aborda exatamente isso! Quando átomos de um mesmo elemento se unem em proporções numéricas inteiras diferentes (2 para o O₂, 3 para o O₃), formam <mark>substâncias completamente distintas</mark>. Dalton percebeu que a variação na quantidade atômica muda a geometria, a estabilidade e a reatividade da molécula, o que explica por que nossos pulmões processam o O₂ perfeitamente, mas sofrem necrose aguda com o O₃."
            },
            {
              "id": "q1-4-3",
              "text": "<strong>Caso Clínico: Transtorno Bipolar e Raio Iônico.</strong><br/><br/>O Carbonato de Lítio (Li₂CO₃) é um medicamento psiquiátrico clássico usado na estabilização do humor no transtorno bipolar. Pesquisas indicam que o íon Lítio (Li⁺) atua no cérebro inibindo enzimas específicas, muitas vezes competindo com o íon Magnésio (Mg²⁺) ou com o íon Sódio (Na⁺). Para que o Lítio 'engane' a enzima e tome o lugar de outro íon, é crucial que o seu <em>tamanho físico</em> (raio iônico) seja compatível com a cavidade da proteína. Considerando a posição desses elementos na Tabela Periódica (Li no 2º período, Grupo 1; Na no 3º período, Grupo 1; Mg no 3º período, Grupo 2), por que o Lítio (apesar de estar em um período diferente) apresenta propriedades fisiológicas tão cruzadas com esses metais?",
              "context": "💡 <strong>Contexto Prático (Psicofarmacologia):</strong> O Lítio é o menor metal da Tabela Periódica. Mas por ser muito pequeno, ele tem uma densidade de carga muito alta (muita carga positiva em um espaço minúsculo). Isso permite que ele mimetize íons maiores ou com mais carga em certas situações biológicas.",
              "hint": "⚠️ <strong>Atenção à Tabela Periódica:</strong><br/><br/>O Lítio tem apenas 2 camadas eletrônicas (é minúsculo). O Sódio tem 3 camadas (é maior). O Magnésio também tem 3, mas tem mais prótons puxando (é menor que o sódio). O Lítio acaba tendo um raio iônico que cria um fenômeno chamado 'Relação Diagonal' com o Magnésio, permitindo que a enzima se confunda.",
              "options": [
                {
                  "id": "a",
                  "text": "Porque o Lítio é um ametal disfarçado de metal, compartilhando elétrons com o tecido cerebral."
                },
                {
                  "id": "b",
                  "text": "O Lítio, sendo um íon de raio muito pequeno e alta densidade de carga, possui uma Relação Diagonal de semelhança química com o Magnésio (Mg²⁺), permitindo a competição nos sítios enzimáticos.",
                  "correct": true
                },
                {
                  "id": "c",
                  "text": "O Lítio atua exclusivamente bloqueando o Sódio porque ambos possuem o mesmo número exato de elétrons na camada de valência após a ionização."
                },
                {
                  "id": "d",
                  "text": "Porque o Lítio, ao entrar na corrente sanguínea, absorve elétrons do plasma e se transforma fisiologicamente em Sódio."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Posicionamento Periódico:</strong> O Lítio está no topo do Grupo 1. O Magnésio está no Grupo 2, um período abaixo. Isso cria uma <mark>Relação Diagonal</mark> na Tabela Periódica.<br/><br/><strong>2. O Mecanismo Biológico:</strong> A enzima cerebral IMPase precisa de íons de Magnésio (Mg²⁺) para funcionar. O Lítio (Li⁺) tem uma carga menor (+1 vs +2), mas seu raio é TÃO pequeno que a sua 'força elétrica concentrada' (densidade de carga) fica muito parecida com a do Magnésio.<br/><br/><strong>Conclusão:</strong> A enzima pega o Lítio achando que é o Magnésio. Como o Lítio não consegue fazer a catálise que o Magnésio faria, a enzima fica 'travada' (inibida). Essa inibição química interrompe a cascata de excitação neuronal excessiva, controlando a fase de mania do paciente bipolar."
            },
            {
              "id": "q1-4-4",
              "text": "<strong>Caso Clínico: PET Scan e Antimatéria na Prática Médica.</strong><br/><br/>O exame PET Scan (Tomografia por Emissão de Pósitrons) é vital para mapear metástases oncológicas. Nele, injeta-se Flúor-18 radioativo na glicose do paciente (FDG). Células tumorais consomem muita glicose e acumulam esse Flúor. O núcleo instável do Flúor-18 decai emitindo um Pósitron, que viaja milímetros pelo tecido até colidir com um Elétron comum do corpo do paciente. Essa colisão causa a aniquilação de ambos, convertendo toda a sua massa em energia luminosa pura (dois fótons Gama), que a máquina detecta. Do ponto de vista das partículas subatômicas, o que é fisiologicamente um Pósitron?",
              "context": "💡 <strong>Contexto Prático (Oncologia Avançada):</strong> Quando falamos de 'radiação', pensamos em raios-X ou partículas soltas. O Pósitron é ficção científica na vida real: é um pedaço de Antimatéria gerado dentro do corpo do paciente oncológico.",
              "hint": "⚠️ <strong>Decomponha o nome 'Pósitron':</strong><br/><br/>É a abreviação de 'Positive Electron' (Elétron Positivo). Ele tem a exata mesma massa incrivelmente leve do elétron, mas a carga é +1 em vez de -1. Quando a matéria (elétron) encontra a antimatéria (pósitron), ambas deixam de existir e viram pura luz (Einstein: E=mc²).",
              "options": [
                {
                  "id": "a",
                  "text": "É um próton muito veloz ejetado do núcleo para fora da célula."
                },
                {
                  "id": "b",
                  "text": "É uma onda de calor gerada pela glicólise da célula tumoral."
                },
                {
                  "id": "c",
                  "text": "É um elétron com carga negativa duplicada, causando ionização extrema."
                },
                {
                  "id": "d",
                  "text": "É a antipartícula do elétron, possuindo a mesma massa minúscula do elétron, porém com carga elétrica positiva (+1).",
                  "correct": true
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Decaimento Beta Positivo:</strong> No Flúor-18, há muitos prótons para poucos nêutrons. O núcleo quer se estabilizar. Para isso, ele transforma um Próton em um Nêutron. Durante essa 'mágica' quântica, a carga positiva extra precisa ser expulsa do núcleo. Ela sai na forma de um <mark>Pósitron (β⁺)</mark>.<br/><br/><strong>2. O Fim Espetacular:</strong> O Pósitron tem a mesma massa de um elétron, mas carga +1. Assim que ele sai do núcleo, ele encontra um elétron (-1) da eletrosfera de uma célula vizinha. Ocorre a <mark>Aniquilação da Matéria</mark>. A massa desaparece completamente e se transforma em dois raios Gama disparados em direções opostas (180º). Os sensores do anel do PET Scan captam esse 'flash' duplo e o computador triangula o ponto exato de onde a luz saiu, marcando o tumor na tela em 3D."
            },
            {
              "id": "q1-4-5",
              "text": "<strong>Caso Clínico: Hemoglobina, Oxigênio e Spin dos Elétrons.</strong><br/><br/>O transporte de oxigênio pelo sangue é uma obra-prima da química quântica. A molécula de Oxigênio livre (O₂) no estado fundamental é paramagnética (possui elétrons desemparelhados). O Íon Ferro II (Fe²⁺) da hemoglobina, sem oxigênio ligado (desoxi-hemoglobina), também possui elétrons desemparelhados no subnível 3d. Quando o O₂ se liga ao Fe²⁺ nos pulmões, formando a oxi-hemoglobina, ocorre um rearranjo quântico formidável: todos os elétrons do sistema passam a ficar emparelhados (em pares), tornando a estrutura diamagnética. Com base na Regra de Hund e no Princípio de Pauli, o que significa ter 'elétrons emparelhados' no orbital do íon de Ferro?",
              "context": "💡 <strong>Contexto Prático (Biologia Quântica):</strong> Paramagnético = atrai campo magnético (tem elétrons sozinhos nas 'camas' dos orbitais). Diamagnético = repele campo magnético (todas as 'camas' têm duas pessoas dormindo). Isso impede que nosso sangue seja grudado em ímãs potentes.",
              "hint": "⚠️ <strong>Revisão de Orbitais:</strong><br/><br/>Um orbital é como um quarto. Pode ter 0, 1 ou no máximo 2 elétrons. Se tem 2 elétrons no mesmo quarto, Pauli diz que eles não podem girar para o mesmo lado. Eles devem emparelhar.",
              "options": [
                {
                  "id": "a",
                  "text": "Significa que o orbital contém dois elétrons girando com spins no mesmo sentido, aumentando a atração magnética do sangue."
                },
                {
                  "id": "b",
                  "text": "Significa que cada orbital do subnível 3d contém no máximo dois elétrons com spins opostos (+1/2 e -1/2), anulando o campo magnético resultante.",
                  "correct": true
                },
                {
                  "id": "c",
                  "text": "Significa que os elétrons do Ferro foram transferidos permanentemente para o Oxigênio, formando uma ligação iônica irreversível."
                },
                {
                  "id": "d",
                  "text": "Significa que os elétrons foram expulsos da camada de valência e agora orbitam o núcleo do oxigênio."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. Princípio da Exclusão de Pauli:</strong> Diz que dois elétrons em um mesmo átomo não podem ter os 4 números quânticos iguais. Se eles estão no mesmo orbital (n, l e m iguais), obrigatoriamente precisam ter <mark>spins (rotações) opostas</mark> (↑↓).<br/><br/><strong>2. O Magnetismo Clínico:</strong> Um elétron girando cria um pequeno ímã. Se temos elétrons desemparelhados (↑), o átomo funciona como um ímã (Paramagnético). Mas quando a Oxi-hemoglobina se forma, a geometria muda e empurra os elétrons para se agruparem em pares (↑↓) nos orbitais 3d. Um elétron cancela o campo magnético do outro. O sangue fica <mark>Diamagnético</mark> (não magnético), permitindo, por exemplo, que você faça exames de Ressonância Magnética (RM) sem que o sangue seja sugado brutalmente pela máquina!"
            },
            {
              "id": "q1-4-6",
              "text": "<strong>Caso Clínico: Contraste Radiológico e Energia de Ionização.</strong><br/><br/>Em exames de raio-X do trato gastrointestinal (enema opaco), utiliza-se uma suspensão de Sulfato de Bário (BaSO₄) via oral ou retal. Os raios-X não conseguem atravessar o Bário porque os elétrons em suas camadas internas absorvem a radiação. O Bário (Ba) é um Metal Alcalinoterroso (Grupo 2, 6º Período). Se um laboratório tentasse substituir o Bário pelo Berílio (Be, Grupo 2, 2º Período) para tentar criar um contraste 'mais leve' para o paciente, ele descobriria que a Primeira Energia de Ionização (energia para arrancar um elétron) do Berílio é muito MAIOR que a do Bário. Por que é muito mais difícil arrancar um elétron do Berílio do que do Bário, inviabilizando o processo?",
              "context": "💡 <strong>Contexto Prático (Radiologia):</strong> O Bário é gigante (6 camadas). O Berílio é anão (2 camadas). Imagine roubar a carteira de alguém. É mais fácil roubar se a carteira está no bolso da frente (Berílio) ou no fundo de uma mochila gigante nas costas (Bário)?",
              "hint": "⚠️ <strong>Propriedades Periódicas (Energia de Ionização):</strong><br/><br/>Energia de Ionização é o esforço para arrancar um elétron da camada de valência. Quanto mais perto do núcleo (positivo) o elétron estiver, mais preso ele está. Como o Bário tem muitas camadas, os elétrons de fora sentem menos a força do núcleo (Efeito de Blindagem).",
              "options": [
                {
                  "id": "a",
                  "text": "Porque o Berílio possui mais camadas eletrônicas que o Bário, protegendo o núcleo."
                },
                {
                  "id": "b",
                  "text": "Porque o Berílio é um gás nobre e já atingiu a estabilidade do octeto, recusando a radiação X."
                },
                {
                  "id": "c",
                  "text": "Porque o Berílio tem um raio atômico muito menor; seus elétrons de valência estão extremamente próximos ao núcleo e fortemente atraídos por ele, exigindo alta energia para serem removidos.",
                  "correct": true
                },
                {
                  "id": "d",
                  "text": "Porque o Bário tem maior eletronegatividade, repelindo seus próprios elétrons voluntariamente para a máquina de raio-X."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Lógica do Raio Atômico:</strong> No Grupo 2, ao descer na tabela periódica (do Berílio para o Bário), aumentamos o número de camadas eletrônicas (de 2 para 6). O átomo de Bário é fisicamente enorme.<br/><br/><strong>2. A Energia de Ionização:</strong> Os elétrons mais externos do Bário estão muito distantes do núcleo positivo e sofrem a interferência das camadas internas (<mark>Efeito de Blindagem</mark>). Portanto, a atração núcleo-elétron lá na ponta é fraca, exigindo POUCA energia para removê-los. Já o Berílio é minúsculo; o elétron está 'colado' no núcleo, exigindo <mark>MUITÍSSIMA energia</mark> para ser arrancado.<br/><br/><strong>Nota Médica:</strong> O Bário é excelente para raios-X exatamente por ser pesado e denso (alto Z = 56), parando os feixes de radiação de forma eficaz e 'pintando' o intestino de branco na chapa do raio-X."
            },
            {
              "id": "q1-4-7",
              "text": "<strong>Caso Clínico: Anestesia Inalatória com Xenônio.</strong><br/><br/>O gás Xenônio (Xe) é considerado o 'anestésico inalatório ideal' por ter rápida ação, não afetar o sistema cardiovascular e ser eliminado do pulmão sem ser metabolizado pelo fígado (saindo intocado). A sua extrema inércia química no corpo humano é o motivo de sua segurança. Ele entra na corrente sanguínea, desliga os receptores de dor no cérebro (por bloqueio físico de poros) e sai do corpo sem formar UMA ÚNICA molécula com enzimas ou DNA. Qual o embasamento atômico clássico que explica essa inércia quase perfeita do Xenônio dentro de um ambiente tão reativo quanto o plasma humano?",
              "context": "💡 <strong>Contexto Prático (Anestesiologia):</strong> O Xenônio é um Gás Nobre. Os anestésicos convencionais (como Halotano ou Sevoflurano) são cheios de halogênios agressivos que o fígado tem que 'desarmar' depois da cirurgia, causando danos. O Xenônio é 'superior' a tudo isso.",
              "hint": "⚠️ <strong>A Regra de Ouro da Química Básica:</strong><br/><br/>Por que os átomos fazem ligações (iônicas, covalentes)? Eles reagem para buscar algo que lhes falta na camada de valência. Se um elemento já tem isso de berço, ele não reage com ninguém.",
              "options": [
                {
                  "id": "a",
                  "text": "Ele possui baixa densidade, impedindo que interaja com o peso molecular das proteínas."
                },
                {
                  "id": "b",
                  "text": "Como metal de transição, ele só reage em altas temperaturas, não encontradas no corpo humano (37ºC)."
                },
                {
                  "id": "c",
                  "text": "Ele é um Gás Nobre e possui sua camada de valência completamente preenchida (Octeto Completo), tornando-o termodinamicamente estável e quimicamente inerte às reações metabólicas.",
                  "correct": true
                },
                {
                  "id": "d",
                  "text": "Ele é insolúvel em água, viajando pelo sangue na forma de bolhas isoladas que não encostam nas enzimas."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Dinâmica da Reatividade:</strong> Os átomos do corpo (Carbono, Oxigênio, Nitrogênio) são instáveis isoladamente. Eles reagem e trocam elétrons incessantemente para tentar atingir a configuração de 8 elétrons na camada de valência (Regra do Octeto).<br/><br/><strong>2. O 'Aristocrata' da Tabela:</strong> O Xenônio (Z=54) pertence ao Grupo 18 (Gases Nobres). Ele já 'nasce' rico: possui <mark>8 elétrons na última camada</mark> (5s² 5p⁶). Ele não precisa doar, receber ou compartilhar elétrons com nenhuma proteína do fígado ou enzima plasmática para ficar estável.<br/><br/><strong>3. Mecanismo de Ação Físico:</strong> O bloqueio anestésico do Xe não é químico, é <mark>físico</mark>. O átomo entra no receptor do nervo, atua como uma 'rolha' bloqueando o sinal de dor momentaneamente, e logo é exalado intocado na respiração do paciente."
            },
            {
              "id": "q1-4-8",
              "text": "<strong>Caso Clínico: Intoxicação por Cianeto e Geometria Molecular.</strong><br/><br/>O ânion Cianeto (CN⁻) é um dos venenos mais letais conhecidos, agindo em minutos. Ele se liga irreversivelmente à enzima Citocromo c Oxidase dentro da mitocôndria, paralisando a respiração celular (produção de ATP). A agressividade dessa ligação covalente coordenada (dativa) ocorre porque o átomo de Carbono do Cianeto atua como um doador impiedoso do seu par de elétrons livres diretamente para o íon de Ferro da enzima mitocondrial. Se observarmos a estrutura de Lewis do íon CN⁻, qual é a natureza exata da ligação entre o Carbono (Grupo 14) e o Nitrogênio (Grupo 15)?",
              "context": "💡 <strong>Contexto Prático (Toxicologia/Bioquímica):</strong> O Cianeto paralisa a usina de energia da célula. O C e o N se abraçam com uma força brutal para sobrar elétrons e atacar o Ferro da célula. O Carbono precisa fazer 4 ligações. O Nitrogênio precisa de 3. Mas aqui o íon todo ganhou 1 elétron extra de fora.",
              "hint": "⚠️ <strong>Montando o Quebra-Cabeça de Lewis:</strong><br/><br/>Carbono tem 4e⁻. Nitrogênio tem 5e⁻. O íon ganhou 1e⁻ (Carga negativa). Total: 4 + 5 + 1 = 10 elétrons para distribuir.<br/>Como dois átomos dividem 10 elétrons de forma que AMBOS fiquem com 8 ao redor deles? Eles precisam compartilhar muitos elétrons de uma vez.",
              "options": [
                {
                  "id": "a",
                  "text": "Uma ligação simples (1 par sigma), sobrando 4 pares livres ao redor da molécula."
                },
                {
                  "id": "b",
                  "text": "Uma ligação dupla (1 sigma e 1 pi) e um mar de elétrons deslocalizados, como em metais."
                },
                {
                  "id": "c",
                  "text": "Uma ligação tripla (1 sigma e 2 pi), com um par de elétrons livre restante no Carbono e um par livre no Nitrogênio.",
                  "correct": true
                },
                {
                  "id": "d",
                  "text": "Eles não fazem ligação covalente, é uma ligação puramente iônica mantida por repulsão eletrostática."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Estrutura Quântica da Morte:</strong> Vamos distribuir os 10 elétrons do ânion CN⁻. Para que C e N completem o octeto apenas unidos entre si, eles são forçados a realizar uma <mark>Ligação Tripla</mark> (compartilhando 6 elétrons no centro: 1 sigma e 2 pi).<br/><br/><strong>2. O 'Gatilho' do Veneno:</strong> Com 6 elétrons ocupados na ligação tripla, sobram 4 elétrons livres. 2 ficam com o N e 2 ficam com o C. O diagrama final é: [ :C ≡ N: ]⁻. <br/><br/><strong>Conclusão Letal:</strong> O par de elétrons livres no átomo de Carbono é altamente reativo (Nucleofílico). É exatamente esse par livre que o Cianeto enfia 'garganta abaixo' no Ferro (+3) da mitocôndria, através de uma ligação coordenada. A força da ligação tripla C≡N é o que impede a molécula de se quebrar antes de atingir e travar o alvo celular."
            },
            {
              "id": "q1-4-9",
              "text": "<strong>Caso Clínico: Sincrotron e Aceleração de Partículas.</strong><br/><br/>O Sirius, localizado no Brasil, é um dos aceleradores de partículas síncrotron mais avançados do mundo, essencial para descobrir a estrutura 3D de proteínas virais e desenvolver vacinas (como ocorreu com a COVID-19). O equipamento acelera Feixes de Elétrons em um grande anel magnético a velocidades próximas à da luz. Ao fazer a curva no anel magnético, esses elétrons sofrem forte aceleração centrípeta e 'perdem' energia, emitindo radiação eletromagnética brilhante (Luz Síncrotron) na direção da tangente. Historicamente, essa constatação de que 'toda carga elétrica acelerada perde energia radiante' foi o exato argumento da Física Clássica que tentou derrubar qual modelo atômico antigo?",
              "context": "💡 <strong>Contexto Prático (Biotecnologia/Física Moderna):</strong> No equipamento de milhões de dólares, o elétron acelera, perde energia na forma de luz e não cai no centro porque a máquina repõe essa energia elétrica. Mas dentro do átomo, não há máquina para repor energia. Como o átomo sobrevive?",
              "hint": "⚠️ <strong>A Falha Fatal de Rutherford:</strong><br/><br/>O cientista que descobriu o núcleo disse que os elétrons giravam ao redor do núcleo como planetas. Mas a física disse: 'Ei! Se o elétron negativo gira ao redor do positivo, ele está acelerando (mudando direção). Ele deveria emitir luz, perder velocidade e colidir com o núcleo em frações de segundo, destruindo a matéria!' Quem foi o cientista que sofreu essa crítica (e depois foi salvo por Bohr)?",
              "options": [
                {
                  "id": "a",
                  "text": "Modelo de Thomson, o Pudim de Passas."
                },
                {
                  "id": "b",
                  "text": "Modelo de Rutherford, o Sistema Planetário.",
                  "correct": true
                },
                {
                  "id": "c",
                  "text": "Modelo de Dalton, a Bola de Bilhar."
                },
                {
                  "id": "d",
                  "text": "Modelo de Sommerfeld, os subníveis elípticos."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Princípio da Máquina (Eletrodinâmica Clássica):</strong> Segundo as equações de Maxwell, qualquer carga elétrica sob aceleração (incluindo aceleração centrípeta em curvas) emite ondas eletromagnéticas e perde energia cinética. O Síncrotron usa esse princípio a nosso favor para gerar luz brilhante para os microscópios.<br/><br/><strong>2. O Problema Histórico de Rutherford:</strong> O <mark>Modelo Planetário de Rutherford (1911)</mark> propunha elétrons girando ao redor do núcleo positivo. Os físicos da época provaram matematicamente que esse elétron deveria perder energia continuamente (emitindo radiação) e descrever uma espiral de morte até colidir no núcleo em nanosegundos. A matéria não poderia ser estável.<br/><br/><strong>Conclusão:</strong> Foi Niels Bohr (1913) quem introduziu o conceito de Órbitas Quantizadas e Estacionárias, provando que na escala quântica, o elétron orbitando no seu degrau 'não obedece' à física clássica e não perde energia, salvando o átomo de Rutherford."
            },
            {
              "id": "q1-4-10",
              "text": "<strong>Caso Clínico: Diálise Renal e Leis dos Gases (Mimetismo Químico).</strong><br/><br/>Pacientes em hemodiálise dependem da difusão de toxinas (como ureia e creatinina) do sangue para o líquido de diálise através de membranas semipermeáveis. Embora seja um processo líquido, a termodinâmica do movimento aleatório dessas partículas segue estritamente os mesmos princípios da Teoria Cinética dos Gases e da Difusão de Graham. Suponha que uma nova toxina molecular desconhecida (Gás/Soluto X) foi detectada no sangue e precise ser dialisada. A equipe nota que, nas mesmas condições de temperatura (37ºC), o Gás Carbônico (CO₂, Massa Molar 44 g/mol) se difunde pela membrana renal duas vezes mais rápido que a toxina X. Qual é a Massa Molar aproximada da toxina X?",
              "context": "💡 <strong>Contexto Prático (Nefrologia/Física Médica):</strong> Quanto mais pesado o molécula, mais devagar ela se move e atravessa o filtro do rim artificial. A Lei de Graham dita a matemática dessa 'corrida'. A velocidade é inversamente proporcional à RAIZ QUADRADA da massa.",
              "hint": "⚠️ <strong>Matemática da Difusão de Graham:</strong><br/><br/>Velocidade do Rápido / Velocidade do Lento = √(Massa do Lento / Massa do Rápido).<br/>Sabemos que o CO₂ é o rápido. A velocidade dele é 2. A da Toxina é 1.<br/>2 / 1 = √(Massa Toxina / 44). O que você tem que fazer para tirar a raiz quadrada? Elevar o outro lado ao quadrado!",
              "options": [
                {
                  "id": "a",
                  "text": "22 g/mol"
                },
                {
                  "id": "b",
                  "text": "88 g/mol"
                },
                {
                  "id": "c",
                  "text": "176 g/mol",
                  "correct": true
                },
                {
                  "id": "d",
                  "text": "44 g/mol"
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Fórmula de Graham:</strong> A taxa de efusão/difusão de um gás é inversamente proporcional à raiz quadrada de sua massa molar.<br/>$V_1 / V_2 = \\sqrt{M_2 / M_1}$<br/><br/><strong>2. Resolução do Problema:</strong><br/>- Gás 1 (CO₂): Velocidade = 2v, Massa = 44 g/mol.<br/>- Gás 2 (Toxina X): Velocidade = 1v, Massa = $M_X$.<br/><br/>Substituindo na fórmula:<br/>$2v / 1v = \\sqrt{M_X / 44}$<br/>$2 = \\sqrt{M_X / 44}$<br/><br/><strong>3. A Pegadinha Algébrica:</strong> Para sumir com a raiz, elevamos ambos os lados ao quadrado:<br/>$2^2 = (\\sqrt{M_X / 44})^2$<br/>$4 = M_X / 44$<br/>$M_X = 44 \\times 4 = \\mark{176\\text{ g/mol}}$.<br/><br/><strong>Conclusão:</strong> Por ser 4 vezes mais pesada que o CO₂, a toxina X viaja 2 vezes mais devagar pelo filtro capilar da máquina de diálise."
            },
            {
              "id": "q1-4-11",
              "text": "<strong>Caso Clínico: Soro Glicosado e Solvatações Iônicas.</strong><br/><br/>No hospital, prescreve-se ao paciente um 'Soro Misto', contendo tanto Glicose (C₆H₁₂O₆) quanto Cloreto de Sódio (NaCl) dissolvidos em água destilada. A equipe de enfermagem sabe que o sal conduz eletricidade na água, mas o açúcar não, exigindo cuidados no manuseio do equipo de infusão perto de desfibriladores. Sob a ótica das interações intermoleculares e da atomística de ligação, qual a diferença exata no mecanismo de dissolução dessas duas substâncias sólidas na água que justifica a condutividade diferente?",
              "context": "💡 <strong>Contexto Prático (Eletrofisiologia Hospitalar):</strong> A água é uma tesoura que corta coisas. Mas ela corta o NaCl de um jeito (separando pedaços com carga elétrica) e corta o açúcar de outro jeito (separando cristais sem quebrar as moléculas).",
              "hint": "⚠️ <strong>Dissociação vs Solvatação Molecular:</strong><br/><br/>O NaCl é Iônico. Na água, ele se quebra em Na⁺ e Cl⁻. Isso libera íons que funcionam como 'fios' para a corrente elétrica (Dissociação Iônica).<br/>A Glicose é Covalente. A molécula não se quebra, ela só se separa das outras moléculas de Glicose formando ligações de hidrogênio com a água. Se não tem íon, não tem eletricidade.",
              "options": [
                {
                  "id": "a",
                  "text": "O NaCl sofre dissociação iônica, liberando íons carregados (Na⁺ e Cl⁻) que transportam corrente. A Glicose sendo covalente dissolve-se como moléculas neutras inteiras, não gerando cargas livres.",
                  "correct": true
                },
                {
                  "id": "b",
                  "text": "A glicose forma íons C⁺ e O⁻, mas como sua massa é muito grande, eles não conseguem se mover rapidamente para conduzir a corrente do desfibrilador."
                },
                {
                  "id": "c",
                  "text": "Ambos sofrem dissociação, mas o NaCl é um ácido de Arrhenius forte, fornecendo hidrogênios (H⁺) que são os verdadeiros condutores da eletricidade."
                },
                {
                  "id": "d",
                  "text": "O sal oxida a água liberando elétrons livres no plasma, enquanto o açúcar reduz a água, absorvendo elétrons."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Mecanismo Eletrolítico (O Sal):</strong> O Cloreto de Sódio é um composto iônico. A molécula da água (que tem polos negativos no Oxigênio e positivos nos Hidrogênios) atua como um ímã, 'arrancando' fisicamente o Na⁺ e o Cl⁻ do cristal e cercando-os de água (Solvatação). Uma solução com cargas livres móveis (<mark>eletrólito</mark>) é uma excelente condutora elétrica.<br/><br/><strong>2. O Mecanismo Não-Eletrolítico (O Açúcar):</strong> A Glicose é um composto molecular/covalente neutro. A água consegue dissolver o cubo de açúcar criando Pontes de Hidrogênio com os grupos 'OH' da glicose, separando uma molécula da outra. PORÉM, ela <mark>não quebra a molécula</mark> em si. A estrutura C₆H₁₂O₆ continua inteira e sem carga elétrica, logo, a solução não conduz eletricidade."
            },
            {
              "id": "q1-4-12",
              "text": "<strong>Caso Clínico: Blindagem de Chumbo Avançada e Isótopos Radioativos.</strong><br/><br/>Na sala de hemodinâmica, utiliza-se cobalto-60 ($^{60}\\text{Co}$, Z=27) como emissor brutal de raios Gama para esterilização de equipamentos cirúrgicos. Raios Gama (γ) não possuem massa nem carga elétrica, sendo ondas eletromagnéticas de alta frequência. O manual de segurança obriga o uso de blocos de Chumbo de altíssima densidade (Z=82, A=207) para blindagem. Considerando a natureza imaterial dos raios gama e a estrutura atômica do chumbo, qual é o mecanismo quântico/físico primário que permite que os átomos maciços do Chumbo freiem uma radiação que sequer possui partículas sólidas?",
              "context": "💡 <strong>Contexto Prático (Engenharia Biomédica):</strong> Raios Gama são como 'luz fantasma', atravessam quase tudo sem encostar. Para pará-los, você precisa de um 'muro' de elétrons tão espesso e denso que a luz fantasma eventualmente bata em algum e perca energia transferindo o impacto.",
              "hint": "⚠️ <strong>Efeito Fotoelétrico e Compton Quântico:</strong><br/><br/>O Chumbo tem 82 prótons no núcleo (puxando com força brutal) e uma nuvem monstruosa de 82 elétrons ao redor. Quando a radiação eletromagnética Gama tenta atravessar, ela colide com a nuvem superdensa de elétrons do Chumbo, ejetando-os ou transferindo calor, dissipando a energia letal da radiação antes que ela chegue ao médico.",
              "options": [
                {
                  "id": "a",
                  "text": "O núcleo do Chumbo emite partículas Alfa naturais que colidem no ar com os raios Gama, destruindo-os por aniquilação eletromagnética."
                },
                {
                  "id": "b",
                  "text": "O Chumbo atua como um espelho de vidro, refletindo os raios Gama magneticamente de volta para a fonte emissora."
                },
                {
                  "id": "c",
                  "text": "A enorme e densa nuvem de elétrons do Chumbo (82 e⁻) atua como barreira física; os fótons Gama colidem com esses elétrons internos, transferindo energia por espalhamento (Compton/Fotoelétrico) até a exaustão.",
                  "correct": true
                },
                {
                  "id": "d",
                  "text": "A radiação Gama possui elétrons muito velozes, e o Chumbo absorve esses elétrons incorporando-os à sua camada de valência vazia."
                }
              ],
              "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Ameaça Gama:</strong> Diferente da radiação Alfa (uma 'bola de boliche' pesada) que para no papel, ou Beta (um elétron rápido) que para na madeira, a radiação Gama é imaterial (fótons). Ela passa reto pelos vazios atômicos dos tecidos humanos, destruindo o DNA se bater nele por azar.<br/><br/><strong>2. O Escudo de Z=82:</strong> A única forma de parar um raio Gama é criar uma probabilidade estatística alta de colisão. O Chumbo tem um átomo brutalmente grande e pesado. O raio Gama entra e sofre colisões quânticas (transferindo seu pacote de energia para os elétrons do Chumbo para arrancar eles do átomo - <mark>Efeito Fotoelétrico ou Efeito Compton</mark>). Como o Chumbo é extremamente denso, ocorrem milhões dessas colisões em poucos centímetros de metal, dissipando o raio Gama em inofensivo calor no colete do médico."
            },
          ]
      }, 
 {id: "p1-5", title: "Fase 5: Domínio Total", description: "Prova final do módulo.", locked: true, questions: [
  {
    "id": "q1-5-1",
    "text": "<strong>Caso Clínico: Farmacocinética Radioativa e Meia-Vida.</strong><br/><br/>No tratamento de ablação da tireoide pós-câncer, uma paciente recebe uma dose de 120 mg do radiofármaco Iodo-131. A meia-vida física (tempo necessário para que metade da massa radioativa decaia e se estabilize) do Iodo-131 é de aproximadamente 8 dias. O médico oncologista informa que a paciente só poderá receber visitas de crianças e gestantes sem restrições de distância quando a massa radioativa remanescente no seu corpo for inferior a 10 mg. Após quantos dias, no mínimo, a paciente poderá receber essas visitas com segurança?",
    "context": "💡 <strong>Contexto Prático (Medicina Nuclear):</strong> O decaimento radioativo é uma função exponencial perfeita. A cada 'meia-vida' que passa, a quantidade da droga que ainda emite radiação cai exatamente pela metade. O que já decaiu virou um elemento estável (não perigoso).",
    "hint": "⚠️ <strong>Matemática da Meia-Vida (t½):</strong><br/><br/>Faça o decaimento passo a passo dividindo por 2.<br/>Início: 120 mg.<br/>Após 8 dias (1 meia-vida): 60 mg.<br/>Após 16 dias (2 meias-vidas): 30 mg... continue até o valor ficar menor que 10 mg. Quantas meias-vidas precisaram passar?",
    "options": [
      {
        "id": "a",
        "text": "Após 24 dias."
      },
      {
        "id": "b",
        "text": "Após 32 dias.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Após 16 dias."
      },
      {
        "id": "d",
        "text": "Após 40 dias."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Princípio do Decaimento Exponencial:</strong> A cada 8 dias, a massa do Iodo-131 cai pela metade.<br/>• Tempo 0: 120 mg.<br/>• Passaram 8 dias: 120 / 2 = 60 mg.<br/>• Passaram 16 dias: 60 / 2 = 30 mg.<br/>• Passaram 24 dias: 30 / 2 = 15 mg (Ainda é maior que o limite de 10mg!).<br/>• Passaram <mark>32 dias</mark>: 15 / 2 = <mark>7,5 mg</mark>.<br/><br/><strong>Conclusão Clínica:</strong> Apenas na 4ª meia-vida (8 x 4 = 32 dias) a dose cai para 7,5 mg, que é inferior ao limite de segurança de 10 mg estipulado pelo médico. Portanto, a quarentena radiológica durará 32 dias."
  },
  {
    "id": "q1-5-2",
    "text": "<strong>Caso Clínico: Doença de Wilson e Distribuição Eletrônica Anômala.</strong><br/><br/>A Doença de Wilson é uma disfunção genética rara que causa acúmulo tóxico de Cobre (Cu, Z=29) no fígado e no cérebro. Para entender os quelantes que se ligam ao cobre para removê-lo do corpo, o estudante de medicina precisa fazer a distribuição eletrônica do Cobre neutro. Ao fazer o diagrama de Linus Pauling, o final esperado seria 4s² 3d⁹. No entanto, na natureza, o Cobre apresenta uma <em>distribuição anômala</em>. Qual é a configuração real observada nos experimentos para a camada de valência e o subnível mais energético do Cobre, e por que isso ocorre?",
    "context": "💡 <strong>Contexto Prático (Química Inorgânica):</strong> O átomo é 'inteligente'. Ele prefere quebrar uma regra de preenchimento para ganhar uma estabilidade estrutural. O subnível 'd' cabem 10 elétrons. Ficar com 9 elétrons é extremamente frustrante e instável.",
    "hint": "⚠️ <strong>A Exceção de Ouro (Cobre, Prata, Ouro):</strong><br/><br/>Se um átomo termina em d4 ou d9, ele 'rouba' 1 elétron da camada 's' que vem logo antes dele. Ele faz isso para o subnível 'd' ficar semi-preenchido (d5) ou totalmente preenchido (d10), o que gera uma simetria magnética muito mais estável.",
    "options": [
      {
        "id": "a",
        "text": "Ocorre a hibridização do 4s com o 3p, resultando em 4s¹ 3p⁶ 3d¹⁰."
      },
      {
        "id": "b",
        "text": "A configuração real é 4s¹ 3d¹⁰. O átomo promove um elétron do subnível 4s para o 3d para atingir a estabilidade máxima de um subnível 'd' totalmente preenchido.",
        "correct": true
      },
      {
        "id": "c",
        "text": "A configuração real é 4s² 3d⁹, Linus Pauling não admite exceções em metais de transição."
      },
      {
        "id": "d",
        "text": "O cobre perde imediatamente 2 elétrons para o meio, assumindo a configuração do Argônio (gás nobre)."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Distribuição Teórica (Z=29):</strong> 1s² 2s² 2p⁶ 3s² 3p⁶ <mark>4s² 3d⁹</mark>. Teoricamente, o Cobre estaria a 1 elétron de lotar o subnível d (que cabe 10).<br/><br/><strong>2. A Realidade Quântica (Anomalia):</strong> Subníveis totalmente cheios (d¹⁰) ou exatamente semi-cheios (d⁵) possuem uma estabilidade magnética e espacial gigantesca. Para alcançar isso 'de graça', um elétron do subnível 4s salta para o 3d. <br/><br/><strong>3. O Resultado:</strong> A configuração real e correta do Cobre na natureza é <mark>... 4s¹ 3d¹⁰</mark>. Essa regra vale para toda a família do Cobre (Prata e Ouro) e do Cromo (termina em 4s¹ 3d⁵)."
  },
  {
    "id": "q1-5-3",
    "text": "<strong>Caso Clínico: Decaimento em Cadeia (Rutherford e Séries Radioativas).</strong><br/><br/>O Gás Radônio-222 ($^{222}_{86}\\text{Rn}$) é a segunda maior causa de câncer de pulmão no mundo (atrás do cigarro), pois infiltra o porão de casas vindos do decaimento do Urânio no solo. Suponha que um átomo de Urânio-238 ($^{238}_{92}\\text{U}$) sofra decaimentos radioativos sucessivos até se transformar no perigoso Radônio-222. Sabendo das leis da radioatividade (Lei de Soddy para Alfa e Lei de Fajans para Beta), quantas partículas Alfa (α) e quantas partículas Beta (β⁻) o Urânio precisa emitir para virar o Radônio?",
    "context": "💡 <strong>Contexto Prático (Física Médica / Saúde Pública):</strong> O decaimento radioativo é uma matemática simples de cima e de baixo. <br/>A partícula Alfa (α) tem massa 4 e carga +2. Se emite Alfa, perde 4 de massa e 2 prótons.<br/>A partícula Beta (β⁻) tem massa 0 e carga -1. Se emite Beta, a massa não muda, mas ganha 1 próton.",
    "hint": "⚠️ <strong>Use as Equações de Conservação:</strong><br/><br/>1. Comece pela Massa (A), pois SÓ a Alfa muda a massa.<br/>Massa inicial: 238. Massa final: 222. Diferença: 16. Cada Alfa 'custa' 4 de massa. Quantas Alfas (16 / 4)?<br/>2. Depois, calcule os prótons (Z). Com as Alfas, quanto o Z caiu? Ele chegou no alvo (86)? Se caiu demais, as Betas (+1) ajudam a subir o número de volta.",
    "options": [
      {
        "id": "a",
        "text": "4 partículas Alfa e 2 partículas Beta.",
        "correct": true
      },
      {
        "id": "b",
        "text": "2 partículas Alfa e 4 partículas Beta."
      },
      {
        "id": "c",
        "text": "4 partículas Alfa e Nenhuma Beta."
      },
      {
        "id": "d",
        "text": "8 partículas Alfa e 2 partículas Beta."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. Passo 1 - A Diferença de Massa (Alfa):</strong><br/>- Variação de massa (ΔA) = 238 (Urânio) - 222 (Radônio) = 16.<br/>- Como apenas a partícula Alfa tem massa (A=4), calculamos o número de alfas: 16 / 4 = <mark>4 partículas Alfa (α)</mark>.<br/><br/><strong>2. Passo 2 - A Diferença de Prótons (Beta):</strong><br/>- O Urânio tem 92 prótons. Se ele emitiu 4 partículas Alfa (que têm carga +2 cada), ele perdeu 8 prótons (4 x 2 = 8).<br/>- O novo número atômico provisório seria: 92 - 8 = 84 prótons.<br/>- MAS, o Radônio tem 86 prótons! Precisamos subir esse número de 84 para 86. <br/>- Como a partícula Beta (β⁻) aumenta o número atômico em 1 (pois um nêutron vira próton), precisamos de <mark>2 partículas Beta</mark> (84 + 2 = 86).<br/><br/><strong>Conclusão:</strong> Foram emitidas 4 Alfas e 2 Betas."
  },
  {
    "id": "q1-5-4",
    "text": "<strong>Caso Clínico: Ressonância Magnética Funcional e o Núcleo Atômico.</strong><br/><br/>Na ressonância magnética nuclear (RMN), o aparelho não interage com elétrons, mas exclusivamente com o núcleo dos átomos. No entanto, o equipamento só consegue ler núcleos que possuam um 'Spin Nuclear líquido' diferente de zero, ou seja, núcleos que se comportem como minúsculos ímãs. A regra quântica da natureza dita que apenas átomos com número de massa (A) ímpar, ou com número atômico (Z) ímpar, possuem esse spin. Baseado nisso, qual dos bioelementos orgânicos abaixo seria completamente INVISÍVEL ao equipamento de Ressonância Magnética?",
    "context": "💡 <strong>Contexto Prático (Diagnóstico por Imagem):</strong> O hidrogênio da água é perfeito para a Ressonância porque tem 1 próton (Z=1, ímpar) e Massa 1 (A=1, ímpar). Mas nosso corpo tem outros átomos. Se um átomo tiver Prótons PARES e Massa PAR, ele tem magnetismo zero. A máquina não vê ele.",
    "hint": "⚠️ <strong>A Regra dos Pares:</strong><br/><br/>Se você tiver Prótons Ímpares, o ímã funciona.<br/>Se você tiver Nêutrons Ímpares (gerando Massa ímpar), o ímã funciona.<br/>Procure na lista o átomo que é perfeitamente simétrico: Número de Prótons (Z) par E Número de Massa (A) par. Esse cara é invisível para a máquina.",
    "options": [
      {
        "id": "a",
        "text": "Fósforo-31 ($^{31}_{15}\\text{P}$)"
      },
      {
        "id": "b",
        "text": "Oxigênio-16 ($^{16}_{8}\\text{O}$)",
        "correct": true
      },
      {
        "id": "c",
        "text": "Carbono-13 ($^{13}_{6}\\text{C}$)"
      },
      {
        "id": "d",
        "text": "Sódio-23 ($^{23}_{11}\\text{Na}$)"
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Física da RM:</strong> Prótons e nêutrons, assim como elétrons, possuem Spin (uma rotação magnética). Se houver um número par de prótons E um número par de nêutrons, eles se emparelham (↑↓) e cancelam totalmente seus campos magnéticos dentro do núcleo. Spin Nuclear = 0. A máquina de RM não consegue alinhar esse átomo.<br/><br/><strong>2. O Teste dos Átomos:</strong><br/>- P-31: Z=15 (Ímpar) → Visível.<br/>- C-13: Z=6 (Par), mas Massa=13 (Ímpar) → Visível.<br/>- Na-23: Z=11 (Ímpar) → Visível.<br/>- <mark>Oxigênio-16:</mark> Z=8 (Par) e Massa=16 (Par). O núcleo tem 8 prótons e 8 nêutrons, tudo emparelhado em perfeita harmonia. Seu momento magnético é zero absoluto, tornando o O-16 <mark>completamente invisível</mark> aos campos da Ressonância Magnética."
  },
  {
    "id": "q1-5-5",
    "text": "<strong>Caso Clínico: Toxicidade Pulmonar e Compostos de Oxigênio/Nitrogênio.</strong><br/><br/>Na queima de combustíveis fósseis ou na solda de metais em ambientes fechados, ocorre a formação de óxidos de nitrogênio letais (NO e NO₂), que causam edema pulmonar fulminante se inalados. Se analisarmos uma amostra pura de Dióxido de Nitrogênio (NO₂) contendo 14g de Nitrogênio, encontraremos exatamente 32g de Oxigênio. Em uma inspeção laboratorial de outra amostra de um gás asfixiante desconhecido, o perito encontrou 28g de Nitrogênio ligados a 16g de Oxigênio. Usando a Lei das Proporções Múltiplas (Dalton), qual é a fórmula molecular desse gás asfixiante desconhecido?",
    "context": "💡 <strong>Contexto Prático (Medicina Ocupacional):</strong> Dalton diz que se você fixar a massa de um elemento, a massa do outro mostra a proporção química. Precisamos igualar as massas de Nitrogênio dos dois experimentos para poder comparar o Oxigênio.",
    "hint": "⚠️ <strong>Truque de Mestre (Fixando a Base):</strong><br/><br/>Gás 1 (NO₂): 14g de N para 32g de O.<br/>Gás 2 (Mistério): 28g de N para 16g de O.<br/>O Gás 2 tem o dobro de N (28g) que o Gás 1 (14g). Divida o Gás 2 pela metade para comparar as massas 'em pé de igualdade':<br/>Metade do Gás 2: 14g de N para 8g de O.<br/>Compare o Oxigênio: Gás 1 (NO₂) tem 32g. Gás 2 tem 8g. 32 dividido por 8 é 4. Ou seja, o Gás 1 tem 4 vezes mais Oxigênio que o Gás 2.",
    "options": [
      {
        "id": "a",
        "text": "NO (Monóxido de Nitrogênio)"
      },
      {
        "id": "b",
        "text": "N₂O (Óxido Nitroso)",
        "correct": true
      },
      {
        "id": "c",
        "text": "N₂O₄ (Tetróxido de dinitrogênio)"
      },
      {
        "id": "d",
        "text": "N₂O₅ (Pentóxido de dinitrogênio)"
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. Padronização (Lei de Dalton):</strong> Para comparar, a massa do Nitrogênio deve ser a mesma. <br/>- Referência (NO₂): 14g N ---> 32g O.<br/>- Amostra: 28g N ---> 16g O. (Vamos dividir por 2 para igualar o N).<br/>- Amostra Ajustada: <mark>14g N ---> 8g O</mark>.<br/><br/><strong>2. Comparação das Massas de Oxigênio:</strong><br/>- O NO₂ (que sabemos ter 2 Oxigênios) usa 32g de O.<br/>- Nossa amostra usa apenas 8g de O.<br/>- Razão: 32 / 8 = 4. A referência (NO₂) tem 4 vezes mais massa de oxigênio que a nossa amostra.<br/><br/><strong>3. Traduzindo para a Fórmula:</strong><br/>Se a proporção para 14g de N no NO₂ é O₂, a nossa amostra tem 1/4 dessa quantidade de Oxigênio. Isso não nos dá números inteiros. <br/>Vamos pensar na fórmula bruta pelos mols (N=14g/mol, O=16g/mol):<br/>A amostra original tinha 28g de N (2 mols de N) e 16g de O (1 mol de O).<br/>Logo, a fórmula é diretamente <mark>N₂O (Óxido Nitroso - o famoso gás do riso)</mark>."
  },
  {
    "id": "q1-5-6",
    "text": "<strong>Caso Clínico: Números Quânticos e o Elétron de Diferenciação.</strong><br/><br/>Para o desenvolvimento de semicondutores implantáveis (marca-passos), a engenharia biomédica usa frequentemente o Germânio (Ge, Z=32). O comportamento elétrico do Germânio é determinado pelo seu 'elétron de diferenciação', que é o último elétron a ser colocado no diagrama de Linus Pauling (o mais energético). Qual é o conjunto dos 4 números quânticos (Principal 'n', Secundário 'l', Magnético 'm', Spin 's') desse exato último elétron do átomo de Germânio? Considere a convenção que o primeiro elétron a entrar no orbital tem spin negativo (-1/2).",
    "context": "💡 <strong>Contexto Prático (Biomateriais):</strong> Os 4 números quânticos são o 'endereço postal' exato de um elétron. 'n' é o andar (camada). 'l' é o tipo de apartamento (s,p,d,f). 'm' é o quarto exato. 's' é a cama de cima ou de baixo.",
    "hint": "⚠️ <strong>Distribua e Localize:</strong><br/><br/>1. Distribua os 32 elétrons: ... 4s² 3d¹⁰ 4p².<br/>2. O último a entrar foi no subnível 4p². <br/>3. n (camada) = 4. l (subnível p) = 1.<br/>4. O subnível 'p' tem 3 orbitais (caixinhas): -1, 0, +1. <br/>5. Coloque os 2 elétrons (4p²) nessas caixinhas, um em cada quarto (Hund), setinha para cima. O último parou em qual caixinha (m)?",
    "options": [
      {
        "id": "a",
        "text": "n=4, l=1, m=-1, s=-1/2"
      },
      {
        "id": "b",
        "text": "n=4, l=1, m=0, s=-1/2",
        "correct": true
      },
      {
        "id": "c",
        "text": "n=3, l=2, m=+2, s=+1/2"
      },
      {
        "id": "d",
        "text": "n=4, l=2, m=0, s=+1/2"
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. Distribuição (Z=32):</strong> 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ <mark>4p²</mark>.<br/>O elétron mais energético é o 2º elétron colocado no subnível 4p.<br/><br/><strong>2. Identificando 'n' e 'l':</strong><br/>- Nível Principal: 4 (logo, <mark>n=4</mark>).<br/>- Nível Secundário (Azimutal): subnível p vale 1 (s=0, p=1, d=2). Logo, <mark>l=1</mark>.<br/><br/><strong>3. Identificando 'm' e 's' (Regra de Hund):</strong><br/>O subnível 'p' possui 3 orbitais: [ -1 ] [ 0 ] [ +1 ].<br/>Temos que colocar 2 elétrons ali. A Regra de Hund diz para preencher primeiro todos para cima separadamente.<br/>- 1º elétron: entra na caixa -1 (↑).<br/>- 2º elétron (o último!): entra na caixa 0 (↑).<br/>Como parou na caixa do meio, <mark>m=0</mark>. Pela convenção do enunciado, a primeira seta colocada tem <mark>s=-1/2</mark>.<br/>Conjunto final: <mark>4, 1, 0, -1/2</mark>."
  },
  {
    "id": "q1-5-7",
    "text": "<strong>Caso Clínico: Ondas Eletromagnéticas e Terapia Ultravioleta.</strong><br/><br/>O vitiligo e a psoríase severa são frequentemente tratados em cabines de Fototerapia UVB Narrowband (banda estreita), que utilizam luz ultravioleta com comprimento de onda (λ) muito específico de 311 nanômetros (nm). Fótons com esse comprimento de onda penetram na epiderme e regulam a atividade imunológica celular. De acordo com a Equação de Planck-Einstein ($E = h \\cdot f$) e sabendo que a velocidade da luz é constante ($c = \\lambda \\cdot f$), se um engenheiro aumentar o comprimento de onda da máquina para 400 nm, o que acontecerá fisicamente com os fótons atingindo a pele do paciente?",
    "context": "💡 <strong>Contexto Prático (Dermatologia/Física):</strong> O pacote de energia que a luz entrega na pele depende da sua 'cor' (comprimento da onda). Ondas longas e preguiçosas têm baixa energia (Rádio, Infravermelho). Ondas curtas e agitadas são letais e furam o DNA (UV, Raio-X).",
    "hint": "⚠️ <strong>A Balança Eletromagnética:</strong><br/><br/>Energia e Frequência andam de mãos dadas (são proporcionais). Mas o Comprimento de Onda (tamanho do passo da onda) é INVERSAMENTE proporcional a tudo isso.<br/>Se a onda ficou MAIOR (de 311nm para 400nm), a frequência desceu ou subiu? A energia desceu ou subiu?",
    "options": [
      {
        "id": "a",
        "text": "A frequência dos fótons aumentará, consequentemente penetrando mais fundo nos ossos do paciente."
      },
      {
        "id": "b",
        "text": "A frequência e a energia de cada fóton individual irão diminuir, tornando o feixe de luz menos energético e menos ionizante.",
        "correct": true
      },
      {
        "id": "c",
        "text": "A energia da luz aumentará, pois um comprimento de onda maior significa fótons mais pesados e agressivos."
      },
      {
        "id": "d",
        "text": "A energia permanecerá constante, pois a constante de Planck neutraliza a mudança do comprimento de onda."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Relação Fundamental da Luz:</strong> Na física quântica, a velocidade da luz no vácuo ($c$) é constante. Como $c = \\lambda \\cdot f$ (comprimento x frequência), se o comprimento de onda ($\\lambda$) AUMENTA (de 311 para 400), a frequência ($f$) precisa OBRIGATORIAMENTE DIMINUIR para a conta dar certo.<br/><br/><strong>2. O Impacto na Energia:</strong> A equação de Planck ($E = h \\cdot f$) nos diz que a Energia é diretamente proporcional à Frequência. Se a frequência diminuiu, a <mark>Energia Despencou</mark>.<br/><br/><strong>Conclusão Clínica:</strong> Ondas mais longas (como 400nm, mais perto da luz visível e do UVA) têm fótons 'menos agressivos' e de <mark>menor energia</mark>. Eles não têm a força necessária para modular os linfócitos da psoríase como a onda de 311nm (UVB), tornando a máquina ineficaz."
  },
  {
    "id": "q1-5-8",
    "text": "<strong>Caso Clínico: Efeito Compton e Espalhamento Radiológico.</strong><br/><br/>Durante o uso de um intensificador de imagem cirúrgico (Raio-X em tempo real) no centro cirúrgico, o paciente recebe o feixe primário direto, mas o médico anestesista que está a dois metros de distância precisa usar colete de chumbo. Isso ocorre devido à radiação secundária gerada pelo Efeito Compton (espalhamento). Segundo esse princípio da Física Quântica Atômica, o que acontece microscopicamente quando o feixe de Raio-X de alta energia colide com um átomo na pele do paciente para gerar essa radiação secundária nociva para o médico?",
    "context": "💡 <strong>Contexto Prático (Segurança Hospitalar):</strong> A luz não é apenas uma ondinha etérea; ela age como uma 'bola de sinuca' de energia pura (fóton). Quando o fóton do Raio-X atinge um elétron solto na pele do paciente, ocorre uma batida de sinuca quântica. Os pedaços voam para o lado.",
    "hint": "⚠️ <strong>Efeito Compton (Bilha Quântica):</strong><br/><br/>O fóton incidente tem muita energia. Ele bate em um elétron periférico (da pele do paciente) e arranca esse elétron. Mas o fóton não morre! Ele 'gasta' parte da energia na batida e 'quica' em um ângulo diferente, saindo do paciente e voando na direção do médico, agora com menos energia (comprimento de onda maior).",
    "options": [
      {
        "id": "a",
        "text": "O fóton de Raio-X colide com o núcleo do átomo, partindo-o ao meio e liberando Nêutrons na direção da equipe médica."
      },
      {
        "id": "b",
        "text": "O fóton cede toda a sua energia para o elétron, desaparecendo (Efeito Fotoelétrico puro), e o calor gerado esquenta o ar da sala, afetando o médico."
      },
      {
        "id": "c",
        "text": "O fóton colide com um elétron atômico, cedendo parte de sua energia para ejetá-lo, e o próprio fóton sofre um desvio de trajetória, saindo do paciente como radiação secundária.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A radiação estimula as hemácias a emitirem radiação Alfa, que tem longo alcance no ar e atinge a tireoide do anestesista."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Espalhamento Compton (Arthur Compton, 1923):</strong> É a prova definitiva da natureza corpuscular da luz. Um fóton de alta energia (Raio-X) interage com um elétron fracamente ligado nas camadas externas do átomo do paciente.<br/><br/><strong>2. A Colisão:</strong> O fóton não é totalmente absorvido. Ele bate no elétron, arranca o elétron do átomo (causando dano biológico celular local) e, como uma bola de bilhar, <mark>o fóton desvia sua trajetória</mark> (espalhamento).<br/><br/><strong>3. O Perigo Ocupacional:</strong> Esse fóton espalhado sai do corpo do paciente 'de lado', vagando pelo ar da sala de cirurgia. Embora tenha menos energia que o feixe original, ainda é um Raio-X altamente mutagênico. É essa <mark>radiação espalhada (Compton)</mark> que atinge a equipe médica, obrigando TODOS na sala a usarem coletes de chumbo."
  },
  {
    "id": "q1-5-9",
    "text": "<strong>Caso Clínico: Análise de Soro Caseiro e Estequiometria Limite.</strong><br/><br/>Durante uma epidemia de cólera em uma região remota, a equipe de Médicos Sem Fronteiras ensina a população a preparar soro caseiro: 1 colher de chá de sal (NaCl, ~3,5g) e 1 colher de sopa de açúcar (Sacarose C₁₂H₂₂O₁₁, ~14g) em 1 Litro de água limpa. Para garantir o controle de qualidade, um pesquisador recolhe uma amostra mista onde encontram-se no total 0,06 mols de íons Sódio (Na⁺) e 0,04 mols de moléculas de Sacarose. Sabendo as massas molares (Na=23, Cl=35,5, Sacarose=342), se alguém tentar secar essa amostra e pesar as sobras, qual será a massa TOTAL dos solutos secos (Sal + Açúcar)?",
    "context": "💡 <strong>Contexto Prático (Saúde Pública):</strong> Não se assuste com os números. O problema parece difícil, mas é apenas aplicar a fórmula da massa molar de trás para frente. Você tem os Mols. Precisa achar as Gramas e somar.",
    "hint": "⚠️ <strong>Divida para Conquistar:</strong><br/><br/>1. Para o Sal: A amostra tem 0,06 mols de Na⁺. Como cada NaCl só tem 1 Na⁺, isso significa que tínhamos 0,06 mols de NaCl inteiro. Massa molar do NaCl = 58,5g. Calcule a massa: 0,06 * 58,5.<br/>2. Para o Açúcar: 0,04 mols. A massa molar do açúcar é 342g. Calcule a massa: 0,04 * 342.<br/>3. Some as duas massas.",
    "options": [
      {
        "id": "a",
        "text": "Massa total = 17,19 gramas.",
        "correct": true
      },
      {
        "id": "b",
        "text": "Massa total = 10,02 gramas."
      },
      {
        "id": "c",
        "text": "Massa total = 22,4 gramas."
      },
      {
        "id": "d",
        "text": "Massa total = 3,51 gramas."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. Cálculo da Massa de Sal (NaCl):</strong><br/>Se temos 0,06 mols de íons Na⁺, e a proporção no sal é 1:1, a amostra contém 0,06 mols do composto NaCl.<br/>Massa Molar do NaCl = 23 + 35,5 = 58,5 g/mol.<br/>Massa (m) = n * MM = 0,06 * 58,5 = <mark>3,51 gramas</mark>.<br/><br/><strong>2. Cálculo da Massa de Açúcar (C₁₂H₂₂O₁₁):</strong><br/>Mols de Sacarose = 0,04 mols.<br/>Massa Molar da Sacarose = (12x12) + (22x1) + (11x16) = 342 g/mol.<br/>Massa (m) = n * MM = 0,04 * 342 = <mark>13,68 gramas</mark>.<br/><br/><strong>3. A Massa Total do Pó Sobrante:</strong><br/>Ao evaporar toda a água, sobram os solutos sólidos.<br/>Massa Total = 3,51 (Sal) + 13,68 (Açúcar) = <mark>17,19 gramas</mark>."
  },
  {
    "id": "q1-5-10",
    "text": "<strong>Caso Clínico: Toxicologia Ambiental, Ozônio e CFCs.</strong><br/><br/>A destruição da camada de ozônio (O₃) na estratosfera era causada majoritariamente pelos Clorofluorcarbonetos (CFCs). Quando um átomo de Cloro livre, liberado do CFC pela radiação UV, encontra o Ozônio, ele catalisa a destruição de dezenas de milhares de moléculas de O₃ convertendo-as em O₂ comum. O mecanismo inicia com o radical livre de Cloro (Cl•), que possui exatamente 7 elétrons na camada de valência e é absurdamente reativo. Com base na estrutura atômica, por que os Radicais Livres (como o Cl• e espécies reativas de oxigênio do nosso corpo) são tão violentamente destrutivos para moléculas saudáveis?",
    "context": "💡 <strong>Contexto Prático (Patologia e Envelhecimento):</strong> Radicais livres são a causa base do envelhecimento celular, câncer e estresse oxidativo. Eles são 'átomos zumbis' desesperados por um pedaço de outra molécula.",
    "hint": "⚠️ <strong>A Estabilidade Magnética e o Octeto:</strong><br/><br/>A natureza odeia números ímpares de elétrons em órbitas. Pauli provou que elétrons precisam andar em PARES para cancelar seus campos magnéticos. O radical livre tem um elétron sobrando, desemparelhado. O que ele vai fazer com a primeira célula que ele encostar?",
    "options": [
      {
        "id": "a",
        "text": "Eles possuem excesso de nêutrons no núcleo, gerando mini-reações de fissão nuclear que destroem os tecidos e o DNA."
      },
      {
        "id": "b",
        "text": "Eles possuem um ou mais elétrons desemparelhados (solteiros) em seus orbitais de valência, tornando-se ferozmente ávidos para 'roubar' um elétron de qualquer molécula próxima (como o DNA) para restaurar a estabilidade do par.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Eles são gases nobres que, por estarem na forma de átomos isolados, agem como agulhas microscópicas perfurando a membrana plasmática."
      },
      {
        "id": "d",
        "text": "Eles têm alta energia cinética que ferve a água intracelular, causando lise térmica nas células afetadas."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. A Anatomia do Radical Livre:</strong> Normalmente, as moléculas biológicas têm todos os seus elétrons de ligação divididos em pares perfeitos (spins opostos que se anulam). Um Radical Livre (seja de Cloro na atmosfera ou Peróxido no seu sangue) é gerado quando uma ligação é rompida e deixa <mark>um elétron ímpar e solitário</mark> em um orbital.<br/><br/><strong>2. A Fome Eletrostática:</strong> Um elétron desemparelhado gera um estado de altíssima instabilidade termodinâmica. O radical se torna um agressor químico brutal. Ele ataca violentamente qualquer molécula vizinha (como lipídios da membrana celular ou cadeias de DNA) para <mark>roubar o elétron que lhe falta</mark> e formar seu par. Ao roubar, ele danifica a molécula saudável, que muitas vezes vira outro radical livre, criando uma reação em cadeia de destruição tecidual."
  },
  {
    "id": "q1-5-11",
    "text": "<strong>Caso Clínico: Falhas de Bohr no Espectro de Metais Pesados.</strong><br/><br/>O modelo atômico de Bohr é incrivelmente preciso para calcular as energias de transição e o espectro de luz do átomo de Hidrogênio (que possui apenas 1 elétron). Quando os laboratórios tentaram usar a mesma fórmula matemática elegante de Bohr (com órbitas circulares fixas) para explicar as complexas linhas coloridas e difusas emitidas pelo exame de espectroscopia atômica do Sódio e do Ferro no sangue, a teoria de Bohr falhou miseravelmente. Qual fenômeno subatômico em átomos grandes tornou o Modelo de Bohr obsoleto, forçando a criação do Modelo Quântico (Schrödinger/Heisenberg)?",
    "context": "💡 <strong>Contexto Prático (Física Médica / Aparelhos de Diagnóstico):</strong> Bohr imaginava uma pista de corrida limpa, onde só tinha o núcleo e o elétron. Mas em átomos grandes, com dezenas de elétrons, a pista fica engarrafada. Eles começam a bater os ombros e se empurrar.",
    "hint": "⚠️ <strong>A Limitação de Sistemas Multieletrônicos:</strong><br/><br/>O hidrogênio tem 1 elétron. O próton atrai o elétron e pronto, equação simples. No Ferro, tem 26 elétrons. O núcleo atrai os elétrons, mas os elétrons (todos negativos) REPELEM uns aos outros loucamente, distorcendo as 'órbitas redondas' de Bohr e criando a necessidade de Subníveis (s,p,d,f) e Nuvens de Probabilidade.",
    "options": [
      {
        "id": "a",
        "text": "O decaimento espontâneo de nêutrons em metais pesados, que altera a atração gravitacional do núcleo."
      },
      {
        "id": "b",
        "text": "A repulsão eletromagnética intensa (interações elétron-elétron) entre os múltiplos elétrons da eletrosfera, que desdobra as órbitas simples de Bohr em complexos subníveis de energia e orbitais tridimensionais probabilísticos.",
        "correct": true
      },
      {
        "id": "c",
        "text": "O fato de que metais de transição não possuem camadas eletrônicas, mas sim uma massa contínua de elétrons imersos em um fluido positivo."
      },
      {
        "id": "d",
        "text": "A dilatação térmica do núcleo dos metais, que invalida a constante de Planck em temperaturas acima de 37ºC."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo:</strong><br/><br/><strong>1. O Triunfo e a Queda de Bohr:</strong> O modelo de órbitas circulares perfeitamente definidas de Bohr só funciona para sistemas Hidrogenoides (que têm <mark>apenas um elétron</mark>: H, He⁺, Li²⁺). Nesses sistemas, a única força existente é a atração elétrica entre o núcleo (+) e o elétron isolado (-).<br/><br/><strong>2. O Caos dos Multieletrônicos:</strong> Em átomos com dezenas de elétrons (Sódio, Ferro), os elétrons não apenas são atraídos pelo núcleo, mas sofrem severa <mark>repulsão eletrostática mútua</mark> (elétron repulsando elétron). Isso deforma as órbitas, criando o 'desdobramento' das linhas espectrais. Sommerfeld teve que criar órbitas elípticas (subníveis), e depois Heisenberg e Schrödinger provaram que as órbitas não são 'trilhos de trem', mas sim <mark>Nuvens Probabilísticas (Orbitais de 3 dimensões)</mark>, enterrando o determinismo de Bohr."
  },
  {
    "id": "q1-5-12",
    "text": "<strong>A Prova Final de Atomística Médica: Isótopos Radioativos, Radiação Ionizante e Química.</strong><br/><br/>Para o exame da OAB o advogado precisa da lei; para o médico, a tabela periódica. Um hospital oncológico usa pastilhas de Cobalto-60 ($^{60}_{27}\\text{Co}$) emitindo radiação Beta (β⁻) e Gama (γ) para atacar um carcinoma localmente. O Cobalto é encapsulado em uma cápsula de titânio indestrutível, que deixa a radiação vazar, mas não permite que um único átomo ou líquido escape do compartimento hermético para a corrente sanguínea do paciente. Após vários meses de uso constante (decaimentos beta sucessivos), o setor de engenharia clínica retira a cápsula e analisa seu conteúdo interno. Sob a estrita ótica das leis da radioatividade, o que eles encontrarão de forma sólida ou gasosa depositado DENTRO da cápsula de Titânio fechada?",
    "context": "💡 <strong>Contexto Prático (Chefe de Oncologia):</strong> O núcleo atômico é o coração da matéria. Se o núcleo vomita uma radiação alfa ou beta, ele altera sua identidade atômica para sempre (Transmutação Artificial/Natural). Pense no que acontece quando o átomo ganha ou perde PRÓTONS.",
    "hint": "⚠️ <strong>A Transmutação Alquímica:</strong><br/><br/>O Cobalto (Z=27) está soltando partícula Beta (β⁻). O que a partícula Beta faz? Ela é o resultado de um nêutron que estourou e virou um próton (que ficou no núcleo) e um elétron (que foi expulso).<br/>Se um nêutron virou próton, o número atômico (Z) AUMENTOU de 27 para 28. Que elemento tem Z=28 na Tabela Periódica? Será que ainda é Cobalto lá dentro da cápsula?",
    "options": [
      {
        "id": "a",
        "text": "Apenas os mesmos átomos de Cobalto-60 inalterados, porém descarregados de energia luminosa (fótons)."
      },
      {
        "id": "b",
        "text": "Hélio puro, originado pelo acúmulo da radiação gama decaída nas paredes de titânio da cápsula."
      },
      {
        "id": "c",
        "text": "Uma mistura progressiva contendo Átomos de Níquel (Ni, Z=28), pois o decaimento Beta transmuta o núcleo de Cobalto original em um novo elemento químico.",
        "correct": true
      },
      {
        "id": "d",
        "text": "O interior estará no vácuo absoluto, pois a matéria radioativa converte sua própria massa em pura energia de aniquilação e desaparece."
      }
    ],
    "explanation": "<strong>Análise Detalhada do Melo (O Veredito Final):</strong><br/><br/><strong>1. O Engano Comum:</strong> A maioria das pessoas acha que o material radioativo apenas 'brilha e apaga', como uma bateria que acaba. Isso é falso! A emissão de radiação corpórea (Alfa e Beta) envolve perda de pedaços do próprio núcleo.<br/><br/><strong>2. O Decaimento Beta (A Lei de Soddy-Fajans):</strong> Quando o Cobalto-60 ($Z=27$) emite radiação Beta (β⁻), um de seus nêutrons instáveis se desintegra, transformando-se em um Próton, um Elétron (a partícula beta em si, que é ejetada) e um antineutrino. O que importa é o Próton que ficou: O número atômico <mark>sobe de 27 para 28</mark>.<br/><br/><strong>3. A Transmutação da Matéria:</strong> O elemento de $Z=28$ é o <mark>Níquel (Ni)</mark>. Isso significa que, com o passar dos meses e anos, a cápsula fechada, que antes tinha pó puro de Cobalto sólido, vai magicamente acumulando Níquel sólido em seu interior. A natureza está criando um novo elemento, provando que o sonho dos alquimistas de transmutar matéria não era impossível, apenas exigia fissão quântica no lugar de caldeirões!"
  }
] }
      ]
    },
    {
      id: "estequiometria",
      title: "Cálculo Estequiométrico",
      icon: "calculator",
      phases: [
        {
          id: "p2-1",
          title: "Fase 1: Diagnóstico Inicial",
          description: "Conceitos básicos de Mol e Massa Molar.",
          locked: false,
          questions: [
            {
              id: "q2-1",
              text: "Dada a reação: N₂ + 3H₂ → 2NH₃. Quantos mols de NH₃ são produzidos a partir de 6 mols de H₂?",
              context: "💡 Entenda o Contexto: A receita do bolo diz: 1 xícara de N₂ para 3 xícaras de H₂ faz 2 bolos de NH₃. Se você tem 6 xícaras de H₂ (o dobro da receita), quantos bolos faz?",
              hint: "Faça uma regra de três com os coeficientes da equação. 3 H₂ está para 2 NH₃.",
              options: [
                { id: "a", text: "2 mols" },
                { id: "b", text: "3 mols" },
                { id: "c", text: "4 mols", correct: true },
                { id: "d", text: "6 mols" }
              ],
              explanation: "Pela estequiometria: 3 mols H₂ → 2 mols NH₃. Se temos 6 mols H₂ (o dobro), produziremos o dobro de NH₃: <mark>4 mols</mark>."
            },
            {
              id: "q2-2",
              text: "Qual a massa molar da água (H₂O)?",
              data: "H = 1 g/mol, O = 16 g/mol",
              context: "💡 Entenda o Contexto: Quanto pesa uma molécula de água? Basta somar o peso dos ingredientes.",
              hint: "São 2 Hidrogênios e 1 Oxigênio.",
              options: [
                { id: "a", text: "16 g/mol" },
                { id: "b", text: "17 g/mol" },
                { id: "c", text: "18 g/mol", correct: true },
                { id: "d", text: "20 g/mol" }
              ],
              explanation: "H₂O = (2 x 1) + (1 x 16) = 2 + 16 = <mark>18 g/mol</mark>."
            },
            {
              id: "q2-3",
              text: "Na combustão completa do metano (CH₄ + 2O₂ → CO₂ + 2H₂O), quantos gramas de CO₂ são produzidos a partir de 16g de CH₄?",
              data: "C = 12 g/mol, H = 1 g/mol, O = 16 g/mol",
              context: "💡 Entenda o Contexto: Queimando 1 mol de metano, quanto de gás carbônico sai?",
              hint: "1. Ache a massa molar do CH₄ e do CO₂. 2. Monte a regra de três.",
              options: [
                { id: "a", text: "22g" },
                { id: "b", text: "44g", correct: true },
                { id: "c", text: "88g" },
                { id: "d", text: "12g" }
              ],
              explanation: "Massa Molar CH₄ = 12 + 4 = 16g/mol. Massa Molar CO₂ = 12 + 32 = 44g/mol. A reação é 1:1. Logo, 16g de CH₄ produzem <mark>44g de CO₂</mark>."
            },
            {
              id: "q2-4",
              text: "Uma amostra de 200g de calcário possui 80% de pureza em Carbonato de Cálcio (CaCO₃). Qual a massa real de CaCO₃ disponível para reação?",
              context: "💡 Entenda o Contexto: Pureza é quanto do material é realmente o que queremos. O resto é 'lixo' (impurezas) que não reage.",
              hint: "Calcule 80% de 200g.",
              options: [
                { id: "a", text: "100g" },
                { id: "b", text: "160g", correct: true },
                { id: "c", text: "200g" },
                { id: "d", text: "180g" }
              ],
              explanation: "Massa total = 200g. Pureza = 80%. Massa pura = 200 x 0,80 = <mark>160g</mark>."
            },
            {
              id: "q2-5",
              text: "Em uma reação, esperava-se obter 100g de produto (rendimento teórico), mas foram obtidos apenas 90g. Qual o rendimento da reação?",
              context: "💡 Entenda o Contexto: Nem sempre tudo dá certo na cozinha. Se você esperava 10 cookies e só saíram 9 inteiros, seu rendimento foi 90%.",
              hint: "Rendimento = (Obtido / Teórico) x 100%.",
              options: [
                { id: "a", text: "10%" },
                { id: "b", text: "90%", correct: true },
                { id: "c", text: "100%" },
                { id: "d", text: "110%" }
              ],
              explanation: "Rendimento = 90g / 100g = 0,9 ou <mark>90%</mark>."
            },
            {
              id: "q2-6",
              text: "Para a reação 2H₂ + O₂ → 2H₂O, se misturarmos 4 mols de H₂ e 3 mols de O₂, qual é o reagente limitante?",
              context: "💡 Entenda o Contexto: Para fazer sanduíches (2 pães + 1 queijo), se você tem 4 pães e 3 queijos, os pães acabam primeiro (fazem 2 sanduíches) e sobra 1 queijo.",
              hint: "A proporção é 2:1. Verifique quem acaba primeiro.",
              options: [
                { id: "a", text: "H₂", correct: true },
                { id: "b", text: "O₂" },
                { id: "c", text: "H₂O" },
                { id: "d", text: "Não há limitante" }
              ],
              explanation: "Proporção estequiométrica: 2 mols H₂ consomem 1 mol O₂. Logo, 4 mols H₂ consomem 2 mols O₂. Temos 3 mols de O₂, então sobra 1 mol de O₂. O <mark>H₂</mark> acaba primeiro e limita a reação."
            },
            {
              id: "q2-7",
              text: "Qual o volume ocupado por 2 mols de CO₂ nas CNTP (Condições Normais de Temperatura e Pressão)?",
              data: "Volume Molar nas CNTP = 22,4 L/mol",
              context: "💡 Entenda o Contexto: Nas CNTP, qualquer gás (ideal) ocupa o mesmo espaço por mol. É como se cada 'pacote' de gás tivesse um tamanho padrão.",
              hint: "1 mol ocupa 22,4 L. 2 mols ocupam...?",
              options: [
                { id: "a", text: "11,2 L" },
                { id: "b", text: "22,4 L" },
                { id: "c", text: "44,8 L", correct: true },
                { id: "d", text: "100 L" }
              ],
              explanation: "Volume = n x Volume Molar = 2 mol x 22,4 L/mol = <mark>44,8 L</mark>."
            },
            {
              id: "q2-8",
              text: "Para a reação N₂ + 3H₂ → 2NH₃, misturam-se 2 mols de N₂ e 9 mols de H₂. Quantos mols de NH₃ são formados?",
              context: "💡 Entenda o Contexto: Temos 2 receitas de N₂ e 3 receitas de H₂ (porque 9/3 = 3). Quem acaba primeiro é o N₂.",
              hint: "Verifique o reagente limitante. 1 N₂ precisa de 3 H₂. 2 N₂ precisam de 6 H₂. Temos 9 H₂ (sobra).",
              options: [
                { id: "a", text: "2 mols" },
                { id: "b", text: "4 mols", correct: true },
                { id: "c", text: "6 mols" },
                { id: "d", text: "12 mols" }
              ],
              explanation: "1 mol N₂ produz 2 mols NH₃. O N₂ é o limitante (temos 2 mols, que consomem 6 mols de H₂, sobrando 3 mols de H₂). Logo, 2 mols N₂ produzem <mark>4 mols NH₃</mark>."
            },
            {
              id: "q2-9",
              text: "Em um processo industrial, queima-se 100g de carvão (com 90% de pureza em Carbono) e o rendimento da reação é de 80%. Qual a massa de CO₂ formada?",
              data: "C = 12 g/mol, O = 16 g/mol. C + O₂ → CO₂",
              context: "💡 Entenda o Contexto: Primeiro tire a sujeira do carvão (pureza). Depois considere que nem tudo virou fumaça (rendimento).",
              hint: "1. Ache a massa pura de C. 2. Calcule o CO₂ teórico. 3. Aplique o rendimento.",
              options: [
                { id: "a", text: "330g" },
                { id: "b", text: "264g", correct: true },
                { id: "c", text: "100g" },
                { id: "d", text: "200g" }
              ],
              explanation: "Massa C pura = 90g. Mols C = 90/12 = 7,5 mols. Teórico CO₂ = 7,5 mols x 44g/mol = 330g. Real (80%) = 330 x 0,8 = <mark>264g</mark>."
            },
            {
              id: "q2-10",
              text: "Considere a sequência de reações: 2A → B e B → 2C. Quantos mols de A são necessários para produzir 4 mols de C?",
              context: "💡 Entenda o Contexto: Se 2 laranjas fazem 1 jarra, e 1 jarra enche 2 copos. Quantas laranjas para 4 copos?",
              hint: "Relacione A com C. 2A formam 1B, que forma 2C. Logo 2A → 2C.",
              options: [
                { id: "a", text: "2 mols" },
                { id: "b", text: "4 mols", correct: true },
                { id: "c", text: "8 mols" },
                { id: "d", text: "1 mol" }
              ],
              explanation: "Globalmente: 2A → 2C (ou 1A → 1C). Para produzir 4 mols de C, precisamos de <mark>4 mols de A</mark>."
            }
          ]
        },
        { id: "p2-2", title: "Fase 2: Aprofundamento", description: "Exercícios de fixação.", locked: false, questions: [
  {
    "id": "q2-2-1",
    "text": "<strong>A Bomba de Bicicleta e a Matemática.</strong><br/><br/>Ana está enchendo o pneu da sua bicicleta com uma bomba manual. Antes de empurrar, o ar dentro da bomba tem um volume de 600 mL e está na pressão normal (1 atm). Ela tampa a ponta com o dedo e empurra o êmbolo até o volume cair para 200 mL, sem deixar o ar esquentar (Temperatura constante). Qual será a nova pressão do ar lá dentro que está fazendo força contra o dedo dela?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a Lei de Boyle (Transformação Isotérmica). Se você aperta o gás num espaço menor, ele bate mais nas paredes e a pressão sobe.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O volume caiu de 600 para 200. Ou seja, foi dividido por 3. Como Pressão e Volume são uma 'gangorra', se o volume divide por 3, a pressão...",
    "options": [
      {
        "id": "a",
        "text": "Cai para 0,33 atm."
      },
      {
        "id": "b",
        "text": "Continua 1 atm."
      },
      {
        "id": "c",
        "text": "Sobe para 3 atm.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Sobe para 6 atm."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Lógica da Gangorra:</strong> Na temperatura constante, Pressão e Volume são Inversamente Proporcionais. O que acontece com um, acontece o EXATO INVERSO com o outro.<br/><br/><strong>2. A Conta Rápida:</strong> O volume foi de 600 para 200. Ele encolheu 3 vezes (dividiu por 3). Se o espaço ficou 3 vezes menor, as moléculas vão bater 3 vezes mais nas paredes.<br/><br/><strong>3. O Resultado:</strong> A pressão original era de 1 atm. Multiplicando por 3, a nova pressão é de <mark>3 atm</mark>! É por isso que fica tão duro empurrar o final da bomba de pneu."
  },
  {
    "id": "q2-2-2",
    "text": "<strong>A Panela de Pressão: O Perigo do Fogo Alto.</strong><br/><br/>A panela de pressão acelera o cozimento porque aumenta a temperatura da água. Imagine que o ar preso dentro da panela estava a 300 K (Kelvin) com uma pressão de 1 atm. A mãe da Ana liga o fogo alto e a temperatura do gás lá dentro pula para 600 K. Sabendo que o tamanho da panela de metal não muda (Volume constante), qual será a nova pressão dentro da panela?",
    "context": "💡 <strong>Contexto Prático:</strong> Panela de metal duro não estica (Transformação Isocórica). Se você dá energia (calor) para o gás, as moléculas ficam malucas e espancam o metal com mais força.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se o volume está preso, Temperatura e Pressão andam de mãos dadas. A temperatura foi de 300K para 600K (dobrou). O que acontece com a pressão?",
    "options": [
      {
        "id": "a",
        "text": "A pressão dobra, indo para 2 atm.",
        "correct": true
      },
      {
        "id": "b",
        "text": "A pressão cai pela metade, indo para 0,5 atm."
      },
      {
        "id": "c",
        "text": "A pressão aumenta para 4 atm."
      },
      {
        "id": "d",
        "text": "A pressão continua 1 atm, pois a panela tem válvula."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Relação Direta:</strong> Pela Lei de Gay-Lussac ($P_1/T_1 = P_2/T_2$), quando o volume é constante, Pressão e Temperatura são Diretamente Proporcionais.<br/><br/><strong>2. A Conta de Cabeça:</strong> A temperatura real do gás (em Kelvin) foi de 300K para 600K. Ou seja, <mark>dobrou a energia térmica</mark>.<br/><br/><strong>3. O Resultado:</strong> Se as moléculas estão duas vezes mais rápidas e agitadas, a pressão que elas exercem também <mark>dobra de 1 atm para 2 atm</mark>. É por isso que a válvula da panela começa a chiar para aliviar esse aperto!"
  },
  {
    "id": "q2-2-3",
    "text": "<strong>Pegadinha Quente: Cuidado com o Termômetro!</strong><br/><br/>Um aluno de 2º ano está fazendo um experimento com uma bexiga (Volume flexível, Pressão constante). A bexiga tem 2 Litros de gás e está a 27 ºC. O professor manda ele aquecer a bexiga até 54 ºC. O aluno grita: 'A temperatura dobrou (de 27 para 54), então o volume da bexiga também vai dobrar para 4 Litros!'. Esse aluno está redondamente enganado. Qual é o volume real da bexiga no final?",
    "context": "💡 <strong>Contexto Prático:</strong> A natureza não obedece à escala Celsius. Celsius é só uma régua feita para a água. Para medir energia de verdade, tem que somar 273 e passar para Kelvin!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: Transforme 27ºC para Kelvin (+273). Passo 2: Transforme 54ºC para Kelvin (+273). A energia em Kelvin dobrou? Não! Veja a proporção real.",
    "options": [
      {
        "id": "a",
        "text": "4 Litros, o aluno estava certo."
      },
      {
        "id": "b",
        "text": "1 Litro, pois o balão murcha."
      },
      {
        "id": "c",
        "text": "2,18 Litros, pois a temperatura real (Kelvin) aumentou apenas um pouquinho.",
        "correct": true
      },
      {
        "id": "d",
        "text": "10 Litros, pela dilatação dos gases."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Pegadinha do Século:</strong> NUNCA faça conta de proporção de gases usando a escala Celsius. <br/><br/><strong>2. Convertendo para a Realidade (Kelvin):</strong><br/>• $T_1 = 27 + 273 = 300 K$<br/>• $T_2 = 54 + 273 = 327 K$<br/><br/><strong>3. A Proporção:</strong> A temperatura em Kelvin foi de 300 para 327. Isso é um aumento muito pequeno (não chegou nem perto de dobrar!).<br/>Usando a fórmula $V_1/T_1 = V_2/T_2$:<br/>$2 / 300 = V_2 / 327$<br/>$V_2 = (2 \\cdot 327) / 300 = \\mark{2,18 Litros}$.<br/>A bexiga cresceu quase nada! O aluno reprovou no experimento."
  },
  {
    "id": "q2-2-4",
    "text": "<strong>A Equação do 'Por Você nunca Rezei Tanto' (PV=nRT).</strong><br/><br/>Você quer encher um pneu de trator com Gás Nitrogênio (N₂). O pneu tem um volume de 82 Litros e vai ficar sob o sol escaldante a 300 K (Temperatura). Você precisa que a pressão lá dentro chegue a 3 atm para o pneu não estourar com o peso. Usando a fórmula PV=nRT (onde a constante R = 0,082), quantos 'mols' (n) de gás Nitrogênio você precisa jogar lá dentro?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a famosa Equação de Clapeyron. Quando a questão te dá Pressão, Volume e Temperatura tudo de uma vez, é nela que você vai substituir os números para achar a 'quantidade' de gás (n).",
    "hint": "⚠️ <strong>Dica rápida:</strong> Substitua direto na fórmula: P * V = n * R * T.<br/>(3) * (82) = n * (0,082) * (300). Agora é só matemática básica. Isole o 'n'!",
    "options": [
      {
        "id": "a",
        "text": "1 mol."
      },
      {
        "id": "b",
        "text": "10 mols.",
        "correct": true
      },
      {
        "id": "c",
        "text": "30 mols."
      },
      {
        "id": "d",
        "text": "100 mols."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Armando a Conta (PV=nRT):</strong><br/>• P = 3<br/>• V = 82<br/>• R = 0,082<br/>• T = 300<br/><br/><strong>2. Substituindo e Resolvendo:</strong><br/>$3 \\cdot 82 = n \\cdot 0,082 \\cdot 300$<br/>$246 = n \\cdot 24,6$<br/>$n = 246 / 24,6$<br/>$n = \\mark{10 mols}$.<br/><br/><strong>Conclusão:</strong> Você vai precisar injetar 10 pacotões (mols) de moléculas de Nitrogênio lá dentro para atingir as exigências de tamanho, temperatura e pressão do trator."
  },
  {
    "id": "q2-2-5",
    "text": "<strong>Magia das CNTP: O Volume Molar Universal.</strong><br/><br/>Amadeo Avogadro descobriu um 'hack' na natureza. Se qualquer gás ideal estiver nas CNTP (0 ºC e 1 atm), exatamente 1 mol desse gás vai ocupar 22,4 Litros de espaço. Suponha que você tenha um cilindro gigante contendo 5 mols de Gás Oxigênio (O₂) estacionado nessas exatas condições (CNTP). Qual é o volume desse cilindro?",
    "context": "💡 <strong>Contexto Prático:</strong> As CNTP (Condições Normais de Temperatura e Pressão) são um atalho maravilhoso. Você não precisa usar a fórmula PV=nRT inteira. É só usar a regra de três do '22,4 L'.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se 1 mol = 22,4 Litros, então 5 mols = ... ? Só multiplicar!",
    "options": [
      {
        "id": "a",
        "text": "22,4 Litros."
      },
      {
        "id": "b",
        "text": "44,8 Litros."
      },
      {
        "id": "c",
        "text": "112 Litros.",
        "correct": true
      },
      {
        "id": "d",
        "text": "224 Litros."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. O atalho das CNTP:</strong> Sempre que a prova falar 'CNTP', lembre-se do número mágico: <mark>1 mol = 22,4 Litros</mark>.<br/><br/><strong>2. Regra de Três Rápida:</strong><br/>1 mol --------- 22,4 L<br/>5 mols -------- X<br/>X = 5 \\cdot 22,4<br/>X = <mark>112 Litros</mark>.<br/><br/><strong>Conclusão:</strong> Você tem um cilindro grandão de 112 Litros. Não importa se é oxigênio, nitrogênio ou hélio. Sendo gás ideal e estando na CNTP, a regra matemática do espaço é cravada!"
  },
  {
    "id": "q2-2-6",
    "text": "<strong>Mergulhando Fundo: A Lei Geral dos Gases.</strong><br/><br/>Uma bolha de ar de 10 mL é solta por um mergulhador a uma certa profundidade, onde a temperatura da água é 280 K e a pressão é de 3 atm. Quando essa bolha chega à superfície, a temperatura subiu para 300 K e a pressão caiu para 1 atm (nível do mar). Usando a Equação Geral dos Gases ($P_1V_1/T_1 = P_2V_2/T_2$), qual será o novo volume dessa bolha na superfície?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a fórmula 'mãe'. Você usa ela quando as três coisas mudam ao mesmo tempo: A bolha foi para um lugar mais frouxo (menos pressão) e mais quente (mais temperatura). As duas coisas fazem ela inchar!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Substitua os dados iniciais de um lado, e os finais do outro.<br/>(3 * 10) / 280 = (1 * V2) / 300. Isole o V2!",
    "options": [
      {
        "id": "a",
        "text": "10 mL."
      },
      {
        "id": "b",
        "text": "32,14 mL.",
        "correct": true
      },
      {
        "id": "c",
        "text": "50,5 mL."
      },
      {
        "id": "d",
        "text": "300 mL."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Fórmula Completa:</strong> Quando nada é constante, joga tudo no liquidificador da Equação Geral: <mark>P1·V1 / T1 = P2·V2 / T2</mark>.<br/><br/><strong>2. Substituindo:</strong><br/>• Antes (Fundo do mar): P=3, V=10, T=280<br/>• Depois (Superfície): P=1, V=?, T=300<br/><br/><strong>3. A Matemática:</strong><br/>(3 \\cdot 10) / 280 = (1 \\cdot V_2) / 300<br/>30 / 280 = V_2 / 300<br/>V_2 = (30 \\cdot 300) / 280<br/>V_2 = 9000 / 280 = <mark>32,14 mL</mark>.<br/><br/>A bolha ficou mais de 3 vezes maior ao subir! É o perigo da expansão pulmonar no mergulho."
  },
  {
    "id": "q2-2-7",
    "text": "<strong>A Conta do Mol: Transformando Gramas em Gás.</strong><br/><br/>Você tem um balão contendo 8 gramas de gás Hélio (He). Olhando na tabela periódica, você descobre que a Massa Molar do Hélio é 4 g/mol (ou seja, 1 mol pesa 4 gramas). Se esse balão estiver nas famosas CNTP, qual será o volume total ocupado por ele?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é uma questão clássica do ENEM de juntar duas matérias. Primeiro você traduz os 'gramas' em 'mols'. Depois, você usa a regra dos 22,4L da CNTP.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se cada 4 gramas equivale a 1 mol, quantos mols você tem em 8 gramas? Achou os mols? Agora multiplique por 22,4 L.",
    "options": [
      {
        "id": "a",
        "text": "11,2 L."
      },
      {
        "id": "b",
        "text": "22,4 L."
      },
      {
        "id": "c",
        "text": "44,8 L.",
        "correct": true
      },
      {
        "id": "d",
        "text": "89,6 L."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Passo 1: Descobrir o número de mols (n)</strong><br/>Se a massa molar do Hélio é 4g/mol, quer dizer que cada 'pacote' de 1 mol pesa 4 gramas. Você tem 8 gramas.<br/>n = massa / Massa Molar<br/>n = 8 / 4 = <mark>2 mols de gás Hélio</mark>.<br/><br/><strong>2. Passo 2: Usar o atalho da CNTP</strong><br/>Sabemos que 1 mol ocupa 22,4 L.<br/>Como temos 2 mols: 2 \\cdot 22,4 L = <mark>44,8 Litros</mark> de volume!<br/><br/>Você acabou de realizar um cálculo de estequiometria gasosa de alto nível!"
  },
  {
    "id": "q2-2-8",
    "text": "<strong>Mistura de Gases: A Pressão Parcial de Dalton.</strong><br/><br/>Você tem um tanque de mergulho fechado. Nele, há uma mistura de dois gases: Oxigênio (O₂) e Nitrogênio (N₂). Um medidor diz que a Pressão Total dentro do tanque é de 10 atm. Um químico analisa a mistura e diz que há exatos 2 mols de O₂ e 8 mols de N₂ lá dentro. Qual é a 'Pressão Parcial' (a força que apenas ele faz sozinho na parede) exercida SÓ pelo gás Oxigênio?",
    "context": "💡 <strong>Contexto Prático:</strong> A Lei de Dalton é bem justa. Se você representa 20% da quantidade de moléculas do tanque, você vai ser responsável por exatamente 20% da pressão que o tanque sofre.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Qual o total de mols no tanque? 2 + 8 = 10 mols. O Oxigênio tem 2 mols de um total de 10. Qual é a porcentagem dele? Tire essa porcentagem da Pressão Total (10 atm).",
    "options": [
      {
        "id": "a",
        "text": "2 atm.",
        "correct": true
      },
      {
        "id": "b",
        "text": "5 atm."
      },
      {
        "id": "c",
        "text": "8 atm."
      },
      {
        "id": "d",
        "text": "10 atm."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. Fração Molar (A fatia do bolo):</strong> O tanque tem 10 mols no total (2 do Oxigênio + 8 do Nitrogênio). O oxigênio representa 2/10 da mistura, ou seja, <mark>20% de todas as moléculas</mark>.<br/><br/><strong>2. Lei das Pressões Parciais (Dalton):</strong> A pressão que um gás faz é proporcional à quantidade de moléculas dele. Se o Oxigênio é 20% do povo lá dentro, ele faz 20% da força.<br/><br/><strong>3. A Conta Final:</strong> A Pressão Total do tanque é 10 atm. 20% de 10 atm = <mark>2 atm</mark>.<br/>(E o Nitrogênio faz os 8 atm restantes. Juntos, formam os 10 atm do medidor!)."
  },
  {
    "id": "q2-2-9",
    "text": "<strong>Balão de Ar Quente: O Princípio da Densidade.</strong><br/><br/>Para um balão de ar quente subir, o piloto liga um maçarico gigante que esquenta muito o ar dentro do balão (Transformação Isobárica). Ao esquentar as moléculas do ar, elas ficam mais agitadas e se afastam umas das outras, aumentando o Volume. Pela fórmula da densidade ($d = m / V$), por que o aumento do volume faz o balão flutuar em direção ao céu?",
    "context": "💡 <strong>Contexto Prático:</strong> Arquimedes prova que o 'mais leve' (menos denso) sobe e o 'mais pesado' (mais denso) desce. A massa de ar dentro do balão não muda, mas ela se espalha num espaço muito maior.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Na fórmula $d = m / V$, a Densidade e o Volume são INVERSAMENTE proporcionais (um tá em cima, o outro divide embaixo). Se o volume aumenta muito, a densidade...",
    "options": [
      {
        "id": "a",
        "text": "Aumenta, tornando o balão mais pesado que a gravidade."
      },
      {
        "id": "b",
        "text": "Diminui. O balão fica com uma densidade menor que o ar frio ao seu redor, sendo empurrado para cima pelo empuxo.",
        "correct": true
      },
      {
        "id": "c",
        "text": "A densidade não muda, o balão voa apenas pela força do vento do maçarico."
      },
      {
        "id": "d",
        "text": "O calor queima a massa do ar, deixando o balão vazio no vácuo."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Física da Expansão:</strong> Quando o maçarico esquenta o ar (aumenta T), o ar se expande (aumenta V). As moléculas ficam distantes umas das outras. Uma grande parte do ar 'espirra' para fora do buraco do balão.<br/><br/><strong>2. A Lógica da Densidade:</strong> Se a massa continuou parecida, mas o espaço (Volume) ficou enorme, a divisão ($m / V$) dá um número pequeno. O ar quente fica <mark>menos denso</mark> ('mais leve') que o ar frio da rua.<br/><br/><strong>3. O Voo:</strong> Tudo na natureza que é menos denso, flutua sobre o mais denso. O ar denso e frio da atmosfera 'escorrega' para baixo do balão, empurrando ele para cima e fazendo o passeio turístico acontecer!"
  },
  {
    "id": "q2-2-10",
    "text": "<strong>Difusão de Gases: A Corrida do Perfume.</strong><br/><br/>Alguém abre um frasco de perfume num canto da sala. Segundos depois, quem está do outro lado sente o cheiro. Esse é o fenômeno da Efusão/Difusão dos gases (Eles se misturam e se espalham sozinhos). Pela Lei de Graham, um gás com moléculas 'leves' (baixa massa molar) viaja mais rápido que um gás com moléculas 'pesadas'. Se soltarmos ao mesmo tempo Gás Hidrogênio (H₂, Massa 2 g/mol) e Gás Carbônico (CO₂, Massa 44 g/mol), quem vai chegar primeiro ao outro lado da sala?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagina uma corrida entre um atleta magrinho e veloz, e uma pessoa carregando uma mochila de 40 quilos. A lei dos gases funciona igual.",
    "hint": "⚠️ <strong>Dica rápida:</strong> A velocidade de difusão é o inverso do peso. Quanto mais pesado for o gás (Massa Molar maior), mais devagar ele anda.",
    "options": [
      {
        "id": "a",
        "text": "O Gás Carbônico (CO₂), pois sua massa maior lhe dá mais impulso."
      },
      {
        "id": "b",
        "text": "O Gás Hidrogênio (H₂), pois sendo muito mais leve (Massa 2), suas moléculas atingem velocidades muito maiores na mesma temperatura.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Ambos chegarão juntos, pois estão no mesmo ambiente."
      },
      {
        "id": "d",
        "text": "Nenhum dos dois, pois gases não andam sem vento."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Lei de Graham:</strong> A matemática diz que a velocidade de efusão e difusão de um gás é <mark>inversamente proporcional à raiz quadrada da sua massa molar</mark>. Em português claro: quem é gordinho corre mais devagar.<br/><br/><strong>2. A Corrida Atômica:</strong><br/>• O Gás Hidrogênio ($H_2$) pesa apenas 2 gramas por mol. É um peso pena hiperativo!<br/>• O Gás Carbônico ($CO_2$) pesa 44 gramas por mol. É um peso pesado bem mais lento.<br/><br/><strong>Conclusão:</strong> O Hidrogênio vai chegar do outro lado da sala voando muito antes do $CO_2$ conseguir sair do lugar!"
  },
  {
    "id": "q2-2-11",
    "text": "<strong>O Enigma Isocórico: A Garrafa Pet no Congelador.</strong><br/><br/>Você deixa uma garrafa PET vazia e tampada dentro do congelador por algumas horas. O ar dentro da garrafa vai esfriar drasticamente de 300K para 250K. Considere que a garrafa de plástico duro segure perfeitamente o seu volume sem murchar. Se a pressão inicial dentro da garrafa fechada era de 1,2 atm, qual será a nova pressão quando a garrafa ficar gelada?",
    "context": "💡 <strong>Contexto Prático:</strong> A mesma lógica do pneu no sol, mas agora com o frio! Volume está preso. A Temperatura caiu. O que as moléculas fazem quando ficam com frio? Ficam paradinhas.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Use a relação direta de Gay-Lussac: (P1 / T1) = (P2 / T2). <br/>(1,2 / 300) = (P2 / 250). Multiplique cruzado e ache a Pressão 2!",
    "options": [
      {
        "id": "a",
        "text": "1,0 atm.",
        "correct": true
      },
      {
        "id": "b",
        "text": "1,2 atm."
      },
      {
        "id": "c",
        "text": "1,5 atm."
      },
      {
        "id": "d",
        "text": "2,0 atm."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. A Dinâmica do Frio:</strong> Se a Temperatura cai, as moléculas perdem energia cinética (velocidade). Como elas andam devagar, elas dão menos 'trombadas' nas paredes da garrafa. Resultado: a Pressão deve CAIR.<br/><br/><strong>2. A Equação:</strong><br/>$P_1 / T_1 = P_2 / T_2$<br/>$1,2 / 300 = P_2 / 250$<br/><br/><strong>3. Matemática Básica:</strong><br/>Multiplicando cruzado: $300 \\cdot P_2 = 1,2 \\cdot 250$<br/>$300 \\cdot P_2 = 300$<br/>$P_2 = 300 / 300 = \\mark{1,0 atm}$.<br/><br/>A pressão caiu exato para a pressão atmosférica normal. Se você tirar a garrafa PET do congelador para a rua quente, a pressão sobe de novo e faz um 'Tlec' sonoro expandindo o plástico!"
  },
  {
    "id": "q2-2-12",
    "text": "<strong>Cuidado com a Unidade: O Volume do Clapeyron.</strong><br/><br/>Um aluno quer usar a fórmula PV=nRT para calcular o número de mols de um gás. Ele anotou os dados de um experimento: Pressão = 2 atm, Temperatura = 300 K, Volume = 500 mL, Constante R = 0,082 (atm.L/mol.K). Ele joga os dados direto na fórmula: $2 \\cdot 500 = n \\cdot 0,082 \\cdot 300$. O resultado deu completamente errado. Qual erro de unidade no Volume o aluno cometeu que arruinou a conta?",
    "context": "💡 <strong>Contexto Prático:</strong> As equações da física e química são chatinhas com as unidades de medida. Você tem que respeitar a regra que a constante 'R' (0,082) exige. Olhe o que está escrito do lado do R: atm · L / mol · K.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O R usa Litros (L). O aluno usou mililitros (mL). Como você transforma 500 mL em Litros para colocar na fórmula certa?",
    "options": [
      {
        "id": "a",
        "text": "Ele deveria ter usado o Volume ao quadrado."
      },
      {
        "id": "b",
        "text": "Ele deveria ter convertido os 500 mL para Litros (0,5 L), pois a constante R (0,082) trabalha estritamente com Litros.",
        "correct": true
      },
      {
        "id": "c",
        "text": "A unidade de volume estava certa, o erro foi não usar a temperatura em Celsius."
      },
      {
        "id": "d",
        "text": "Ele deveria ter convertido os mL para gramas."
      }
    ],
    "explanation": "<strong>Feedback Detalhado:</strong><br/><br/><strong>1. O Dono da Bola (Constante R):</strong> A constante universal dos gases $R = 0,082$ manda no jogo. Ela avisa: 'Se for me usar, a Pressão tem que estar em atm, o Volume tem que estar em LITROS e a Temperatura em Kelvin'.<br/><br/><strong>2. A Armadilha do mL:</strong> O volume do laboratório estava em mL (500 mL). Para passar para Litros, você deve dividir por 1000. O correto seria usar <mark>0,5 Litros</mark>.<br/><br/><strong>3. A Conta Certa seria:</strong><br/>$2 \\cdot 0,5 = n \\cdot 0,082 \\cdot 300$<br/>$1 = n \\cdot 24,6$<br/>$n = 0,04 mols$.<br/>Como o aluno jogou '500' na fórmula, ele achou que tinha um botijão de 40 mols na mão. Erro clássico que destrói a nota no ENEM!"
  }
] },
        { id: "p2-3", title: "Fase 3: Desafio Intermediário", description: "Aumentando a complexidade.", locked: false, questions: [
  {
    "id": "q2-3-1",
    "text": "<strong>A Pegadinha do Termômetro.</strong><br/><br/>No laboratório da escola, um balão flexível de 5 Litros está a uma temperatura de 27 ºC. O professor manda o aluno aquecer o balão até o termômetro bater 54 ºC. O aluno anota no caderno: <em>'A temperatura dobrou (de 27 para 54), logo o volume vai dobrar de 5 para 10 Litros'</em>. O professor dá zero para ele. Qual foi o erro fatal do aluno e qual o volume real aproximado que o balão atingiu?",
    "context": "💡 <strong>Contexto Prático:</strong> A natureza não obedece à escala Celsius. Celsius é só uma invenção baseada na água. A energia real das moléculas é medida em Kelvin.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Converta as temperaturas para Kelvin somando 273. Veja se a energia real (em Kelvin) realmente dobrou.",
    "options": [
      {
        "id": "a",
        "text": "O volume não muda se a pressão não mudar."
      },
      {
        "id": "b",
        "text": "Ele errou porque a temperatura dobrou, então o volume deveria cair pela metade (2,5 L)."
      },
      {
        "id": "c",
        "text": "O aluno estava certo, o professor que errou a conta."
      },
      {
        "id": "d",
        "text": "Ele esqueceu de usar Kelvin. A temperatura foi de 300K para 327K (não dobrou). O volume foi para apenas 5,45 Litros.",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> Sempre some 273! $T_1 = 27 + 273 = 300 K$. $T_2 = 54 + 273 = 327 K$. Usando $V_1/T_1 = V_2/T_2$, temos $5/300 = V_2/327$, o que dá 5,45 L.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você esqueceu da Lei de Charles. Se esquenta, o gás expande sim!<br/>• <strong>Se marcou B:</strong> Você confundiu com a Lei de Boyle. Temperatura e Volume são DIRETOS (um sobe, o outro sobe), e não inversos.<br/>• <strong>Se marcou C:</strong> Você caiu na pegadinha clássica de fazer conta usando a escala Celsius. Nunca faça isso com gases!"
  },
  {
    "id": "q2-3-2",
    "text": "<strong>O Balão Assassino e o Hélio.</strong><br/><br/>O ar que respiramos pesa cerca de 29 g/mol. Se você encher um balão com gás Hélio (He, Massa = 4 g/mol), ele voa lindamente para o teto. Mas se você encher o balão com gás Hexafluoreto de Enxofre (SF₆, Massa = 146 g/mol) e soltar, ele cai igual uma pedra pesada no chão. O que explica fisicamente balões com gases diferentes terem comportamentos tão opostos no mesmo ambiente?",
    "context": "💡 <strong>Contexto Prático:</strong> O Princípio de Arquimedes (Empuxo) funciona no ar! Coisas menos densas que o ar 'boiam' no céu. Coisas mais densas que o ar 'afundam' no chão.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Quem pesa 4 é mais leve que o ar (29). Quem pesa 146 é muito mais pesado que o ar. Isso afeta diretamente a densidade do balão.",
    "options": [
      {
        "id": "a",
        "text": "O Hélio voa porque é um gás nobre e repele a gravidade. O SF₆ não é nobre, logo é atraído."
      },
      {
        "id": "b",
        "text": "O Hélio possui densidade muito menor que a do ar, sofrendo empuxo para cima. O SF₆ tem densidade muito maior que a do ar, afundando.",
        "correct": true
      },
      {
        "id": "c",
        "text": "O SF₆ destrói o balão por dentro, fazendo o ar vazar e o balão cair."
      },
      {
        "id": "d",
        "text": "O Hélio reage com o teto da sala gerando atração eletrostática."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> É pura física de Densidade. Se a massa molar do gás é menor que a média do ar (29), ele é menos denso e sobe. Se é maior, ele é denso e cai.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou D:</strong> Você inventou propriedades 'mágicas' para os gases nobres. Eles não anulam a gravidade nem têm magnetismo especial, são apenas muito leves.<br/>• <strong>Se marcou C:</strong> Você supôs um furo no balão, mas o enunciado não diz isso. Na química, não crie situações que não estão no texto!"
  },
  {
    "id": "q2-3-3",
    "text": "<strong>Mistura de Gases no Cilindro de Mergulho (Lei de Dalton).</strong><br/><br/>Um cilindro de mergulho possui 10 mols de gás no total e a pressão medida nele é de 20 atm. Um técnico descobre que lá dentro existem 2 mols de Oxigênio (O₂) e 8 mols de Nitrogênio (N₂). Pela Lei das Pressões Parciais (Dalton), a pressão que SÓ o gás oxigênio está fazendo contra as paredes do cilindro é de:",
    "context": "💡 <strong>Contexto Prático:</strong> A pressão é dividida de forma justa! Se você representa 20% das moléculas lá dentro, você faz 20% do esforço da pressão.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O oxigênio é 2 mols num total de 10. Qual a porcentagem dele? (2 de 10 é 20%). Calcule 20% da pressão total de 20 atm.",
    "options": [
      {
        "id": "a",
        "text": "2 atm."
      },
      {
        "id": "b",
        "text": "4 atm.",
        "correct": true
      },
      {
        "id": "c",
        "text": "10 atm."
      },
      {
        "id": "d",
        "text": "20 atm."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> A Fração Molar do $O_2$ é $2/10 = 0,2$ (ou 20%). A pressão total é 20 atm. Logo, a pressão parcial é $20% \\times 20 = \\mark{4 atm}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que a pressão parcial é igual ao número de mols (2 mols = 2 atm). Isso é uma coincidência que só funciona se a pressão total fosse 10. Aqui ela é 20!<br/>• <strong>Se marcou C:</strong> Você dividiu a pressão total no meio (10 pra cada). A natureza não divide igual se as quantidades não forem iguais.<br/>• <strong>Se marcou D:</strong> Você marcou a pressão Total do tanque, e a questão pediu a Parcial do Oxigênio."
  },
  {
    "id": "q2-3-4",
    "text": "<strong>Quem Chega Primeiro? A Corrida dos Gases (Lei de Graham).</strong><br/><br/>No meio de uma quadra poliesportiva, um professor abre dois potes de gás ao mesmo tempo: um de Gás Carbônico (CO₂, Massa Molar = 44 g/mol) e um de Amônia (NH₃, Massa Molar = 17 g/mol). Alunos nas arquibancadas apostam qual cheiro chegará neles primeiro. Fisicamente, qual gás vencerá essa corrida de difusão e por quê?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagine uma corrida entre um maratonista fininho e levinho, e um homem carregando uma mochila de pedras. Quem tem mais facilidade para se espalhar rápido pelo ar?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Quanto menor a massa da molécula, maior a sua velocidade de difusão (velocidade de voo pelo ar).",
    "options": [
      {
        "id": "a",
        "text": "O CO₂, pois ele é mais pesado e o peso gera mais força para viajar pelo ar."
      },
      {
        "id": "b",
        "text": "Chegarão exatamente juntos, pois a velocidade do gás só depende da temperatura, não da massa."
      },
      {
        "id": "c",
        "text": "A Amônia (NH₃), pois tem massa molar menor (17), o que significa que suas moléculas se movem muito mais rápido.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Nenhum gás viaja sem que haja vento no local."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Pela Lei de Graham, a velocidade é inversamente proporcional à raiz da massa. O mais leve (17) corre mais que o mais pesado (44). A Amônia ganha de lavada.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você confundiu 'peso' com 'impulso'. Na escala atômica, ser pesado te deixa muito mais lento (menor energia cinética a uma mesma temperatura).<br/>• <strong>Se marcou B:</strong> Você esqueceu que, embora a temperatura dê a mesma 'energia' pros dois, usar essa energia num corpo leve gera mais velocidade ($E = mv^2/2$).<br/>• <strong>Se marcou D:</strong> Gás faz 'difusão' sozinho, ele não precisa de vento, o choque entre as moléculas já as espalha!"
  },
  {
    "id": "q2-3-5",
    "text": "<strong>A Bexiga no Avião (Volume e Pressão).</strong><br/><br/>Você enche uma bexiga pequena e leva dentro do avião. Quando o avião decola e chega a 10.000 metros de altitude, a cabine sofre uma leve despressurização (a pressão do ar lá dentro fica menor do que a pressão no chão). Considerando a temperatura constante, o que você vai ver acontecer com a sua bexiga no meio do voo?",
    "context": "💡 <strong>Contexto Prático:</strong> A pressão de fora age como uma mão apertando a bexiga. Se a pressão do avião diminuiu, a 'mão' soltou um pouco a bexiga. O que o ar dentro dela faz?",
    "hint": "⚠️ <strong>Dica rápida:</strong> P e V são inversamente proporcionais (Lei de Boyle). Se a Pressão externa CAIU, o Volume da bexiga vai...",
    "options": [
      {
        "id": "a",
        "text": "A bexiga murcha, pois a falta de pressão 'chupa' o ar de dentro dela."
      },
      {
        "id": "b",
        "text": "A bexiga incha (aumenta o volume), pois com menos pressão fora espremendo, o ar de dentro consegue se expandir.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Nada acontece, o volume da bexiga é fixo como o de um pneu."
      },
      {
        "id": "d",
        "text": "A bexiga congela instantaneamente."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Lei de Boyle ($P_1V_1 = P_2V_2$). Se a pressão CAI, o volume AUMENTA. É por isso que o saquinho de amendoim do avião parece que vai estourar quando você está no alto!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que pressão age como um aspirador de pó. Pressão não chupa, pressão apenas 'aperta'. Se para de apertar, o gás cresce.<br/>• <strong>Se marcou C:</strong> Bexiga de látex é flexível (isobárica), ela não é dura (isocórica) como um pneu de carro ou panela de pressão."
  },
  {
    "id": "q2-3-6",
    "text": "<strong>O Enigma Molar das CNTP.</strong><br/><br/>A prova do vestibular diz que um recipiente possui Gás Cloro (Cl₂) puro e está nas CNTP (0ºC e 1 atm). O pesquisador diz que o volume desse recipiente é de 44,8 Litros. Como você sabe a Regra Mágica das CNTP, quantos mols exatos de Cl₂ existem presos lá dentro?",
    "context": "💡 <strong>Contexto Prático:</strong> Lembre do 'cheat code' da química: Nas CNTP, 1 mol de qualquer gás perfeito OBRIGATORIAMENTE ocupa 22,4 Litros.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se 1 pacote de gás (mol) ocupa 22,4 L. Quantos pacotes você precisa ter para encher um espaço de 44,8 L?",
    "options": [
      {
        "id": "a",
        "text": "1 mol."
      },
      {
        "id": "b",
        "text": "2 mols.",
        "correct": true
      },
      {
        "id": "c",
        "text": "0,5 mol."
      },
      {
        "id": "d",
        "text": "4 mols."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Nas CNTP, a proporção é fixa. $1 \\text{ mol} = 22,4 \\text{ L}$. Como o volume é $44,8 \\text{ L}$ (que é exatamente o dobro de 22,4), significa que você tem exatamente $\\mark{2 \\text{ mols}}$ ali dentro.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você lembrou da regra de 22,4L, mas esqueceu de ler que a questão deu 44,8L no tanque.<br/>• <strong>Se marcou C:</strong> Você dividiu ao contrário. Se o volume é maior que 22,4L, você tem MAIS que 1 mol, e não menos (0,5).<br/>• <strong>Se marcou D:</strong> Você multiplicou tudo por 2 sem pensar na lógica da regra de três!"
  },
  {
    "id": "q2-3-7",
    "text": "<strong>A Guerra dos Ideais: Como deixar um gás Perfeito.</strong><br/><br/>A fórmula maravilhosa PV=nRT foi feita para um 'Gás Ideal'. No gás ideal, as moléculas são pontinhos que NÃO se atraem e NÃO grudam umas nas outras. Na vida real, se você não tomar cuidado, o gás começa a grudar e vira líquido (condensa). Se você é um cientista e quer obrigar um gás normal a agir como um 'Gás Ideal', o que você faz com a Pressão e a Temperatura da sala?",
    "context": "💡 <strong>Contexto Prático:</strong> Para não se atraírem (virarem líquido), elas não podem chegar perto (precisam de muito espaço = Baixa Pressão) e precisam correr rápido como loucas (Alta energia = Alta Temperatura).",
    "hint": "⚠️ <strong>Dica rápida:</strong> Muito calor (pra agitar) e pouca pressão (para dar espaço e não apertar).",
    "options": [
      {
        "id": "a",
        "text": "Alta Pressão e Baixa Temperatura."
      },
      {
        "id": "b",
        "text": "Alta Pressão e Alta Temperatura."
      },
      {
        "id": "c",
        "text": "Baixa Pressão e Baixa Temperatura."
      },
      {
        "id": "d",
        "text": "Baixa Pressão e Alta Temperatura.",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> Para afastar o gás do risco de virar líquido, você TEM que esquentar (Alta Temperatura dá energia cinética para elas fugirem umas das outras) e TEM que tirar o peso de cima delas (Baixa Pressão aumenta o volume da sala).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você marcou exatamente como se faz para transformar gás em Líquido (Condensação/Liquefação)! Apertar e Esfriar faz o gás deixar de ser ideal.<br/>• <strong>Se marcou B ou C:</strong> Você acertou apenas metade do caminho. O 'combo' certo para a idealidade é liberar (Baixa P) e agitar (Alta T)."
  },
  {
    "id": "q2-3-8",
    "text": "<strong>Lendo Gráficos: A Curva Isoterma.</strong><br/><br/>Em uma prova, aparece um gráfico onde o eixo Vertical é a Pressão (P) e o eixo Horizontal é o Volume (V). A linha traçada não é uma linha reta, mas sim uma curva elegante que desce 'escorregando' em formato de hipérbole (quando P dobra, V cai pela metade). Essa curva é clássica de experimentos onde UMA coisa da natureza não muda. Que grandeza está constante e como se chama essa curva?",
    "context": "💡 <strong>Contexto Prático:</strong> Pressão e Volume variando loucamente, um sendo o inverso do outro... Isso obedece à Lei de Boyle. Falta só a grandeza que ficou trancada para o experimento dar certo.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se P e V estão livres variando na tela, quem ficou bloqueado foi o 'T'. 'Iso' significa igual. Qual das palavras tem 'Termo' (de temperatura)?",
    "options": [
      {
        "id": "a",
        "text": "A Pressão ficou constante. O nome é Curva Isobárica."
      },
      {
        "id": "b",
        "text": "A Temperatura ficou constante. O nome é Isoterma.",
        "correct": true
      },
      {
        "id": "c",
        "text": "O Volume ficou constante. O nome é Curva Isocórica."
      },
      {
        "id": "d",
        "text": "O Número de mols aumentou, gerando a curva Adiabática."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Se o gráfico é $P \\times V$, essas duas grandezas estão mudando. Logo, quem ficou parado foi a Temperatura ($T$). Experimento de temperatura fixa desenha uma curva chamada <mark>Isoterma</mark>.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> 'Iso' = igual, 'Baro' = pressão. Se a pressão fosse constante, o gráfico seria uma linha horizontal perfeitamente reta, não uma curva descendo!<br/>• <strong>Se marcou C:</strong> 'Iso' = igual, 'Córico' = volume. Se o volume fosse fixo, a linha seria uma parede vertical reta e reta!"
  },
  {
    "id": "q2-3-9",
    "text": "<strong>A Lei de Avogadro e os Dois Balões Iguais.</strong><br/><br/>Temos dois balões de aniversário. Ambos têm exatos 10 Litros, ambos estão a 25ºC e ambos estão a 1 atm de pressão. O Balão A está cheio de Gás Hidrogênio ($H_2$ - bem leve). O Balão B está cheio de Gás Carbônico ($CO_2$ - bem pesado). Se você pudesse contar O NÚMERO DE MOLÉCULAS lá dentro, o que Avogadro provaria para você?",
    "context": "💡 <strong>Contexto Prático:</strong> Avogadro diz que o Volume só depende da QUANTA GENTE tem na sala, e não de qual o peso das pessoas. Se as salas são iguais, o número de moradores tem que ser igual.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Volume igual, Pressão igual, Temperatura igual = Mesmíssima quantidade de moléculas (Mols). O peso do gás não muda a contagem!",
    "options": [
      {
        "id": "a",
        "text": "O Balão de Hidrogênio tem mais moléculas porque elas são menores e cabem mais."
      },
      {
        "id": "b",
        "text": "O Balão de CO₂ tem mais moléculas porque ele pesa mais."
      },
      {
        "id": "c",
        "text": "Ambos os balões têm exatamente o mesmo número de moléculas (mesmo número de mols).",
        "correct": true
      },
      {
        "id": "d",
        "text": "É impossível saber sem medir a constante R."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Essa é a bela Lei de Avogadro. Volumes iguais, sob mesma pressão e temperatura, contêm SEMPRE o mesmo número de moléculas (mols). Não importa se é gás pena ou peso pesado.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você foi traído pela lógica do 'tamanho'. Na fase gasosa, a distância entre as moléculas é TÃO absurdamente grande que o 'tamanho' do átomo é irrelevante para o volume final.<br/>• <strong>Se marcou B:</strong> Você confundiu Massa com Quantidade de Moléculas (mols). O balão de $CO_2$ PESA muito mais em gramas na balança, mas o <em>número</em> de moléculas lá dentro é idêntico."
  },
  {
    "id": "q2-3-10",
    "text": "<strong>A Subida Mortal: Barotrauma.</strong><br/><br/>Um mergulhador enche os pulmões de ar lá no fundo do mar (pressão de 4 atm) e prende a respiração. Ele entra em pânico e nada direto para a superfície (pressão de 1 atm) sem soltar o ar. O pulmão humano tem um volume máximo seguro de cerca de 6 Litros. Ignorando a mudança de temperatura, se ele prendeu 5 Litros de ar a 4 atm, o que a Lei de Boyle (Isotérmica) prevê que vai acontecer com esse ar quando ele chegar na superfície (1 atm)?",
    "context": "💡 <strong>Contexto Prático:</strong> Isso mata mergulhadores. P1·V1 = P2·V2. A pressão da água lá fora caiu 4 vezes (de 4 para 1). O que o volume preso dentro do peito do mergulhador vai tentar fazer para compensar?",
    "hint": "⚠️ <strong>Dica rápida:</strong> (4 atm) * (5 L) = (1 atm) * (Volume Final). Volume final = 20 L. O pulmão aguenta 6 L. O que acontece?",
    "options": [
      {
        "id": "a",
        "text": "O pulmão vai encolher, sufocando o mergulhador."
      },
      {
        "id": "b",
        "text": "Nada, o corpo humano anula as leis da física."
      },
      {
        "id": "c",
        "text": "A pressão da superfície vai dissolver o ar no sangue dele."
      },
      {
        "id": "d",
        "text": "O ar vai expandir violentamente para cerca de 20 Litros, causando o rompimento letal do pulmão (barotrauma).",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> Usando $P_1 \\times V_1 = P_2 \\times V_2$ -> $4 \\times 5 = 1 \\times V_2$ -> $V_2 = 20 \\text{ Litros}$. Como a pressão caiu, o ar tenta se espreguiçar para 20 Litros. Como o pulmão só aguenta 6 L, ele rasga por dentro.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você errou a Lei de Boyle! Quando a pressão DIMINUI (como ao subir para a superfície), o volume AUMENTA, e não encolhe.<br/>• <strong>Se marcou C:</strong> A dissolução de gases no sangue é a Doença Descompressiva (Nitrogênio no sangue), mas o fenômeno puramente volumétrico citado é o barotrauma."
  },
  {
    "id": "q2-3-11",
    "text": "<strong>Volume Molar Fora da CNTP.</strong><br/><br/>Você aprendeu que 1 mol = 22,4 Litros, MAS SÓ nas CNTP (0ºC e 1 atm). Na vida real, o clima no Brasil é em média 27ºC (300K) e 1 atm de pressão. Se você tiver 1 mol de Gás Carbônico na rua, num dia de sol, ele vai ocupar os 22,4 Litros da regra mágica?",
    "context": "💡 <strong>Contexto Prático:</strong> Cuidado com decorebas! A regra do 22,4L só funciona no 'frio da Antártida' (0ºC). Se o gás está a 27ºC, ele esquentou. Se esquentou, ele agitou. Se agitou...",
    "hint": "⚠️ <strong>Dica rápida:</strong> A temperatura aumentou de 273K (0ºC) para 300K (27ºC). Pela Lei de Charles, gás quente ocupa MAIS ou MENOS espaço?",
    "options": [
      {
        "id": "a",
        "text": "Sim, vai ocupar exatamente 22,4 L, pois a regra é absoluta."
      },
      {
        "id": "b",
        "text": "Não. Como a temperatura é maior (27ºC), o gás se expande, ocupando um volume MAIOR que 22,4 Litros (Cerca de 24,6 L).",
        "correct": true
      },
      {
        "id": "c",
        "text": "Não. O calor faz o gás encolher, ocupando MENOS que 22,4 Litros."
      },
      {
        "id": "d",
        "text": "O volume será nulo, pois acima de 0ºC o gás não existe perfeitamente."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Não decore números cegamente! 22,4 L é SÓ a 0ºC. Como a rua está a 27ºC (esquentou), a agitação das moléculas empurra o volume para além de 22,4L (no caso, $V = 1 \\cdot 0,082 \\cdot 300 / 1 = 24,6 \\text{ L}$).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você caiu na pegadinha da decoreba. A prova amou pegar quem só decora '22,4' e não lê as condições de temperatura.<br/>• <strong>Se marcou C:</strong> Você inverteu a física! Calor causa EXPANSÃO (aumento de volume), o frio é que causa CONTRAÇÃO (redução de volume)."
  },
  {
    "id": "q2-3-12",
    "text": "<strong>Achando a Temperatura Misteriosa (Clapeyron).</strong><br/><br/>Um extintor de incêndio contém $2 \\text{ mols}$ de Gás Carbônico ($CO_2$). Ele suporta uma pressão interna de $4 \\text{ atm}$ e tem um volume interno de exatos $8,2 \\text{ Litros}$. Dado que a constante R vale $0,082$, qual é a temperatura exata desse gás em Kelvin presa ali dentro? Lembre da fórmula: $P \\cdot V = n \\cdot R \\cdot T$.",
    "context": "💡 <strong>Contexto Prático:</strong> Questão direta de matemática. Se a banca te deu 4 números e a fórmula tem 5 variáveis, é só encaixar e isolar a letra T.",
    "hint": "⚠️ <strong>Dica rápida:</strong> $4 \\times 8,2 = 2 \\times 0,082 \\times T$. <br/>$32,8 = 0,164 \\times T$. <br/>Passe o 0,164 dividindo o 32,8. É matemática de boteco!",
    "options": [
      {
        "id": "a",
        "text": "100 K"
      },
      {
        "id": "b",
        "text": "200 K",
        "correct": true
      },
      {
        "id": "c",
        "text": "300 K"
      },
      {
        "id": "d",
        "text": "400 K"
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong><br/>$P\\cdot V = n\\cdot R\\cdot T$<br/>$4 \\cdot 8,2 = 2 \\cdot 0,082 \\cdot T$<br/>$32,8 = 0,164 \\cdot T$<br/>$T = 32,8 / 0,164 = \\mark{200 \\text{ Kelvin}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A, C ou D:</strong> O seu erro não foi em química, foi puramente algébrico na hora de dividir decimais! Uma dica: $32,8$ dividido por $0,164$ é o mesmo que $32800$ dividido por $164$. Faça com calma no rascunho!"
  }
] },
        { id: "p2-4", title: "Fase 4: Desafio Avançado", description: "Problemas complexos.", locked: false, questions: [
  {
    "id": "q2-4-1",
    "text": "<strong>Densidade de Gases: O Ar Frio vs Ar Quente.</strong><br/><br/>Em um dia de inverno na serra, você percebe que a fumaça da chaminé de uma casa sobe retinha para o céu, mas quando esfria muito de madrugada, ela costuma 'descer' e espalhar pelo chão da rua. Na química, a densidade de um gás perfeito é dada por $d = (P \\cdot M) / (R \\cdot T)$. Sabendo que a Pressão (P) na rua não muda e a fumaça é a mesma (Massa Molar M constante), por que o ar mais frio é sempre mais denso e tende a descer?",
    "context": "💡 <strong>Contexto Prático:</strong> Lembre que densidade e temperatura estão em lados opostos na fração da vida. Se a temperatura diminui (fica frio), as moléculas se juntam (menor volume). Muitas moléculas juntas num espaço menor deixam o gás mais 'pesado'.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Na fórmula $d = (P \\cdot M) / (R \\cdot T)$, o 'T' está dividindo lá embaixo. Se o 'T' diminui, o resultado da divisão (a densidade 'd') aumenta ou diminui?",
    "options": [
      {
        "id": "a",
        "text": "Porque o frio cria pontes de hidrogênio na fumaça, aumentando sua massa total."
      },
      {
        "id": "b",
        "text": "Porque a temperatura (T) é inversamente proporcional à densidade. Ao diminuir a temperatura, a agitação cai, as moléculas se agrupam (menor volume) e o gás se torna MAIS DENSO, afundando.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Porque o gás frio reage com o oxigênio e vira estado líquido imediatamente no ar."
      },
      {
        "id": "d",
        "text": "O ar frio é menos denso, ele desce porque é empurrado pelo vento quente."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Na fórmula, o $T$ está no denominador. Quando o $T$ (Temperatura) fica menor, o número final $d$ (Densidade) fica MAIOR. O ar frio é compacto, pesado e denso (por isso o ar-condicionado é instalado no alto, para o ar frio 'cair' no quarto).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você confundiu física de gases com ligações de água. O frio não 'cria' massa do nada.<br/>• <strong>Se marcou C:</strong> A neblina é água condensada, mas a fumaça do enunciado é gás carbônico e fuligem, eles não viram líquidos só com o frio da rua.<br/>• <strong>Se marcou D:</strong> Você inverteu! O ar frio é MAIS denso (pesado). O ar quente é que é menos denso e sobe."
  },
  {
    "id": "q2-4-2",
    "text": "<strong>Lei de Graham com Tempo: A Corrida de Obstáculos.</strong><br/><br/>Em uma tubulação industrial, houve um vazamento de Gás Hidrogênio ($H_2$, Massa Molar = 2 g/mol) que demorou exatos 10 segundos para atravessar o corredor e acionar o alarme. No dia seguinte, nas mesmas condições, vazou Gás Oxigênio ($O_2$, Massa Molar = 32 g/mol). A Lei de Graham diz que a velocidade é inversamente proporcional à <em>raiz quadrada</em> da massa. Como o $O_2$ é 16 vezes mais pesado que o $H_2$, quanto tempo o Oxigênio vai demorar para acionar o mesmo alarme?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é pura matemática de raciocínio! Se um carro é mais lento, ele gasta MAIS TEMPO. Mas a regra não é direta, tem uma raiz quadrada no meio do caminho da química.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Oxigênio é 16 vezes mais pesado. A raiz quadrada de 16 é 4. Logo, ele é 4 vezes mais lento. Se o Hidrogênio gastou 10 segundos, o Oxigênio vai gastar 4 vezes MAIS tempo. Quanto dá isso?",
    "options": [
      {
        "id": "a",
        "text": "160 segundos, pois a massa dita o tempo diretamente."
      },
      {
        "id": "b",
        "text": "10 segundos, pois todos os gases viajam na mesma velocidade."
      },
      {
        "id": "c",
        "text": "40 segundos. Como ele é 16 vezes mais pesado, sua velocidade é 4 vezes menor (raiz de 16). Logo, ele demora 4 vezes mais tempo.",
        "correct": true
      },
      {
        "id": "d",
        "text": "2,5 segundos, pois gases mais pesados têm mais 'impulso'."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Lembre-se: Raiz quadrada! $32 / 2 = 16$. A raiz quadrada de 16 é 4. Então o Oxigênio se move 4 vezes mais DEVAGAR. Se você é 4x mais lento e vai correr a mesma distância, seu tempo no relógio é 4x maior. $10 \\text{ seg} \\times 4 = \\mark{40 \\text{ segundos}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você caiu na pegadinha de multiplicar direto por 16! Esqueceu de tirar a raiz quadrada.<br/>• <strong>Se marcou B:</strong> Erro teórico grave. Gases de pesos diferentes NUNCA têm a mesma velocidade na mesma temperatura.<br/>• <strong>Se marcou D:</strong> Você inverteu a lógica. Gás pesado é lento e gasta MAIS tempo, não menos."
  },
  {
    "id": "q2-4-3",
    "text": "<strong>Dalton: Encontrando a Pressão Parcial Pela Conta.</strong><br/><br/>Um paciente está recebendo uma mistura anestésica contendo $1 \\text{ mol}$ de gás Halotano e $4 \\text{ mols}$ de Gás Oxigênio. O medidor do tanque marca uma Pressão Total de $15 \\text{ atm}$. Pela Lei de Dalton, para descobrir a pressão exercida SÓ pelo Halotano, você deve descobrir qual a porcentagem (Fração Molar) de Halotano no tanque. Qual a pressão parcial dele?",
    "context": "💡 <strong>Contexto Prático:</strong> A Fração Molar é só uma divisão de bolo. Pegue a sua fatia (seus mols) e divida pelo bolo inteiro (Total de mols). Depois multiplique esse valor pela pressão do cilindro.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Total de mols = $1 + 4 = 5$. O Halotano é 1 mol de um total de 5 ($1/5 = 0,2$ ou $20\\%$). Calcule $20\\%$ de $15 \\text{ atm}$.",
    "options": [
      {
        "id": "a",
        "text": "1 atm."
      },
      {
        "id": "b",
        "text": "3 atm.",
        "correct": true
      },
      {
        "id": "c",
        "text": "15 atm."
      },
      {
        "id": "d",
        "text": "12 atm."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> O tanque tem 5 mols no total. O Halotano é $1/5$ da mistura (20%). A pressão total é 15 atm. 20% de 15 é exatamente $\\mark{3 \\text{ atm}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você assumiu que a pressão parcial é igual ao número de mols soltos. Isso nunca funciona se o total não for de 1 atm!<br/>• <strong>Se marcou C:</strong> Você anotou a pressão Total, a questão pediu a Parcial do Halotano.<br/>• <strong>Se marcou D:</strong> Você calculou a pressão do Oxigênio ($4/5 = 80\\%$ de $15 = 12 \\text{ atm}$)! Leia sempre de qual gás a questão está falando."
  },
  {
    "id": "q2-4-4",
    "text": "<strong>Mistura de Gases e o Paradoxo do Volume.</strong><br/><br/>O professor pega dois cilindros idênticos e duros de 10 Litros. Em um, há Gás Hidrogênio ($H_2$). No outro, Gás Nitrogênio ($N_2$). Ele conecta os dois cilindros por um cano, abre a válvula e deixa os gases se misturarem até virarem uma coisa só (uma mistura homogênea). Após a mistura, qual é o VOLUME final que o gás $H_2$ sozinho ocupa dentro desse sistema?",
    "context": "💡 <strong>Contexto Prático:</strong> Gás é um povo muito espaçoso. Não importa com quem ele está dividido a casa, as moléculas dele vão passear por todos os cantos disponíveis que encontrarem.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Dois cilindros de 10 Litros conectados viram um 'super cilindro' de 20 Litros. O gás hidrogênio vai ficar num cantinho só ou vai passear por tudo?",
    "options": [
      {
        "id": "a",
        "text": "10 Litros, pois ele divide o espaço com o Nitrogênio."
      },
      {
        "id": "b",
        "text": "5 Litros, pois cada gás fica com metade do espaço."
      },
      {
        "id": "c",
        "text": "20 Litros. Todo gás se expande para ocupar TOTALMENTE o volume disponível do recipiente em que está preso.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Zero, pois os dois reagem e viram um líquido."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Na química de gases, Volume é o tamanho do pote inteiro! Se o pote final tem 20 Litros ($10+10$), as moléculas de $H_2$ estarão passeando e quicando por todos os $\\mark{20 \\text{ Litros}}$. E o $N_2$ também estará ocupando os mesmos 20 Litros ao mesmo tempo! Eles não marcam 'lote' no chão.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou B:</strong> Você tratou gás como se fosse água (líquido) ou tijolo (sólido). Líquidos não se misturam ocupando o mesmo espaço, mas os gases são feitos de $99,9\\%$ de puro VAZIO, então um gás passeia tranquilamente 'por dentro' do outro."
  },
  {
    "id": "q2-4-5",
    "text": "<strong>A Equação Secreta: $PV = (m/M)RT$.</strong><br/><br/>Um aluno esqueceu de pesar um botijão vazio, e agora só sabe que tem gás propano lá dentro. Ele quer descobrir a massa ($m$) em gramas do gás presa lá. Ele lembra que a fórmula $PV = nRT$ tem o 'n' (número de mols). Como o aluno consegue 'desdobrar' a letra 'n' para fazer a massa ($m$) em gramas aparecer na fórmula e ele conseguir fazer a conta?",
    "context": "💡 <strong>Contexto Prático:</strong> Número de mols ($n$) não é medido por nenhuma balança do mundo. A balança mede Massa ($m$). Para transformar mol em massa, a gente divide a massa total pela Massa Molar da Tabela ($M$).",
    "hint": "⚠️ <strong>Dica rápida:</strong> Pense na fórmula $n = m / M$ (número de mols é igual a massa dada dividida pela Massa Molar da tabela). Como eu jogo isso dentro do $PV=nRT$?",
    "options": [
      {
        "id": "a",
        "text": "Basta multiplicar $n$ por 1000, pois $1 \\text{ mol} = 1000 \\text{ gramas}$."
      },
      {
        "id": "b",
        "text": "Substituindo $n$ pela fórmula $m / M$ (massa do gás dividida pela Massa Molar). A equação vira $PV = (m/M) \\cdot R \\cdot T$.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Ele substitui o $R$ pela massa, ficando $PV = n \\cdot m \\cdot T$."
      },
      {
        "id": "d",
        "text": "Ele divide a Pressão pela massa molar."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Isso salva vidas no ENEM! O $n$ é sempre $m / M$ (Massa da balança / Massa da Tabela). Quando o exercício pedir massa em gramas e der Pressão e Temperatura, não precisa fazer duas contas. Jogue direto: $P \\cdot V = (m / M) \\cdot R \\cdot T$!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Mol NÃO pesa 1000 gramas sempre. Cada elemento pesa diferente. 1 mol de Hélio pesa 4g. 1 mol de Chumbo pesa 207g.<br/>• <strong>Se marcou C ou D:</strong> Você assassinou a álgebra! O 'R' é uma constante universal de física (0,082), você não pode tirar ele da fórmula nunca, e a pressão não se mistura com a massa dessa forma bizarra!"
  },
  {
    "id": "q2-4-6",
    "text": "<strong>A Realidade Bate à Porta: O Fator de Compressibilidade (Z).</strong><br/><br/>A vida inteira os professores dizem que gás perfeito é $PV = nRT$. Mas se você for trabalhar numa indústria que comprime gás a pressões assustadoras (tipo 500 atm), o gás começa a ignorar a fórmula. Os físicos criaram o 'Fator de Compressibilidade (Z)' para corrigir o erro da fórmula do Gás Ideal. Por que um Gás REAL desobedece a fórmula ideal quando é submetido a pressões monstruosas?",
    "context": "💡 <strong>Contexto Prático:</strong> Na escola, o 'Gás Ideal' é pontual (não tem tamanho) e suas moléculas não se atraem. Quando você espreme ele numa pressão gigante, as moléculas ficam tão perto umas das outras que essas duas regras quebram.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Espremeu demais? O volume de cada moleculazinha (que a gente fingia que era zero) começa a ocupar um espaço considerável no pote, e elas começam a se puxar (atração) virando líquido.",
    "options": [
      {
        "id": "a",
        "text": "Porque o gás explode, anulando as variáveis de cálculo."
      },
      {
        "id": "b",
        "text": "Porque a pressão transforma os nêutrons em elétrons, mudando a identidade da molécula."
      },
      {
        "id": "c",
        "text": "Porque sob alta pressão (muito espremido), o volume próprio das moléculas e as forças de atração entre elas deixam de ser insignificantes e começam a atrapalhar as contas ideais.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Porque o metal do cilindro reage com o gás a 500 atm."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> O Gás Ideal é uma 'mentira' didática onde o átomo não ocupa espaço e não sente atração. Numa pressão normal, eles estão tão longe que essa mentira funciona. Mas a 500 atm, eles estão colados! A atração (Forças de Van der Waals) fica forte, o volume das bolinhas em si 'rouba' espaço do pote, e o gás vira Gás Real, desviando feio da fórmula.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou D:</strong> Você fugiu para a química de explosões. Cilindros industriais suportam altas pressões rotineiramente sem explodir nem reagir quimicamente.<br/>• <strong>Se marcou B:</strong> Pressão não faz nêutron virar elétron, isso exigiria reações de física quântica e radioatividade nuclear pesada!"
  },
  {
    "id": "q2-4-7",
    "text": "<strong>Lendo Gráficos Nível Hard: A Reta Isobárica.</strong><br/><br/>Aparece na sua prova do vestibular um gráfico que é uma linha RETA que sobe da esquerda para a direita (diretamente proporcional). O eixo Vertical (Y) marca o Volume ($V$). O eixo Horizontal (X) marca a Temperatura ($T$). A Pressão ($P$) não aparece no gráfico. O que esse gráfico e essa RETA estão afirmando, e qual o nome da transformação?",
    "context": "💡 <strong>Contexto Prático:</strong> Pela Lei de Charles, se você esquentar um balão (aumentar T), ele vai inchar (aumentar V). Se T sobe, V sobe igual. Isso gera um gráfico de RETA.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Quem 'sumiu' do gráfico? A Pressão. Se a pressão não varia, como é o nome dessa transformação? Iso(Igual)...",
    "options": [
      {
        "id": "a",
        "text": "É uma Isoterma, pois o calor sobe reto."
      },
      {
        "id": "b",
        "text": "É uma Transformação Isocórica, com o volume parado."
      },
      {
        "id": "c",
        "text": "É uma Transformação Isobárica. A reta prova que, com Pressão constante, ao aumentar a Temperatura, o Volume aumenta na mesma proporção.",
        "correct": true
      },
      {
        "id": "d",
        "text": "É uma Adiabática, onde não entra nem sai calor."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Gráfico de reta entre V e T = Lei de Charles! Se a Pressão sumiu dos eixos, é porque a pressão é a CONSTANTE do experimento. 'Iso' (Igual) + 'Baro' (Pressão) = <mark>Isobárica</mark>.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Isoterma é Temperatura constante, o gráfico seria uma Curva entre P e V, e não uma reta subindo!<br/>• <strong>Se marcou B:</strong> Isocórica é Volume constante. Se o Volume fosse fixo, a linha do gráfico seria reta na HORIZONTAL e não subindo na diagonal.<br/>• <strong>Se marcou D:</strong> Adiabática (tipo spray de desodorante gelar) gera uma curva muito mais íngreme que a isoterma no gráfico PxV."
  },
  {
    "id": "q2-4-8",
    "text": "<strong>Efusão do Gás do Ovo Podre (Lei de Graham).</strong><br/><br/>Você e seu amigo estão num laboratório escolar. De um lado da sala rompe-se um frasco de Ácido Sulfídrico ($H_2S$ - cheiro de ovo podre, Massa Molar = 34). Do outro lado da sala (à mesma distância) rompe-se um frasco de Gás Metano ($CH_4$ - sem cheiro, Massa Molar = 16). O que chegará primeiro no seu nariz e fará você sair correndo da sala?",
    "context": "💡 <strong>Contexto Prático:</strong> Mais uma vez Graham salva! O gás mais 'leve' ganha a corrida. Efusão é o gás escapando por um buraco. Difusão é ele viajando pela sala. Em ambos, a velocidade dita quem chega antes.",
    "hint": "⚠️ <strong>Dica rápida:</strong> 34 contra 16. O Metano é mais de duas vezes mais leve que o ovo podre. Quem corre mais?",
    "options": [
      {
        "id": "a",
        "text": "O cheiro de ovo podre, pois o enxofre é mais reativo com o oxigênio da sala."
      },
      {
        "id": "b",
        "text": "Você não sentirá cheiro de nada, pois o Metano chegará primeiro (sendo mais leve, Massa 16), e ele não tem cheiro, camuflando o $H_2S$.",
        "correct": true
      },
      {
        "id": "c",
        "text": "O ovo podre, pois como tem maior massa molar (34), empurra o vento com mais força."
      },
      {
        "id": "d",
        "text": "Ambos chegarão juntos, anulando-se."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> O Metano ($CH_4$) tem Massa 16. O Ácido ($H_2S$) tem massa 34. O Metano é muito mais leve, então suas moléculas voam numa velocidade maior. O Metano atinge seu rosto primeiro, mas como ele é inodoro (sem cheiro), você não percebe. Segundos depois, o $H_2S$ atrasadão chega e você sente o fedor!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> A reatividade química não afeta a velocidade de viagem do gás pelo ar. Física é física.<br/>• <strong>Se marcou C:</strong> Pela milésima vez, na química de gases: Ser pesado = Ser lento. Gás não funciona como caminhão 'empurrando o ar'.<br/>• <strong>Se marcou D:</strong> Eles não se anulam, os gases se misturam mantendo cada um sua propriedade química individual!"
  },
  {
    "id": "q2-4-9",
    "text": "<strong>Provando a CNTP (Matemática Pura).</strong><br/><br/>Todos decoram que 'nas CNTP, 1 mol de gás ocupa 22,4 Litros'. Mas na prova dissertativa, o corretor pede para você PROVAR isso usando a Equação de Clapeyron ($PV = nRT$). Considere R = 0,082. O que exatamente você tem que substituir no P, no n e no T para o volume resultar em exatos 22,414 na sua calculadora?",
    "context": "💡 <strong>Contexto Prático:</strong> CNTP significa Condições Normais de Temperatura e Pressão. Quais são os 'números' dessa normalidade que foram convencionados no passado?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Normalidade em Química das antigas era: Nível do Mar (Pressão = 1 atm) e Ponto de Congelamento da Água (Temperatura = 0 ºC, que em Kelvin é 273).",
    "options": [
      {
        "id": "a",
        "text": "$P = 1$, $n = 1$, $T = 0$. (Multiplicar por zero anularia o volume, o que está errado)."
      },
      {
        "id": "b",
        "text": "$P = 0$, $n = 1$, $T = 273$."
      },
      {
        "id": "c",
        "text": "$P = 1 \\text{ atm}$, $n = 1 \\text{ mol}$, $T = 273 \\text{ K}$. Aplicando na conta: $1 \\cdot V = 1 \\cdot 0,082 \\cdot 273$. Isso gera os famosos $22,4 \\text{ Litros}$.",
        "correct": true
      },
      {
        "id": "d",
        "text": "$P = 100 \\text{ atm}$, $n = 22,4$, $T = 25 \\text{ ºC}$."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Perfeito! $PV = nRT$. Se $P=1$, $n=1$, $R=0,082$ e $T=273 \\text{ K}$, a conta inteira do lado direito dá $0,082 \\cdot 273 = 22,4146$. E do lado esquerdo o $1 \\cdot V = V$. Logo, $V = 22,4 \\text{ L}$. Está provado matematicamente!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Exatamente o aviso da alternativa! Se você usar $0$ ºC na fórmula $PV=nRT$, você zera o lado direito. O volume daria Zero! Nunca use Celsius.<br/>• <strong>Se marcou B:</strong> Se $P = 0$, seria vácuo. Se você colocar $0$ multiplicando o Volume, a matemática quebra.<br/>• <strong>Se marcou D:</strong> Você jogou números absurdos que pertencem a outras CNTPs de engenharia ($25$ ºC) e bagunçou tudo!"
  },
  {
    "id": "q2-4-10",
    "text": "<strong>Mistura de Gases Reativos (A Pegadinha).</strong><br/><br/>A Lei de Dalton ($P_{\\text{total}} = p_A + p_B + p_C$) diz que a pressão total de um botijão é apenas a soma das pressões parciais de cada gás lá dentro. Essa lei é maravilhosa e salva a vida do químico. Porém, há UMA regra de ouro que, se quebrada, faz a Lei de Dalton falhar miseravelmente. Qual é o pré-requisito obrigatório para aplicar a soma de Dalton numa mistura de gases?",
    "context": "💡 <strong>Contexto Prático:</strong> Se eu coloco 2 mols de um gás com 2 mols de outro gás, eu tenho 4 mols de gás quicando na parede (somando a pressão). Mas e se os dois gases tiverem ódio um do outro e se matarem (reagirem) virando um pó que cai no chão do pote?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Para a pressão ser só a 'soma' matemática, os gases não podem se misturar quimicamente. Eles precisam se ignorar lá dentro (serem inertes entre si).",
    "options": [
      {
        "id": "a",
        "text": "Eles não podem reagir quimicamente entre si. Se houver reação (ex: $NH_3$ reagindo com $HCl$ virando sólido), o número de moléculas gasosas some, a pressão despenca e a Lei de Dalton quebra.",
        "correct": true
      },
      {
        "id": "b",
        "text": "Eles precisam ter a mesma massa molar, caso contrário o gás pesado esmaga o leve."
      },
      {
        "id": "c",
        "text": "Eles precisam estar em estado líquido primeiro para depois evaporar juntos."
      },
      {
        "id": "d",
        "text": "A Lei de Dalton não tem regras, funciona para tudo."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> A Matemática de Misturas ($1 + 1 = 2$) só funciona se for mistura FÍSICA. Se você juntar dois gases que fazem reação química (ex: $N_2$ + $3 H_2 \\rightarrow 2 NH_3$), você colocou 4 mols no pote e vai sobrar SÓ 2 mols de produto. A pressão desaba! Dalton exige que a mistura não tenha reação!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> O peso dos gases é indiferente. $CO_2$ (pesado) e Hidrogênio (leve) se misturam e somam a pressão do mesmo jeito.<br/>• <strong>Se marcou C:</strong> Mudar de estado (condensar) inutiliza qualquer lei de Gás Ideal.<br/>• <strong>Se marcou D:</strong> Na química, toda Lei de gás ideal é mimada e tem várias restrições de uso!"
  },
  {
    "id": "q2-4-11",
    "text": "<strong>A Conta do Gás Real ($P \\cdot V / T$ é Constante).</strong><br/><br/>Uma amostra de Gás Carbônico ocupa $10 \\text{ L}$ sob pressão de $2 \\text{ atm}$ a uma temperatura de $300 \\text{ K}$. O pesquisador comprime o gás mudando o espaço para $5 \\text{ L}$ e, com o esforço, a temperatura do pote sobe para $600 \\text{ K}$. O pesquisador quer achar a nova pressão ($P_2$). Aplicando a fórmula $P_1 \\cdot V_1 / T_1 = P_2 \\cdot V_2 / T_2$, qual será a pressão absurda registrada na máquina?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a conta mais completa do vestibular. As 3 coisas mudaram de uma vez só! É só plugar os números de antes na esquerda, e os números de depois na direita.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Esquerda: $(2 \\cdot 10) / 300$. Direita: $(P_2 \\cdot 5) / 600$. <br/>Faça a conta: $20 / 300 = 5 \\cdot P_2 / 600$. <br/>Corta os zeros e isole o $P_2$!",
    "options": [
      {
        "id": "a",
        "text": "1 atm."
      },
      {
        "id": "b",
        "text": "4 atm."
      },
      {
        "id": "c",
        "text": "8 atm.",
        "correct": true
      },
      {
        "id": "d",
        "text": "12 atm."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>$P_1 \\cdot V_1 / T_1 = P_2 \\cdot V_2 / T_2$<br/>$(2 \\cdot 10) / 300 = (P_2 \\cdot 5) / 600$<br/>$20 / 300 = 5 \\cdot P_2 / 600$<br/>$600 \\cdot 20 = 300 \\cdot 5 \\cdot P_2$<br/>$12000 = 1500 \\cdot P_2$<br/>$P_2 = 12000 / 1500 = \\mark{8 \\text{ atm}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A, B ou D:</strong> Seu erro foi puro tropeço de matemática na hora de isolar o X da equação. Treine simplificar as frações! (Ex: o 600 debaixo da direita pode passar multiplicando na esquerda)."
  },
  {
    "id": "q2-4-12",
    "text": "<strong>O Custo da Massa: Qual gás enche mais?</strong><br/><br/>Você precisa de $22,4 \\text{ Litros}$ de gás (nas CNTP) para encher um balão decorativo gigantesco. Você vai à loja de química comprar gás por quilo. O vendedor te oferece Gás Nitrogênio ($N_2$, Massa 28g/mol), Gás Oxigênio ($O_2$, Massa 32g/mol) ou Gás Hélio (He, Massa 4g/mol). Qual desses gases vai sair mais 'barato' no peso da balança se todos preenchem os exatos 22,4 Litros de volume?",
    "context": "💡 <strong>Contexto Prático:</strong> Avogadro diz: 22,4L (1 mol) exige A MESMA quantidade de moléculas para qualquer gás. Mas na hora de pesar na balança de mercado (gramas), a molécula gordinha pesa mais.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Para ocupar 22,4 L, você precisa de 1 mol de gás (independente de quem ele seja). 1 mol de $N_2$ pesa 28g. 1 mol de $O_2$ pesa 32g. 1 mol de Hélio pesa 4g. Qual dá menos gramas na balança?",
    "options": [
      {
        "id": "a",
        "text": "O Oxigênio, pois sua massa 32 preenche o volume mais rápido com poucas moléculas."
      },
      {
        "id": "b",
        "text": "O Gás Hélio. Para preencher 22,4L você precisa de 1 mol. E 1 mol de Hélio pesa levíssimos 4 gramas na balança, sendo o mais 'leve' e barato em massa.",
        "correct": true
      },
      {
        "id": "c",
        "text": "O Nitrogênio, pois é o gás mais abundante da atmosfera."
      },
      {
        "id": "d",
        "text": "Todos pesarão a mesma quantidade na balança, pois ocuparão 22,4 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Volume Molar (22,4L) é o volume ocupado por $1 \\text{ mol}$. A quantidade de moléculas lá dentro será a mesma ($6,02 \\cdot 10^{23}$). Mas na hora de botar na balança para pagar, você vai pagar o peso do mol de cada um! O Hélio te dá todo esse volume e pesa meros $\\mark{4 \\text{ gramas}}$. É disparado o melhor negócio em massa!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Moléculas gordas não mudam o volume total (elas não preenchem 'mais rápido' na CNTP), Avogadro proibiu isso.<br/>• <strong>Se marcou C:</strong> Ele é abundante, mas a massa dele (28g) perde feio para a leveza do Hélio.<br/>• <strong>Se marcou D:</strong> Você caiu na pior pegadinha! Todos ocupam o mesmo VOLUME, mas CADA UM TEM UMA MASSA (Peso) totalmente diferente na balança!"
  }
] },
        { id: "p2-5", title: "Fase 5: Domínio Total", description: "Prova final do módulo.", locked: false, questions: [
  {
    "id": "q2-5-1",
    "text": "<strong>O Enigma do Gás Úmido (Recolhido sobre a água).</strong><br/><br/>No laboratório, o aluno produz gás Oxigênio ($O_2$) e, para não deixar ele escapar para o ar, ele recolhe esse gás borbulhando-o dentro de um tubo virado de cabeça para baixo num balde d'água. O manômetro marca que a Pressão Total dentro do tubo é de $760 \\text{ mmHg}$. O aluno anota na prancheta: 'Pressão do meu gás oxigênio = 760 mmHg'. O professor vê a anotação e tira ponto do aluno. Pela Lei das Pressões Parciais, por que o oxigênio NÃO está sob pressão de 760 mmHg?",
    "context": "💡 <strong>Contexto Prático:</strong> Quando você borbulha um gás passando por dentro da água, parte da água 'evapora' junto e pega carona com o gás. Lá no topo do tubo não tem SÓ o gás que você criou.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O espaço vazio no tubo tem o Gás Oxigênio misturado com o Vapor de Água (que evapora naturalmente). A Pressão Total (760) é a soma dos dois!",
    "options": [
      {
        "id": "a",
        "text": "Porque a água absorve a pressão do gás, tornando a pressão real do oxigênio muito maior que 760."
      },
      {
        "id": "b",
        "text": "Porque a pressão de 760 mmHg é a soma da pressão do Gás Oxigênio com a Pressão Máxima de Vapor da água. Para achar a do oxigênio, tem que subtrair a do vapor.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Porque o oxigênio reage com a água formando água oxigenada, diminuindo a pressão para zero."
      },
      {
        "id": "d",
        "text": "Porque a pressão lida no manômetro é apenas a pressão da coluna de vidro do tubo."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Gás recolhido sobre a água SEMPRE vira uma mistura gasosa: Gás + Vapor d'Água. $P_{\\text{total}} = P_{\\text{gás}} + P_{\\text{vapor}}$. Para achar a do gás, o aluno tinha que pegar o $760$ e descontar o valor do vapor d'água daquele dia!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você inverteu a lógica de Dalton. Se 760 é o Total (a soma), a parte do oxigênio tem que ser MENOR que 760, e não maior.<br/>• <strong>Se marcou C:</strong> Misturar $O_2$ com água não cria Água Oxigenada ($H_2O_2$) espontaneamente, isso precisa de reações industriais complexas.<br/>• <strong>Se marcou D:</strong> O manômetro afere a pressão interna dos gases batendo na parede, ele não pesa o vidro da vidraria!"
  },
  {
    "id": "q2-5-2",
    "text": "<strong>Estequiometria Gasosa: A Lei de Gay-Lussac.</strong><br/><br/>Gay-Lussac descobriu uma coisa incrível sobre reações com gases: 'A proporção de Mols é igual à proporção de Volume'. Veja a reação de formação da água: $2 \\text{ H}_2 + 1 \\text{ O}_2 \\rightarrow 2 \\text{ H}_2\\text{O}$. Se você misturar exatos $10 \\text{ Litros}$ de Gás Hidrogênio ($H_2$) com muito Gás Oxigênio ($O_2$), quantos litros de vapor d'água ($H_2O$) sairão no final, assumindo que a pressão e a temperatura não mudem?",
    "context": "💡 <strong>Contexto Prático:</strong> Você não precisa passar volume pra mol pra depois passar pra volume de novo. Leia a receita: 2 partes de $H_2$ formam 2 partes de $H_2O$. A proporção é de 2 para 2 (ou seja, 1 para 1).",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se a receita manda usar '2' de Hidrogênio para formar '2' de Água. O que você colocar de hidrogênio vai sair igual em água. Se você colocou 10 Litros...",
    "options": [
      {
        "id": "a",
        "text": "5 Litros."
      },
      {
        "id": "b",
        "text": "10 Litros.",
        "correct": true
      },
      {
        "id": "c",
        "text": "20 Litros."
      },
      {
        "id": "d",
        "text": "30 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Nas mesmas condições, o número da frente (coeficiente) é o próprio Volume! A reação diz: $2 \\text{ L}$ de $H_2$ formam $2 \\text{ L}$ de Água. Como você usou $10 \\text{ L}$ de $H_2$, a proporção direta diz que formará exatamente $\\mark{10 \\text{ L}}$ de vapor d'água.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você dividiu pela metade. Isso aconteceria se a questão perguntasse o volume de Oxigênio consumido (pois a receita é $2 \\text{ H}_2$ para $1 \\text{ O}_2$).<br/>• <strong>Se marcou C:</strong> Você somou os volumes dos reagentes ($10$ do $H_2$ com $10$ do $O_2$). Lembre-se, na química o '2' na frente da água já indica o final!<br/>• <strong>Se marcou D:</strong> Você multiplicou loucamente. Siga sempre a proporção exata da receita!"
  },
  {
    "id": "q2-5-3",
    "text": "<strong>A Fórmula Secreta da Densidade Gasosa.</strong><br/><br/>Você quer descobrir a densidade ($d$) de um gás dentro de um botijão sem usar balança. Você só tem um termômetro ($T$) e um manômetro de pressão ($P$). Você lembra que a fórmula mestre é $PV = nRT$ e que $n = m / M$. Manipulando matematicamente essa fórmula, sabendo que Densidade ($d$) é Massa ($m$) dividida pelo Volume ($V$), como fica a famosa fórmula final da densidade de um gás?",
    "context": "💡 <strong>Contexto Prático:</strong> Para transformar $PV=nRT$ em densidade, você pega o Volume ($V$) que está multiplicando e passa dividindo a massa ($m$). E pega a Massa Molar ($M$) que está dividindo e joga pro outro lado multiplicando a pressão ($P$).",
    "hint": "⚠️ <strong>Dica rápida:</strong> A fórmula final clássica para o vestibular sempre deixa o 'd' isolado: $d = (P \\cdot M) / (R \\cdot T)$. Qual alternativa apresenta isso?",
    "options": [
      {
        "id": "a",
        "text": "$d = (P \\cdot M) / (R \\cdot T)$",
        "correct": true
      },
      {
        "id": "b",
        "text": "$d = (P \\cdot V) / (m \\cdot T)$"
      },
      {
        "id": "c",
        "text": "$d = (R \\cdot T) / (P \\cdot M)$"
      },
      {
        "id": "d",
        "text": "$d = n \\cdot R \\cdot T \\cdot V$"
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> Passo a passo: $P \\cdot V = (m/M) \\cdot R \\cdot T$. Troque o V de lugar com o M: $P \\cdot M = (m/V) \\cdot R \\cdot T$. Como $m/V$ é a Densidade ($d$), temos: $P \\cdot M = d \\cdot R \\cdot T$. Isolando o $d$: $\\mark{d = (P \\cdot M) / (R \\cdot T)}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você colocou o Volume ($V$) e a Massa ($m$) na resposta, sendo que a intenção de achar a fórmula da densidade é exatamente 'esconder' essas duas letras dentro da letra $d$.<br/>• <strong>Se marcou C:</strong> Você inverteu a fração toda! Com essa fórmula, quando a pressão aumenta, a densidade cairia, o que é um absurdo físico.<br/>• <strong>Se marcou D:</strong> Você apenas multiplicou tudo que viu pela frente, criando uma unidade que nem existe na física!"
  },
  {
    "id": "q2-5-4",
    "text": "<strong>O Avião e o Salgadinho (Pressão Atmosférica).</strong><br/><br/>Você compra um saco de salgadinho no aeroporto de uma cidade litorânea (Nível do Mar). O saco está normal. Quando o avião decola e atinge 11.000 metros de altitude, o pacote de salgadinho parece que vai explodir de tão inchado. O ar condicionado mantém a temperatura cravada em 20ºC o voo todo. Usando a teoria dos gases ideais, qual é a justificativa FÍSICA para o pacote inchar tanto?",
    "context": "💡 <strong>Contexto Prático:</strong> A pressão de fora (do ambiente) empurra o plástico pra dentro. O gás que vem de fábrica empurra o plástico pra fora. No chão, a briga é empatada.",
    "hint": "⚠️ <strong>Dica rápida:</strong> P1V1 = P2V2. No alto, tem 'menos ar' no céu pesando em cima do avião, então a pressão da cabine DIMINUI. Se a pressão diminui, o que o gás de dentro do saco faz com o volume dele?",
    "options": [
      {
        "id": "a",
        "text": "O frio do céu aumenta o tamanho das moléculas do gás."
      },
      {
        "id": "b",
        "text": "Na altitude, a pressão externa diminui. Pela Lei de Boyle, se a pressão que 'espreme' o pacote cai, o gás interno se expande, aumentando o Volume.",
        "correct": true
      },
      {
        "id": "c",
        "text": "A gravidade fica mais fraca e as batatas flutuam inflando o saco."
      },
      {
        "id": "d",
        "text": "O salgadinho reage com o oxigênio da cabine, gerando gás carbônico."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> No nível do mar a pressão é alta (1 atm). No alto do céu, a pressão externa cai muito. Como a pressão que 'amassa' o saco de fora pra dentro ficou fraca, o gás de dentro do saco vence a briga e expande. Lei de Boyle: Caiu a Pressão $\\rightarrow$ Aumentou o Volume.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Moléculas não mudam de 'tamanho', elas apenas se afastam umas das outras. Além disso, o texto diz que a temperatura ficou cravada em 20ºC.<br/>• <strong>Se marcou C:</strong> O avião ainda tem muita gravidade (você não flutua nele). E batata flutuando não enche pacote de ar!<br/>• <strong>Se marcou D:</strong> O saco está selado de fábrica! Não entra oxigênio lá dentro até você abrir."
  },
  {
    "id": "q2-5-5",
    "text": "<strong>Difusão Inversa: Achando a Identidade do Gás.</strong><br/><br/>Você tem um gás misterioso (Gás X) que vaza do cilindro com uma velocidade de difusão de $2 \\text{ cm/s}$. No mesmo laboratório, o Gás Hélio ($He$, Massa Molar = $4 \\text{ g/mol}$) vaza a uma velocidade de $8 \\text{ cm/s}$. Pela Lei de Graham, a velocidade é inversamente proporcional à RAIZ QUADRADA da Massa. Se o Hélio é 4 VEZES mais rápido que o Gás X, qual deve ser a Massa Molar pesada desse Gás X misterioso?",
    "context": "💡 <strong>Contexto Prático:</strong> Se o Hélio é 4 vezes mais RÁPIDO, significa que o gás X é muito, mas MUITO mais pesado que ele. Mas lembre: a regra tem uma raiz quadrada no meio!",
    "hint": "⚠️ <strong>Dica rápida:</strong> $\\frac{V_{\\text{Helio}}}{V_{\\text{GasX}}} = \\sqrt{\\frac{M_{\\text{GasX}}}{M_{\\text{Helio}}}}$. Substituindo: $4 = \\sqrt{\\frac{M_X}{4}}$. Para sumir com a raiz, eleve os dois lados ao quadrado: $4^2 = M_X / 4$.",
    "options": [
      {
        "id": "a",
        "text": "16 g/mol."
      },
      {
        "id": "b",
        "text": "32 g/mol."
      },
      {
        "id": "c",
        "text": "64 g/mol.",
        "correct": true
      },
      {
        "id": "d",
        "text": "128 g/mol."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Razão das velocidades = $8 / 2 = 4$. O Hélio é 4x mais rápido.<br/>Fórmula: $4 = \\sqrt{M_X / 4}$.<br/>Elevando tudo ao quadrado para matar a raiz: $16 = M_X / 4$.<br/>Passa o 4 multiplicando: $M_X = 16 \\times 4 = \\mark{64 \\text{ g/mol}}$.<br/>(Provavelmente é o gás tóxico $SO_2$).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você apenas fez o quadrado da velocidade ($4^2 = 16$) e esqueceu de multiplicar pela massa do próprio Hélio (que é 4) no final da fórmula.<br/>• <strong>Se marcou B:</strong> Você só multiplicou a velocidade (4) pelo peso do hélio (8) ou algo assim, ignorando completamente o princípio da raiz quadrada de Graham.<br/>• <strong>Se marcou D:</strong> Você multiplicou errado lá no final da equação matemática."
  },
  {
    "id": "q2-5-6",
    "text": "<strong>O Experimento de Torricelli e os 760 mmHg.</strong><br/><br/>Sempre que fazemos contas com pressão atmosférica (1 atm), usamos a equivalência '760 mmHg' (milímetros de Mercúrio). Evangelista Torricelli descobriu isso no ano de 1643 enchendo um tubo de vidro enorme com Mercúrio líquido e virando ele de cabeça para baixo numa bacia. A coluna de líquido parava de cair sempre na marca de 76 cm (760 mm). O que impedia o pesado Mercúrio de descer tudo e esvaziar o tubo?",
    "context": "💡 <strong>Contexto Prático:</strong> O peso da atmosfera bate na bacia de mercúrio fora do tubo. Se a atmosfera aperta o líquido lá fora, o líquido tenta subir pelo canudinho para fugir.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O ar que está fora do tubo pesa em cima da bacia. É uma briga de gangorra: o peso do ar da Terra inteira vs o peso de uma coluna de mercúrio de 76 centímetros.",
    "options": [
      {
        "id": "a",
        "text": "O vácuo no topo do tubo 'puxava' o mercúrio como um ímã."
      },
      {
        "id": "b",
        "text": "A pressão da atmosfera da Terra esmagava a superfície do mercúrio na bacia, equilibrando exatamente o peso da coluna de 760 mm de mercúrio no tubo.",
        "correct": true
      },
      {
        "id": "c",
        "text": "A força de capilaridade do vidro segurava o mercúrio grudado nas paredes."
      },
      {
        "id": "d",
        "text": "O mercúrio reagia com o vidro formando uma trava mecânica cristalizada."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Torricelli inventou o Barômetro! O mar de ar da Terra pesa. Esse peso amassa a bacia de mercúrio e empurra o líquido cano acima. O líquido para de subir aos 76 centímetros exatos. Ou seja: A pressão do ar de TODO o planeta Terra consegue levantar exatos $760 \\text{ mm}$ de Mercúrio. Daí nasceu a unidade!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O Vácuo não 'chupa' nem puxa nada! Vácuo é só a ausência de matéria. Quem faz força é sempre a Pressão (do ar) empurrando o líquido pro vazio.<br/>• <strong>Se marcou C:</strong> Capilaridade acontece em canudinhos microscópicos com água, o tubo de Torricelli era largo e o mercúrio é denso demais para isso.<br/>• <strong>Se marcou D:</strong> Mercúrio não reage com vidro, ele rola perfeitamente liso!"
  },
  {
    "id": "q2-5-7",
    "text": "<strong>A Compressão Brutal e os Gases Reais.</strong><br/><br/>Na aula sobre 'Gases Reais', o professor diz que se você forçar um gás a uma Altíssima Pressão e Baixíssima Temperatura, ele vai parar de obedecer à regra do PV=nRT e vai 'falhar'. O que acontece fisicamente com o gás nessas condições críticas para que ele deixe de ser um gás?",
    "context": "💡 <strong>Contexto Prático:</strong> Gás perfeito precisa de espaço e agitação para as moléculas não grudarem umas nas outras. Se você tira o espaço (amassa) e tira a energia (esfria), elas se encostam.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Quando as moléculas de gás perdem a velocidade e ficam muito perto, as Forças Intermoleculares (como Van der Waals) se ativam e elas dão as mãos. O que é um gás de mãos dadas?",
    "options": [
      {
        "id": "a",
        "text": "As moléculas se fundem no núcleo, criando radioatividade."
      },
      {
        "id": "b",
        "text": "O gás desaparece em forma de calor."
      },
      {
        "id": "c",
        "text": "As moléculas se aproximam tanto e perdem tanta energia que as forças de atração vencem, fazendo o gás Condensar (virar Líquido).",
        "correct": true
      },
      {
        "id": "d",
        "text": "As moléculas começam a girar no sentido anti-horário anulando a pressão."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> É assim que a indústria faz o 'Gás de Cozinha' (GLP) caber dentro do botijão! Eles amassam o gás (Alta P) e esfriam (Baixa T). As moléculas encostam, a atração vence, e ele vira <mark>Líquido</mark>. Líquido não segue mais a lei dos gases (PV=nRT quebra).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Fusão nuclear exige energias de estrelas e bombas atômicas, não um simples resfriamento!<br/>• <strong>Se marcou B:</strong> Nada desaparece (Lavoisier chora quando você marca isso!).<br/>• <strong>Se marcou D:</strong> O sentido do giro das moléculas (spin) não anula pressão nenhuma, você misturou mecânica quântica avançada com termodinâmica!"
  },
  {
    "id": "q2-5-8",
    "text": "<strong>Gráficos Misturados: P x T.</strong><br/><br/>Um aluno observa um gráfico onde a Pressão ($P$) sobe no eixo Y e a Temperatura ($T$) sobe no eixo X. O gráfico é uma linha reta na diagonal. Se P e T estão mudando, é porque o Volume ($V$) foi trancado (Transformação Isocórica/Isovolumétrica). Pela lógica dessa reta, o que acontece com a Pressão da panela se você TRI-plicar a Temperatura em Kelvin dela?",
    "context": "💡 <strong>Contexto Prático:</strong> O gráfico de reta significa 'Proporção Direta'. Tudo o que você fizer com a variável do eixo X, a variável do eixo Y vai sofrer EXATAMENTE igual.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se é linha reta e você multiplicou a Temperatura por 3, o que você deve fazer com a Pressão para acompanhar a reta perfeitamente?",
    "options": [
      {
        "id": "a",
        "text": "A Pressão cai para um terço (divisão)."
      },
      {
        "id": "b",
        "text": "A Pressão permanece a mesma."
      },
      {
        "id": "c",
        "text": "A Pressão também será multiplicada por três.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A Pressão aumenta na raiz quadrada."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Lei de Gay-Lussac: $P/T = Constante$. Se a reta é linear, elas são diretamente proporcionais. Se a Temperatura (em Kelvin) multiplicou por 3, a Pressão automaticamente $\\mark{\\text{triplica}}$ junto.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Isso seria Inversamente Proporcional, o que geraria um gráfico de curva descendo (Isoterma), típico da relação entre P e V, e não de P e T.<br/>• <strong>Se marcou B:</strong> Se a pressão não mudasse, a linha do gráfico seria reta na horizontal (sem subir).<br/>• <strong>Se marcou D:</strong> Gráfico linear não envolve raiz quadrada na sua variação básica."
  },
  {
    "id": "q2-5-9",
    "text": "<strong>O Enigma do PV=nRT: Juntando Tudo.</strong><br/><br/>Temos um balão com $4 \\text{ mols}$ de Gás Nitrogênio. O volume do balão é $16,4 \\text{ Litros}$. A pressão lida no aparelho é $6 \\text{ atm}$. Usando Clapeyron ($PV=nRT$) e a constante $R = 0,082$, descubra a temperatura exata desse gás e assinale a opção que mostra se está frio ou infernalmente quente.",
    "context": "💡 <strong>Contexto Prático:</strong> Lembra que o T sai em KELVIN! Pra você ter noção se tá quente ou frio no mundo real, você vai ter que descontar 273 do resultado para descobrir os graus Celsius.",
    "hint": "⚠️ <strong>Dica rápida:</strong> (6) * (16,4) = (4) * (0,082) * T.<br/>$98,4 = 0,328 \\times T$.<br/>T = $98,4 / 0,328$. Ache o T em Kelvin. Depois faça: Celsius = Kelvin - 273.",
    "options": [
      {
        "id": "a",
        "text": "300 K (Equivale a 27 ºC, temperatura agradável)."
      },
      {
        "id": "b",
        "text": "300 K (Equivale a 573 ºC, muito quente)."
      },
      {
        "id": "c",
        "text": "50 K (Equivale a -223 ºC, quase zero absoluto)."
      },
      {
        "id": "d",
        "text": "27 ºC direto da fórmula, pois o R aceita Celsius."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> Resolvendo a equação: $T = 98,4 / 0,328 = \\mark{300 \\text{ Kelvin}}$.<br/>Agora passamos para a nossa linguagem: $ºC = K - 273$. $ºC = 300 - 273 = \\mark{27 \\text{ ºC}}$. É uma temperatura de sala super normal!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você SOMOU 273 para ir pra Celsius. A fórmula é o inverso: Você soma 273 para ir de C pra Kelvin. De Kelvin pra Celsius você subtrai!<br/>• <strong>Se marcou C:</strong> Você errou feio na divisão decimal de $98,4 / 0,328$.<br/>• <strong>Se marcou D:</strong> HERESIA DA QUÍMICA! O R = 0,082 NUNCA aceita, cospe, nem dá resultado em Celsius. Ele trabalha exclusivamente com KELVIN."
  },
  {
    "id": "q2-5-10",
    "text": "<strong>O Pneu Murcho no Inverno: Fraude ou Física?</strong><br/><br/>O motorista deixou o carro dormir na rua num dia que a temperatura caiu de 300K (dia) para 270K (madrugada fria). De manhã, o pneu parecia 'murcho', e a pressão no mostrador digital caiu. Ele acusou o posto de ter vendido pneu furado. Considerando que não há furos no pneu e a borracha continuou com o mesmo volume interno, por que o pneu murchou?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a vida real! No inverno a luzinha de calibrar o pneu sempre acende no painel. O ar lá dentro parou de bater no pneu com força.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Lei de Gay-Lussac (Isocórica). Volume trancado. Se a Temperatura Cai... a Pressão Cai. As moléculas ficam devagar com o frio.",
    "options": [
      {
        "id": "a",
        "text": "Porque o frio condensou as moléculas, transformando o ar em gelo sólido no fundo do pneu."
      },
      {
        "id": "b",
        "text": "Houve fraude sim. Gases não murcham no frio, apenas expandem."
      },
      {
        "id": "c",
        "text": "Não houve fraude. Com a queda da temperatura, a agitação (energia cinética) das moléculas diminuiu, logo elas bateram com menos força (menos pressão) nas paredes do pneu, aparentando murchar.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A temperatura alterou o número de mols de ar do pneu, apagando moléculas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Pura Física: Frio = Preguiça. As moléculas correm devagar e empurram as paredes do pneu com menos agressividade. A pressão cai e o pneu fica 'molenga'. Se rodar com o carro até esquentar o asfalto, o pneu enche de novo!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Ar condensando no frio do inverno do Brasil? Pra condensar o ar precisaria fazer uns -190ºC (Nitrogênio líquido).<br/>• <strong>Se marcou B:</strong> Você faltou às aulas da Lei de Charles/Gay-Lussac. Gases sofrem MUITO com mudanças térmicas.<br/>• <strong>Se marcou D:</strong> Lavoisier chora! Ninguém apaga ou destrói mols (matéria) mudando a temperatura."
  },
  {
    "id": "q2-5-11",
    "text": "<strong>Dalton encontra Clapeyron: O Super Cálculo.</strong><br/><br/>Temos um cilindro rígido de $8,2 \\text{ Litros}$. Colocamos dentro dele $0,5 \\text{ mol}$ de Neônio e $1,5 \\text{ mols}$ de Argônio. A temperatura da sala é travada em $300 \\text{ K}$. Dado $R = 0,082$, você deve descobrir a <strong>Pressão Parcial</strong> APENAS do gás Argônio. Qual é o valor dessa pressão no mostrador?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é de prova de faculdade pesada. Você tem dois jeitos de fazer: Ou você calcula a Pressão Total com o total de mols (2) e depois tira a porcentagem de Dalton... Ou, o jeito mais ninja: Joga SÓ os mols do Argônio na fórmula $PV=nRT$!",
    "hint": "⚠️ <strong>Dica rápida (Modo Ninja):</strong> Quer saber SÓ a pressão do Argônio? Finge que só ele existe! Use: $P_{\\text{Argonio}} \\cdot 8,2 = (1,5 \\text{ mols}) \\cdot 0,082 \\cdot 300$. Isole a Pressão do Argônio!",
    "options": [
      {
        "id": "a",
        "text": "1,5 atm."
      },
      {
        "id": "b",
        "text": "4,5 atm.",
        "correct": true
      },
      {
        "id": "c",
        "text": "6,0 atm."
      },
      {
        "id": "d",
        "text": "15 atm."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Usando o Truque Ninja, a Lei de Dalton diz que o gás age como se estivesse sozinho no pote. Então calcule Clapeyron SÓ com os mols dele:<br/>$P \\cdot 8,2 = 1,5 \\cdot 0,082 \\cdot 300$<br/>$P \\cdot 8,2 = 36,9$<br/>$P = 36,9 / 8,2 = \\mark{4,5 \\text{ atm}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você só marcou o número de mols (1,5) como se fosse a pressão na preguiça!<br/>• <strong>Se marcou C:</strong> 6,0 atm é a Pressão TOTAL (se você usar os 2 mols na fórmula). Mas a questão pediu SÓ a parcial do Argônio!<br/>• <strong>Se marcou D:</strong> Erro braçal na matemática de vírgulas (0,082 vs 0,82)."
  },
  {
    "id": "q2-5-12",
    "text": "<strong>A Prova Final: O Mistério da Bolha que Sobe.</strong><br/><br/>Uma bolha de gás metano sobe do fundo de um pântano lodoso até a superfície da água. Durante essa subida lenta, três coisas mudam: a Pressão da água cai de 3 atm para 1 atm; a Temperatura da água sobe de 280 K para 310 K; e o número de moléculas não se altera. Baseado estritamente na Lei Geral dos Gases ($\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$), o Volume dessa bolha terá qual destino épico ao chegar na superfície?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a vida como ela é. Nada fica parado. Se a pressão caiu, o que a bolha faz? Cresce. Se a temperatura subiu (esquentou), o que a bolha faz? Cresce de novo! As duas variáveis estão conspirando para a bolha...",
    "hint": "⚠️ <strong>Dica rápida:</strong> Junte as leis: Baixa pressão na superfície 'afrouxa' o balão (Volume Sobe). Maior temperatura na superfície 'agita' o balão (Volume Sobe). Não tem como errar o destino final.",
    "options": [
      {
        "id": "a",
        "text": "O Volume ficará menor, pois a dilatação térmica anula a pressão hidrostática."
      },
      {
        "id": "b",
        "text": "O Volume permanecerá idêntico ao do fundo."
      },
      {
        "id": "c",
        "text": "O Volume irá aumentar enormemente, sofrendo o efeito tanto da descompressão (menos pressão) quanto da dilatação térmica (mais calor).",
        "correct": true
      },
      {
        "id": "d",
        "text": "A bolha vai dissolver no meio do caminho."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> É um Combo Breaker de expansão! O gás se espreguiça porque o 'peso' da água saiu de cima dele (P caiu = V sobe), e ao mesmo tempo ele ganha um 'redbull' de energia da temperatura mais quente (T subiu = V sobe de novo). A bolha chega gigante lá em cima!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você inverteu todos os conceitos de física dos últimos três séculos. Fica de recuperação e refaz a fase!<br/>• <strong>Se marcou B:</strong> Nada no mundo aquático fica com volume idêntico subindo colunas de água.<br/>• <strong>Se marcou D:</strong> Metano é um gás muito apolar, ele não dissolve fácil na água, ele escapa rápido e cria o 'fogo fátuo' nos pântanos!"
  }
] }
      ]
    },
    {
      id: "solucoes",
      title: "Dinâmica de Soluções",
      icon: "beaker",
      phases: [
        {
          id: "p3-1",
          title: "Fase 1: Diagnóstico Inicial",
          description: "Conceitos de Concentração e Molaridade.",
          locked: false,
          questions: [
            {
              id: "q3-1",
              text: "Qual a molaridade de uma solução preparada dissolvendo 40g de NaOH em água suficiente para 1 Litro de solução?",
              data: "Na = 23 g/mol, O = 16 g/mol, H = 1 g/mol",
              context: "💡 Entenda o Contexto: Molaridade é quantos 'pacotes' (mols) de soluto existem em cada litro de solução.",
              hint: "1. Calcule a massa molar do NaOH. 2. Descubra quantos mols são 40g. 3. Divida pelo volume (1L).",
              options: [
                { id: "a", text: "0,5 mol/L" },
                { id: "b", text: "1,0 mol/L", correct: true },
                { id: "c", text: "2,0 mol/L" },
                { id: "d", text: "40 mol/L" }
              ],
              explanation: "Massa Molar NaOH = 23 + 16 + 1 = 40g/mol. Temos 40g, ou seja, <mark>1 mol</mark>. Volume = 1L. Molaridade = 1 mol / 1 L = <mark>1,0 mol/L</mark>."
            },
            {
              id: "q3-2",
              text: "Se você tem 100 mL de uma solução 2,0 mol/L e adiciona água até completar 200 mL, qual será a nova concentração?",
              context: "💡 Entenda o Contexto: É como fazer um suco concentrado render mais. Se você dobra a água, o gosto (concentração) fica pela metade.",
              hint: "C1 x V1 = C2 x V2. O volume dobrou.",
              options: [
                { id: "a", text: "1,0 mol/L", correct: true },
                { id: "b", text: "2,0 mol/L" },
                { id: "c", text: "4,0 mol/L" },
                { id: "d", text: "0,5 mol/L" }
              ],
              explanation: "Diluição: C1.V1 = C2.V2. (2,0)(100) = C2(200). C2 = 200/200 = <mark>1,0 mol/L</mark>. O volume dobrou, a concentração caiu pela metade."
            },
            {
              id: "q3-3",
              text: "Qual a concentração comum (g/L) de uma solução preparada com 20g de sal em 500 mL de solução?",
              context: "💡 Entenda o Contexto: Quantos gramas de pó cabem em cada garrafa de 1 litro, mantendo a mesma proporção?",
              hint: "C = m / V. Lembre de passar 500 mL para Litros.",
              options: [
                { id: "a", text: "10 g/L" },
                { id: "b", text: "20 g/L" },
                { id: "c", text: "40 g/L", correct: true },
                { id: "d", text: "0,04 g/L" }
              ],
              explanation: "V = 500 mL = 0,5 L. C = 20g / 0,5 L = <mark>40 g/L</mark>."
            },
            {
              id: "q3-4",
              text: "Misturando 1 Litro de solução 1,0 mol/L com 1 Litro de solução 3,0 mol/L (do mesmo soluto), qual a concentração final?",
              context: "💡 Entenda o Contexto: Misturando um café fraco com um café forte (volumes iguais), o resultado é um café médio.",
              hint: "Média aritmética simples, pois os volumes são iguais.",
              options: [
                { id: "a", text: "1,0 mol/L" },
                { id: "b", text: "2,0 mol/L", correct: true },
                { id: "c", text: "3,0 mol/L" },
                { id: "d", text: "4,0 mol/L" }
              ],
              explanation: "Como os volumes são iguais (1L + 1L), a concentração final é a média: (1 + 3) / 2 = <mark>2,0 mol/L</mark>."
            },
            {
              id: "q3-5",
              text: "Em uma solução aquosa de CaCl₂ 1,0 mol/L, qual a concentração de íons Cloreto (Cl⁻)?",
              data: "Dissociação: CaCl₂ → Ca²⁺ + 2Cl⁻",
              context: "💡 Entenda o Contexto: Cada 'pacote' de CaCl₂ se desmancha e solta 2 'bolinhas' de Cloro.",
              hint: "Olhe a estequiometria da dissociação. 1 CaCl₂ gera 2 Cl⁻.",
              options: [
                { id: "a", text: "1,0 mol/L" },
                { id: "b", text: "2,0 mol/L", correct: true },
                { id: "c", text: "0,5 mol/L" },
                { id: "d", text: "3,0 mol/L" }
              ],
              explanation: "1 mol de CaCl₂ libera 2 mols de Cl⁻. Se a solução é 1,0 mol/L de CaCl₂, a concentração de Cl⁻ será o dobro: <mark>2,0 mol/L</mark>."
            },
            {
              id: "q3-6",
              text: "Qual o volume de NaOH 0,5 mol/L necessário para neutralizar completamente 100 mL de HCl 0,5 mol/L?",
              data: "Reação: HCl + NaOH → NaCl + H₂O",
              context: "💡 Entenda o Contexto: Uma luta justa. 1 soldado ácido contra 1 soldado base. Se eles têm a mesma força (concentração), precisa do mesmo número.",
              hint: "C1.V1 = C2.V2 (pois a estequiometria é 1:1).",
              options: [
                { id: "a", text: "50 mL" },
                { id: "b", text: "100 mL", correct: true },
                { id: "c", text: "200 mL" },
                { id: "d", text: "10 mL" }
              ],
              explanation: "Como a reação é 1:1 e as concentrações são iguais, os volumes devem ser iguais para ter o mesmo número de mols. <mark>100 mL</mark>."
            },
            {
              id: "q3-7",
              text: "Uma solução é preparada dissolvendo 10g de sal em 90g de água. Qual o título em massa (T) dessa solução?",
              context: "💡 Entenda o Contexto: Título é a porcentagem do peso que é 'coisa útil' (soluto) no peso total.",
              hint: "T = m1 / (m1 + m2).",
              options: [
                { id: "a", text: "0,10 ou 10%", correct: true },
                { id: "b", text: "0,11 ou 11%" },
                { id: "c", text: "0,90 ou 90%" },
                { id: "d", text: "1,0 ou 100%" }
              ],
              explanation: "Massa total = 10g (sal) + 90g (água) = 100g. Título = 10 / 100 = <mark>0,10 (10%)</mark>."
            },
            {
              id: "q3-8",
              text: "A concentração máxima de mercúrio permitida é 0,5 ppm (partes por milhão). Isso equivale a quantos mg por Litro (considerando densidade da água = 1 kg/L)?",
              context: "💡 Entenda o Contexto: 1 ppm é uma gota em um milhão de gotas. Ou 1 grama em 1 milhão de gramas (1 tonelada).",
              hint: "1 ppm = 1 mg/kg. Na água, 1 kg ≈ 1 L.",
              options: [
                { id: "a", text: "0,5 mg/L", correct: true },
                { id: "b", text: "500 mg/L" },
                { id: "c", text: "0,005 mg/L" },
                { id: "d", text: "50 mg/L" }
              ],
              explanation: "Para soluções aquosas diluídas, 1 ppm equivale a <mark>1 mg/L</mark>."
            },
            {
              id: "q3-9",
              text: "Em uma solução contendo 1 mol de soluto e 4 mols de solvente, qual a fração molar do soluto?",
              context: "💡 Entenda o Contexto: Fração molar é a fatia da pizza. Se a pizza tem 5 fatias (1 soluto + 4 solvente), qual a parte do soluto?",
              hint: "X1 = n1 / (n1 + n2).",
              options: [
                { id: "a", text: "0,2", correct: true },
                { id: "b", text: "0,25" },
                { id: "c", text: "0,8" },
                { id: "d", text: "1,0" }
              ],
              explanation: "Total de mols = 1 + 4 = 5. Fração do soluto = 1 / 5 = <mark>0,2</mark>."
            },
            {
              id: "q3-10",
              text: "Para neutralizar totalmente 1 mol de H₂SO₄, quantos mols de NaOH são necessários?",
              data: "Reação: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
              context: "💡 Entenda o Contexto: O ácido sulfúrico tem 2 'braços' ácidos (H+). O NaOH só tem 1 'braço' básico (OH-). Precisa de 2 bases para segurar 1 ácido.",
              hint: "Olhe a estequiometria: 1 ácido para 2 bases.",
              options: [
                { id: "a", text: "1 mol" },
                { id: "b", text: "2 mols", correct: true },
                { id: "c", text: "0,5 mol" },
                { id: "d", text: "4 mols" }
              ],
              explanation: "A estequiometria mostra que são necessários <mark>2 mols de NaOH</mark> para reagir com 1 mol de H₂SO₄."
            }
          ]
        },
        { id: "p3-2", title: "Fase 2: Aprofundamento", description: "Exercícios de fixação.", locked: false, questions: [
  {
    "id": "q3-2-1",
    "text": "<strong>A Panela Esquecida: Evaporação do Solvente.</strong><br/><br/>A mãe da Ana estava fazendo uma sopa rala e deixou a panela fervendo destampada no fogão por muito tempo. A panela tinha 2 Litros de caldo com uma concentração de sal de 10 g/L. Depois de meia hora, 1 Litro de água evaporou, sobrando apenas 1 Litro de caldo na panela. Sabendo que apenas a água vira vapor (o sal não evapora), qual será a nova concentração (g/L) de sal na sopa da Ana?",
    "context": "💡 <strong>Contexto Prático:</strong> Quando a água evapora, o espaço (Volume) diminui, mas o pó (sal) continua o mesmo lá dentro. Menos água para o mesmo tanto de sal significa que o caldo vai ficar mais forte!",
    "hint": "⚠️ <strong>Dica rápida:</strong> O volume caiu pela metade (de 2L para 1L). Como a massa do sal não mudou, a concentração vai fazer o caminho inverso do volume. Ela dobra ou divide?",
    "options": [
      {
        "id": "a",
        "text": "5 g/L, pois a água evaporou levando o sal."
      },
      {
        "id": "b",
        "text": "10 g/L, a concentração não muda com a fervura."
      },
      {
        "id": "c",
        "text": "20 g/L. A massa de sal continuou a mesma (20g), mas agora está dissolvida na metade da água (1L).",
        "correct": true
      },
      {
        "id": "d",
        "text": "Zero, todo o sal secou e grudou no fundo."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Essa é a 'Concentração por Evaporação'. Se você tinha 10g em 1L e 10g no outro 1L (Total = 20g de sal em 2L). Ao evaporar 1L de água pura, os 20g de sal tiveram que se espremer no único litro que sobrou. Logo, a nova concentração é $\\mark{20 \\text{ g/L}}$ (a sopa ficou salgadíssima!).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O sal (NaCl) de cozinha não evapora na panela. Só a água (solvente) vira gás.<br/>• <strong>Se marcou B:</strong> Falso! Concentração é a relação 'Massa / Volume'. Se o volume mudou, a concentração obrigatoriamente muda.<br/>• <strong>Se marcou D:</strong> Ainda há 1 Litro de água líquida na panela, o sal ainda está dissolvido lá."
  },
  {
    "id": "q3-2-2",
    "text": "<strong>Matemática da Diluição ($C_1 \\cdot V_1 = C_2 \\cdot V_2$).</strong><br/><br/>Você tem 1 Litro ($V_1$) de um produto de limpeza muito agressivo com concentração de $100 \\text{ g/L}$ ($C_1$). Para poder limpar o chão de casa com segurança, você joga esse 1 Litro no balde e adiciona mais 4 Litros de água pura da torneira. Usando a fórmula da diluição, qual será a nova concentração ($C_2$) do balde para você limpar o chão?",
    "context": "💡 <strong>Contexto Prático:</strong> Diluir é adicionar solvente (água). A fórmula diz que a 'Força Inicial' x 'Volume Inicial' é sempre igual à 'Força Final' x 'Volume Final'.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Cuidado com o $V_2$! O volume final não é 4 Litros. Você já tinha 1 Litro no balde e botou MAIS 4 Litros. Qual é o volume total agora? Jogue o volume total no $V_2$.",
    "options": [
      {
        "id": "a",
        "text": "25 g/L."
      },
      {
        "id": "b",
        "text": "20 g/L.",
        "correct": true
      },
      {
        "id": "c",
        "text": "100 g/L."
      },
      {
        "id": "d",
        "text": "500 g/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong><br/>$C_1 = 100$, $V_1 = 1$.<br/>$V_2 = 1 \\text{ (que já tinha)} + 4 \\text{ (que chegou)} = \\mark{5 \\text{ Litros}}$.<br/>Fórmula: $100 \\cdot 1 = C_2 \\cdot 5$.<br/>$100 = 5 \\cdot C_2 \\rightarrow C_2 = 100 / 5 = \\mark{20 \\text{ g/L}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você usou $V_2 = 4$ e fez $100/4 = 25$. O erro fatal foi ignorar que o 1 litro do produto original não sumiu, ele se SOMOU com a água, gerando 5 litros totais!<br/>• <strong>Se marcou C:</strong> Você achou que colocar água não muda a concentração. Diluir sempre abaixa a concentração.<br/>• <strong>Se marcou D:</strong> Você multiplicou a concentração em vez de dividir. O produto fica mais fraco, não mais forte!"
  },
  {
    "id": "q3-2-3",
    "text": "<strong>A Fórmula Mágica: De Mol/L para g/L.</strong><br/><br/>O médico pede uma solução de Glicose com concentração de $\\textbf{2 mol/L}$ ($M=2$). A enfermeira só entende de gramas e precisa descobrir a Concentração Comum ($C$) em $\\textbf{g/L}$. Sabendo que a Massa Molar da Glicose é $\\textbf{180 g/mol}$ ($MM=180$), qual fórmula converte magicamente 'mol/L' para 'g/L' e qual é o resultado?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a conversão mais cobrada no vestibular. Existe uma fórmula que conecta o 'C' grande (g/L) com o 'M' grande (mol/L) através da Massa Molar (MM).",
    "hint": "⚠️ <strong>Dica rápida:</strong> A fórmula é: $C = M \\cdot MM$ (Concentração Comum = Molaridade vezes a Massa Molar). É só multiplicar os dois números que a questão deu!",
    "options": [
      {
        "id": "a",
        "text": "90 g/L, pois C = MM / M."
      },
      {
        "id": "b",
        "text": "2 g/L, pois mol e grama são a mesma coisa."
      },
      {
        "id": "c",
        "text": "360 g/L, pois C = M × MM.",
        "correct": true
      },
      {
        "id": "d",
        "text": "0,01 g/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> A ponte entre as duas concentrações é uma simples multiplicação. Se em 1 Litro eu tenho 2 pacotes (2 mol/L) e cada pacote pesa 180 gramas (180 g/mol)... eu tenho $2 \\times 180 = \\mark{360 \\text{ gramas em 1 Litro (360 g/L)}}$.<br/>Fórmula: $C = M \\cdot MM$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você inverteu a fórmula e dividiu ($180 / 2$). Sempre lembre: Grama é mais pesado que Mol, então o C (em gramas) é sempre um número MAIOR que o M.<br/>• <strong>Se marcou B:</strong> Erro teórico. Mol é quantidade de 'caixas', Grama é o peso das caixas.<br/>• <strong>Se marcou D:</strong> Você fez um cálculo bizarro de $2 / 180$."
  },
  {
    "id": "q3-2-4",
    "text": "<strong>Mistura de Mesma Solução: O Café da Manhã.</strong><br/><br/>Você faz 1 Litro de café super doce ($C = 60 \\text{ g/L}$). Sua irmã faz 1 Litro de café aguado ($C = 20 \\text{ g/L}$). O seu pai chega e despeja a sua garrafa de 1L e a garrafa dela de 1L juntas na mesma térmica gigante. Como as duas garrafas tinham **EXATAMENTE O MESMO VOLUME** (1 Litro cada), qual será a concentração exata dessa mistura na térmica do seu pai?",
    "context": "💡 <strong>Contexto Prático:</strong> Misturar soluções do mesmo soluto é como fazer a média das suas notas na escola. Se as provas têm o mesmo peso (mesmo volume), você faz uma média aritmética simples.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Como os volumes são perfeitamente iguais (1L e 1L), a concentração final cai EXATAMENTE no meio do caminho entre 60 e 20. Qual é a média entre 60 e 20?",
    "options": [
      {
        "id": "a",
        "text": "80 g/L (O café soma as forças)."
      },
      {
        "id": "b",
        "text": "40 g/L (A média perfeita).",
        "correct": true
      },
      {
        "id": "c",
        "text": "20 g/L (O café ralo domina)."
      },
      {
        "id": "d",
        "text": "60 g/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Se os volumes misturados são IGUAIS, você só soma as concentrações e divide por dois (Média Aritmética). $(60 + 20) / 2 = 80 / 2 = \\mark{40 \\text{ g/L}}$. O café ficou no meio-termo perfeito!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você SOMOU as concentrações! Concentração é paladar/força. Se você juntar dois cafés médios, você não cria um café de buraco negro. Você só cria uma garrafa maior de café médio.<br/>• <strong>Se marcou C ou D:</strong> A mistura nunca mantém o valor extremo se foi misturada com algo diferente. Ela sempre tem que ceder um pouco para o valor da outra garrafa."
  },
  {
    "id": "q3-2-5",
    "text": "<strong>Rótulo de Porcentagem: O Sorinho do Bebê.</strong><br/><br/>Uma ampola de soro fisiológico diz no rótulo: 'Cloreto de Sódio a 0,9% (m/m)'. A sigla (m/m) significa Massa por Massa. Se você colocar essa ampola de 100 gramas na balança, a matemática da porcentagem avisa que existem exatos 0,9 gramas de sal (NaCl) ali dentro. Quanto pesa a Água (o solvente) que está nessa mesma ampola?",
    "context": "💡 <strong>Contexto Prático:</strong> Solução = Soluto + Solvente. Se a Solução inteira é o $100\\%$ (os $100 \\text{ gramas}$), e o sal é o $0,9\\%$, a água é todo o resto que sobrou.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Total (100) - Parte do Soluto (0,9) = Solvente (Água). Faça a conta de subtração com a vírgula!",
    "options": [
      {
        "id": "a",
        "text": "100 gramas."
      },
      {
        "id": "b",
        "text": "9,1 gramas."
      },
      {
        "id": "c",
        "text": "99,1 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "0,1 grama."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Massa da Solução = $100 \\text{g}$.<br/>Massa do Sal = $0,9 \\text{g}$.<br/>Massa da Água = $100 - 0,9 = \\mark{99,1 \\text{ gramas}}$. Quase tudo é água pura!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Se a água sozinha pesasse 100g, o sal também faria peso, e o total daria 100,9g. Mas o rótulo diz que o TOTAL é 100g.<br/>• <strong>Se marcou B:</strong> Erro cruel de subtração de decimais. $100 - 0,9$ não é $9,1$. Para dar $9,1$ você estaria subtraindo de $10$, e não de $100$!<br/>• <strong>Se marcou D:</strong> Você tentou adivinhar os números e perdeu a lógica da mistura."
  },
  {
    "id": "q3-2-6",
    "text": "<strong>A Pegadinha Mestra: Mistura de Soluções IGUAIS.</strong><br/><br/>O professor de laboratório tem um balde de 5 Litros com uma solução de ácido a $3 \\text{ mol/L}$. Do outro lado da sala, tem outro balde de 10 Litros com o MESMO ácido, também a $3 \\text{ mol/L}$. O professor mistura os dois baldes em um tanque gigante de 15 Litros. Um aluno apressado tenta calcular a nova Molaridade do tanque gigante. Sem fazer conta nenhuma, qual é a Molaridade do tanque final?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagine que você tem uma jarra de Coca-Cola. Você despeja mais uma garrafa de Coca-Cola idêntica lá dentro. O gosto da Coca-Cola mudou? O gás pode até mudar, mas a doçura (concentração) não!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se você mistura duas coisas que têm EXATAMENTE a mesma força (mesma concentração), o volume da piscina aumenta, mas a 'força' do líquido não muda nada.",
    "options": [
      {
        "id": "a",
        "text": "6 mol/L (Soma as concentrações)."
      },
      {
        "id": "b",
        "text": "3 mol/L. Misturar concentrações iguais apenas aumenta o volume, mas a proporção continua a mesma.",
        "correct": true
      },
      {
        "id": "c",
        "text": "1,5 mol/L (O volume diluiu tudo)."
      },
      {
        "id": "d",
        "text": "9 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> É uma pegadinha clássica! Se a Concentração 1 é $3$ e a Concentração 2 é $3$, não importa o tamanho dos baldes, a mistura será apenas uma poça maior de ácido com a MESMA força: $\\mark{3 \\text{ mol/L}}$. A média entre 3 e 3 é 3!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você SOMOU as molaridades. Concentração (sabor) não se soma! Misturar suco forte com suco forte dá um super volume de suco forte, mas ele não fica magicamente um xarope!<br/>• <strong>Se marcou C:</strong> Você achou que o aumento de volume causou diluição. Mas para diluir, você teria que ter jogado ÁGUA PURA ($0 \\text{ mol/L}$), e você jogou mais ácido!"
  },
  {
    "id": "q3-2-7",
    "text": "<strong>Conta do Zero: A Molaridade do Remédio.</strong><br/><br/>Na manipulação da farmácia, o técnico pega $14,6 \\text{ gramas}$ de Cloreto de Sódio ($NaCl$, Massa Molar = $58,5 \\text{ g/mol}$) e joga dentro de um frasco, adicionando água até completar exatos $0,5 \\text{ Litros}$ de solução. O farmacêutico chefe pede a etiqueta em Molaridade (mol/L). Calcule a Molaridade final dessa solução. Lembre-se: Primeiro ache o 'n' (mols), depois divida pelo 'V' (Volume em litros).",
    "context": "💡 <strong>Contexto Prático:</strong> Fórmula raiz: $M = (m) / (MM \\cdot V)$. Em cima fica a massa da balança ($14,6$). Embaixo ficam multiplicados a Massa da Tabela ($58,5$) e o Volume ($0,5$).",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: Quantos mols você tem? $n = 14,6 / 58,5$. Isso dá perto de $0,25 \\text{ mols}$. <br/>Passo 2: Molaridade é $n / V$. Divida esses $0,25 \\text{ mols}$ por $0,5 \\text{ Litros}$.",
    "options": [
      {
        "id": "a",
        "text": "0,25 mol/L."
      },
      {
        "id": "b",
        "text": "0,50 mol/L.",
        "correct": true
      },
      {
        "id": "c",
        "text": "1,0 mol/L."
      },
      {
        "id": "d",
        "text": "58,5 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Fórmula completa: $M = \\frac{m}{MM \\cdot V}$.<br/>$M = \\frac{14,6}{58,5 \\cdot 0,5}$<br/>$M = \\frac{14,6}{29,25}$<br/>$M = \\mark{0,50 \\text{ mol/L}}$.<br/>A etiqueta correta do remédio marca 0,5 Molar!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou o número de mols ($n = 14,6 / 58,5 = 0,25$) e achou que tinha acabado a conta. Faltou dividir isso pelo volume ($0,5 \\text{L}$) para achar a Molaridade!<br/>• <strong>Se marcou C:</strong> Você inverteu e multiplicou o número de mols por 2 ao invés de dividir, ou bagunçou os zeros da divisão decimal."
  },
  {
    "id": "q3-2-8",
    "text": "<strong>Diluição e Enfermagem: Regra de Três da Seringa.</strong><br/><br/>Um técnico de enfermagem tem uma ampola de anestésico concentrado a $50 \\text{ mg/mL}$. Ele puxa $2 \\text{ mL}$ dessa ampola para dentro de uma seringa. O médico pede para ele 'diluir' o remédio puxando mais soro para a mesma seringa até a marca de $10 \\text{ mL}$ totais (ou seja, puxou $8 \\text{ mL}$ de soro puro). Usando $C_1 \\cdot V_1 = C_2 \\cdot V_2$, qual a nova concentração do remédio que o paciente vai receber?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a vida real da UTI! Você tem pouco líquido forte ($V_1 = 2$, $C_1 = 50$). Você puxa mais líquido inútil até o espaço total da seringa virar 10 ($V_2 = 10$). Ache o $C_2$.",
    "hint": "⚠️ <strong>Dica rápida:</strong> (Concentração Inicial) x (Volume Inicial) = (Concentração Final) x (Volume Total Final).<br/>$50 \\cdot 2 = C_2 \\cdot 10$. É só isolar o $C_2$.",
    "options": [
      {
        "id": "a",
        "text": "5 mg/mL."
      },
      {
        "id": "b",
        "text": "10 mg/mL.",
        "correct": true
      },
      {
        "id": "c",
        "text": "100 mg/mL."
      },
      {
        "id": "d",
        "text": "25 mg/mL."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Força que eu tinha = $50 \\cdot 2 = 100 \\text{ mg}$ no total.<br/>Força depois da diluição = $100 = C_2 \\cdot 10 \\text{ (novo volume total da seringa)}$.<br/>$C_2 = 100 / 10 = \\mark{10 \\text{ mg/mL}}$. O paciente vai receber o remédio 5 vezes mais fraco e não vai ter uma parada cardíaca!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você dividiu 50 por 10 e esqueceu de multiplicar pelos 2 mL da seringa original.<br/>• <strong>Se marcou C:</strong> Você multiplicou $50 \\cdot 2$ e achou que a concentração MUDOU pra $100$. Não! 100 é a MASSA de pó que tem ali. Você ainda precisa dividir pelo novo volume pra achar a concentração.<br/>• <strong>Se marcou D:</strong> Você usou $V_2 = 4$ ou algo parecido na divisão."
  },
  {
    "id": "q3-2-9",
    "text": "<strong>A Porcentagem em Volume (% v/v): Álcool 70º GL.</strong><br/><br/>As garrafas de álcool têm uma marcação chamada ºGL (Graus Gay-Lussac), que é apenas um apelido francês para 'Porcentagem de Volume por Volume' (% v/v). Quando você compra uma garrafa de 1 Litro (1000 mL) de Álcool 70º GL, a química avisa que o álcool é uma mistura de álcool puro e água. Quantos mililitros (mL) de ÁLCOOL PURO existem realmente dentro dessa garrafa de 1000 mL?",
    "context": "💡 <strong>Contexto Prático:</strong> Exatamente a mesma lógica da mistura de sal e água, mas agora usando volume (mL) em vez de massa (gramas). 70% significa que de cada 100 pingos, 70 são de álcool.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se o rótulo diz 70%, calcule quanto é 70% do volume total da garrafa (1000 mL). Lembre que 70% é a mesma coisa que 0,70.",
    "options": [
      {
        "id": "a",
        "text": "300 mL de álcool puro."
      },
      {
        "id": "b",
        "text": "700 mL de álcool puro.",
        "correct": true
      },
      {
        "id": "c",
        "text": "70 mL de álcool puro."
      },
      {
        "id": "d",
        "text": "1000 mL de álcool puro."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Álcool 70º GL significa $70\\%$ em VOLUME. <br/>Volume total = $1000 \\text{ mL}$.<br/>$70\\%$ de $1000 = 0,70 \\cdot 1000 = \\mark{700 \\text{ mL de Álcool Puro}}$. (E os $300 \\text{ mL}$ restantes são a água que a fábrica colocou para diluir).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> $300 \\text{ mL}$ é a quantidade da ÁGUA misturada. O número que dá o nome ao rótulo ($70$) é sempre a quantidade do soluto principal.<br/>• <strong>Se marcou C:</strong> $70 \\text{ mL}$ seria a resposta se a garrafa fosse daquelas miniaturas de exatos $100 \\text{ mL}$. Como a garrafa tem $1000 \\text{ mL}$, você tem que multiplicar a porcentagem pelo total certo."
  },
  {
    "id": "q3-2-10",
    "text": "<strong>A Fração Molar do Soro.</strong><br/><br/>Em uma aula de físico-química avançada, você encontra a 'Fração Molar' ($X$). Diferente da Molaridade, ela é só uma estatística. Um copo tem $1 \\text{ mol}$ de Sal e $9 \\text{ mols}$ de Água. A Fração Molar do Sal ($X_{\\text{sal}}$) é o número de mols do sal dividido pelo NÚMERO TOTAL DE MOLS DO COPO. Qual o valor decimal dessa Fração Molar do Sal?",
    "context": "💡 <strong>Contexto Prático:</strong> É só achar a 'fatia de pizza' do sal no copo inteiro. Quantas fatias ele tem? Quantas fatias tem a pizza inteira junta?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Mols do sal = $1$. Mols da água = $9$. Qual o total de mols (A pizza inteira)? $1 + 9 = 10$. Agora divida os mols do sal (1) pelo total (10).",
    "options": [
      {
        "id": "a",
        "text": "0,9 (Pois tem 9 mols de água)."
      },
      {
        "id": "b",
        "text": "0,1 (Sendo 1 mol de sal num total de 10 mols misturados).",
        "correct": true
      },
      {
        "id": "c",
        "text": "10 (A soma dos dois)."
      },
      {
        "id": "d",
        "text": "0,11 (Dividindo 1 por 9)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Fração Molar ($X$) é a parte pelo todo. <br/>Mols totais = $1 \\text{ (sal)} + 9 \\text{ (água)} = 10 \\text{ mols}$.<br/>$X_{\\text{sal}} = 1 / 10 = \\mark{0,1}$.<br/>Isso significa que $10\\%$ de TODAS as moléculas daquele copo são de sal!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Essa é a Fração Molar da ÁGUA ($X_{\\text{agua}} = 9 / 10 = 0,9$). A questão pediu do Sal.<br/>• <strong>Se marcou C:</strong> A Fração Molar nunca passa de 1,0 (que é o $100\\%$). Somar os dois te dá o denominador da divisão e não o resultado final.<br/>• <strong>Se marcou D:</strong> Você dividiu o soluto pelo solvente ($1/9$). A regra diz para dividir o soluto pelo TOTAL DA MISTURA ($1/10$)."
  },
  {
    "id": "q3-2-11",
    "text": "<strong>Preparo de Soluções: O Balão Volumétrico.</strong><br/><br/>O professor manda você preparar $500 \\text{ mL}$ de uma solução perfeita de sal de cozinha. Ele te dá um recipiente de vidro redondo com gargalo longo e uma linhazinha marcada na metade do pescoço, chamado 'Balão Volumétrico de 500 mL'. Qual é a sequência química de laboratório OBRIGATÓRIA que você deve fazer para a concentração dar exata no final?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é uma questão de vivência no laboratório. Você não enche tudo de água pra depois jogar o pó, porque o pó ocupa espaço. Se você jogar o pó numa garrafa que já está no talo de água, a água vai transbordar!",
    "hint": "⚠️ <strong>Dica rápida:</strong> O pó (soluto) sempre vai primeiro. Depois você bota 'um pouquinho' de água, dissolve bem, e só no final você completa a água até a marca de 500mL.",
    "options": [
      {
        "id": "a",
        "text": "Encher de água até a marca de 500 mL e depois despejar o sal por cima."
      },
      {
        "id": "b",
        "text": "Colocar o sal no balão, adicionar um pouco de água para dissolver, e depois completar com água exatamente até a linha de marcação (menisco) dos 500 mL.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Encher de água até a boca, jogar o sal, e derramar o excesso."
      },
      {
        "id": "d",
        "text": "Ferver a água no balão para que o vapor puxe o sal."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Esse é o protocolo ISO de laboratório: Você pesa o sal na balança, joga no fundo do balão vazio, joga um pouquinho de água, agita bastante para o sal sumir. Só aí você pega a piceta de água e vai pingando até o líquido encostar na linhazinha final de marcação (chamada 'Aferir o Menisco').<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Erro grave de laboratório. O sal (soluto sólido) TAMBÉM tem volume! Se você enche de água até os 500mL primeiro, e depois joga o sal, o nível do líquido vai subir para 505mL! A sua conta de concentração vai dar toda errada porque o volume total ficou maior do que deveria."
  },
  {
    "id": "q3-2-12",
    "text": "<strong>A Verdade da Densidade vs Molaridade.</strong><br/><br/>Em um teste prático, o químico tem uma solução aquosa concentrada de Ácido Nítrico ($H_2SO_4$). Ele pega a Molaridade, converte para gramas por litro ($C$), e anota na lousa: '$C = 200 \\text{ g/L}$'. Depois, ele usa uma balança e anota a Densidade: '$d = 1200 \\text{ g/L}$'. Um aluno confuso grita: 'Tá errado! Você mediu os dois em g/L, os números deviam ser iguais!'. Para calar o aluno, o que o professor deve explicar sobre a diferença do 'grama' que está na Densidade e o 'grama' que está na Concentração?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é pra fechar o módulo! A densidade avalia a garrafa INTEIRA. A Concentração (C) avalia SÓ o pozinho agressivo que está solto dentro da água.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se você pesar a garrafa cheia de ácido e água, ela é bem pesada ($1200 \\text{g}$ em um litro). Isso é a Densidade. Mas se você usar uma peneira mágica e contar só as pedrinhas do ácido puro, vai ver que ele é a minoria lá dentro ($200 \\text{g}$).",
    "options": [
      {
        "id": "a",
        "text": "A densidade é medida no vácuo, e a concentração é medida no ar."
      },
      {
        "id": "b",
        "text": "O professor avisa que os 1200 g/L da Densidade referem-se à massa da SOLUÇÃO INTEIRA (Ácido + Água). E os 200 g/L da Concentração referem-se APENAS à massa do SOLUTO (o Ácido Puro).",
        "correct": true
      },
      {
        "id": "c",
        "text": "A densidade mede a força de corrosão, a concentração mede a massa."
      },
      {
        "id": "d",
        "text": "A concentração está errada, ela deveria somar a densidade com o mol."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Aula de Mestre! A fórmula é igual ($m/V$), mas o '$m$' é de donos diferentes!<br/>Densidade ($d$): Massa DA MISTURA INTEIRA (pesa o balde de 1 litro, ele deu $1200 \\text{ gramas}$, porque água e ácido juntos são pesados).<br/>Concentração ($C$): Massa DO SOLUTO (dos $1200 \\text{g}$ que estão no balde, a química te jura que apenas $\\mark{200 \\text{ gramas}}$ são o veneno puro do Ácido).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A, C ou D:</strong> Você ainda está confundindo grandezas físicas básicas. Densidade é puramente massa dividida por volume do pote inteiro. Não envolve força corrosiva (Isso seria ph/pKa) ou medições no vácuo!"
  }
] },
        { id: "p3-3", title: "Fase 3: Desafio Intermediário", description: "Aumentando a complexidade.", locked: false, questions: [
  {
    "id": "q3-3-1",
    "text": "<strong>Misturando Soluções Diferentes: A Festa do Suco.</strong><br/><br/>Você tem 1 Litro de suco de Uva bem forte. Seu amigo tem 1 Litro de suco de Maçã bem forte. Vocês decidem juntar tudo em uma jarra gigante de 2 Litros. Se formos analisar do ponto de vista estrito da química, o que aconteceu com a concentração do suco de Uva depois de ser misturado com o suco de Maçã?",
    "context": "💡 <strong>Contexto Prático:</strong> Uva e Maçã são solutos DIFERENTES. Eles não se somam para fazer um 'Super Suco de Uva'. Para a Uva, o suco de maçã funciona apenas como água suja.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O volume onde a uva estava dobrou (passou de 1L para 2L de espaço total). Como a quantidade de pó de uva continuou a mesma, o que acontece com a força (concentração) dele?",
    "options": [
      {
        "id": "a",
        "text": "A concentração da Uva aumentou, pois juntou com a força da Maçã."
      },
      {
        "id": "b",
        "text": "A concentração da Uva permaneceu a mesma, pois cada um manteve seu sabor."
      },
      {
        "id": "c",
        "text": "A concentração da Uva caiu pela metade. Para o soluto Uva, a adição de outra solução serviu apenas como uma Diluição.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A Uva e a Maçã reagem quimicamente e suas concentrações zeram."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Solutos diferentes não somam concentrações! O pó de uva que estava apertado em 1 Litro agora pode passear por 2 Litros de líquido. O volume dele dobrou, então a concentração dele <mark>caiu pela metade (Diluição)</mark>!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que forças de sabores se somam. Na química, concentração é individual. O Sódio não se importa com o Potássio no mesmo copo.<br/>• <strong>Se marcou B:</strong> Impossível manter a força original se o volume do copo dobrou de tamanho.<br/>• <strong>Se marcou D:</strong> Sucos não fazem reações químicas explosivas e não somem do mapa, é só uma mistura física!"
  },
  {
    "id": "q3-3-2",
    "text": "<strong>O Segredo dos Íons (A Pegadinha da Molaridade).</strong><br/><br/>O médico prescreve uma solução de Cloreto de Cálcio ($CaCl_2$) na concentração de $1 \\text{ mol/L}$. O detalhe é que quando o $CaCl_2$ cai na água do sangue, ele se quebra (dissocia) em 1 íon de Cálcio ($Ca^{2+}$) e 2 íons de Cloro ($Cl^-$). Qual será a concentração real APENAS dos íons de Cloro ($Cl^-$) boiando soltos nessa solução?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagine que você comprou 1 dúzia de sapatos, onde cada caixa (molécula) vem com 1 pé esquerdo e 2 cadarços. Quantas dúzias de cadarços você tem no total? O dobro!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se você joga 1 pacote de $CaCl_2$ na água, saem dois pedaços de Cloro de dentro dele. A concentração de Cloro é multiplicada pelo númerozinho pequeno embaixo dele.",
    "options": [
      {
        "id": "a",
        "text": "1 mol/L."
      },
      {
        "id": "b",
        "text": "2 mol/L.",
        "correct": true
      },
      {
        "id": "c",
        "text": "3 mol/L."
      },
      {
        "id": "d",
        "text": "0,5 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Na molécula $CaCl_2$, existe um índice '2' no Cloro. Se a garrafa toda tem $1 \\text{ mol/L}$ do composto fechado, quando ele quebra na água ele libera o dobro de Cloro. $1 \\times 2 = \\mark{2 \\text{ mol/L de Cloro}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você ignorou o índice 2 da fórmula! O cálcio ($Ca$) sim, continua $1 \\text{ mol/L}$, mas o cloro sai em dobro.<br/>• <strong>Se marcou C:</strong> Você somou todas as partículas juntas ($1 \\text{ de Ca} + 2 \\text{ de Cl}$). Isso seria a concentração TOTAL de íons, e não apenas do Cloro.<br/>• <strong>Se marcou D:</strong> Você dividiu em vez de multiplicar as partes."
  },
  {
    "id": "q3-3-3",
    "text": "<strong>Evaporação Sob Medida: Consertando a Receita.</strong><br/><br/>Um aluno preparou $4 \\text{ Litros}$ de uma solução de sulfato de cobre com concentração de $10 \\text{ g/L}$. O professor experimenta e diz: 'Está muito ralo! Eu quero que a concentração suba para $20 \\text{ g/L}$! Ferva essa solução e evapore a água até chegar nessa concentração'. Quantos litros de água o aluno precisará deixar evaporar na panela?",
    "context": "💡 <strong>Contexto Prático:</strong> Você tem 10 g/L. Você quer que vire 20 g/L (Você quer DOBRAR a força da solução). Como o soluto (o pó) não voa na fervura, a única coisa que você pode mexer é na quantidade de água.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Concentração e Volume são uma gangorra. Se você quer que a Concentração DOBRE (de 10 para 20), o que tem que acontecer com o Volume? Ele tem que cair pela METADE. Qual é a metade de 4 Litros?",
    "options": [
      {
        "id": "a",
        "text": "Evaporar 1 Litro."
      },
      {
        "id": "b",
        "text": "Evaporar 2 Litros.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Evaporar 3 Litros."
      },
      {
        "id": "d",
        "text": "Evaporar 4 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Fórmula: $C_1 \\cdot V_1 = C_2 \\cdot V_2$. <br/>$10 \\cdot 4 = 20 \\cdot V_2$.<br/>$40 = 20 \\cdot V_2 \\rightarrow V_2 = \\mark{2 \\text{ Litros}}$.<br/>Se a panela tinha 4 Litros e o alvo final é sobrar só 2 Litros lá dentro, o aluno tem que <mark>evaporar 2 Litros</mark> de água para o ar!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou C:</strong> Você errou a matemática básica da proporção. Dobrar a força = Cortar a água no meio.<br/>• <strong>Se marcou D:</strong> Evaporar 4 litros secaria a panela totalmente e o pó queimaria no fundo, não sobrando solução alguma!"
  },
  {
    "id": "q3-3-4",
    "text": "<strong>Média Ponderada da Mistura (A Matemática Salva).</strong><br/><br/>Em uma bacia, um cozinheiro despeja $1 \\text{ Litro}$ de caldo super salgado (Concentração = $100 \\text{ g/L}$) e depois joga por cima $3 \\text{ Litros}$ de caldo bem fraco (Concentração = $20 \\text{ g/L}$). Os dois caldos têm o mesmo sal. Qual será a concentração final dessa bacia?",
    "context": "💡 <strong>Contexto Prático:</strong> Quando os volumes misturados são DIFERENTES, você não pode simplesmente somar $100 + 20$ e dividir por $2$. Quem tem mais volume de líquido 'puxa' a concentração final para perto do seu valor.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: Ache a massa total. $(1 \\text{L} \\times 100\\text{g}) + (3 \\text{L} \\times 20\\text{g}) = 100 + 60 = 160 \\text{ gramas}$. Passo 2: Ache o volume total ($1\\text{L} + 3\\text{L} = 4 \\text{L}$). Agora divida a massa total pelo volume total!",
    "options": [
      {
        "id": "a",
        "text": "60 g/L (A média exata)."
      },
      {
        "id": "b",
        "text": "120 g/L (A soma dos dois)."
      },
      {
        "id": "c",
        "text": "40 g/L (Puxou para perto do caldo mais fraco, que tinha maior volume).",
        "correct": true
      },
      {
        "id": "d",
        "text": "20 g/L (O caldo fraco anulou o forte)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> O cálculo matador de misturas é: $C_f = \\frac{C_1 V_1 + C_2 V_2}{V_1 + V_2}$.<br/>Massa Total = $(100 \\times 1) + (20 \\times 3) = 160 \\text{g}$.<br/>Volume Total = $1 + 3 = 4 \\text{L}$.<br/>$C_f = 160 / 4 = \\mark{40 \\text{ g/L}}$. Como tinha muita água rala (3L), a nota final ficou bem mais perto do 20 do que do 100!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você fez média aritmética simples ($(100+20)/2 = 60$). Isso só funciona se você misturar quantidades idênticas de líquido ($1L$ e $1L$).<br/>• <strong>Se marcou B:</strong> Nunca some concentrações! Misturar líquidos nunca faz o sabor ficar 'mais forte' que o ingrediente original mais forte.<br/>• <strong>Se marcou D:</strong> Você não fez média nenhuma e chutou o número do volume maior."
  },
  {
    "id": "q3-3-5",
    "text": "<strong>Refrigerante e Gás: A Lei de Henry.</strong><br/><br/>A solubilidade (capacidade de dissolver) muda dependendo se o soluto é sólido ou gasoso. Se você esquenta a água, ela dissolve MUITO MAIS sal (sólido). Mas no refrigerante, o soluto é o Gás Carbônico ($CO_2$). Se você esquenta o refrigerante (aumenta a temperatura), o que acontece com a capacidade do líquido de segurar o gás lá dentro?",
    "context": "💡 <strong>Contexto Prático:</strong> Todo mundo odeia refrigerante quente porque ele fica 'choco' (sem gás) muito rápido. O calor faz algo muito específico com as moléculas do gás que estão presas na água.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O calor dá Energia e Velocidade (Agitação). Se o gás fica ágil e rápido, ele quer ficar preso na água ou quer fugir voando pro ar?",
    "options": [
      {
        "id": "a",
        "text": "Aumenta, o gás se dissolve melhor no calor."
      },
      {
        "id": "b",
        "text": "Diminui. O calor agita as moléculas do gás, dando a elas energia suficiente para quebrar a tensão do líquido e escapar para a atmosfera.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Fica igual, gases não sofrem ação da temperatura em líquidos."
      },
      {
        "id": "d",
        "text": "O gás vira gelo."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Regra de Ouro: <mark>Solubilidade de Gases DIMINUI com o Aumento da Temperatura!</mark> Gases já são desesperados para fugir. Se você dá calor (energia) pra eles, eles não ficam no copo, eles vazam! É por isso que o refrigerante quente perde o gás rápido e o oceano aquecido mata os peixes asfixiados (o O2 foge da água).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você usou a regra dos Sólidos! O Toddy dissolve melhor no leite quente. Mas gases fazem exatamente o caminho inverso.<br/>• <strong>Se marcou C:</strong> Temperatura afeta absurdamente a mistura entre água e gás (pergunta para o peixe!).<br/>• <strong>Se marcou D:</strong> O calor derrete gelo, não forma gelo."
  },
  {
    "id": "q3-3-6",
    "text": "<strong>PPM no Ar (Poluição Visual).</strong><br/><br/>Um inspetor mede a qualidade do ar de uma cidade e diz que a concentração de Monóxido de Carbono (CO) é de 10 ppm (Partes por Milhão). Para os alunos entenderem, ele pede que transformem esse PPM em uma representação de Volume. O que 10 ppm de CO significa se pegarmos $1 \\text{ Milhão de Litros}$ de ar da cidade para analisar?",
    "context": "💡 <strong>Contexto Prático:</strong> PPM não é só para massa (gramas). Serve para volume também! É sempre a mesma regra: 'Tantas partes do veneno afogadas em 1 milhão de partes do ar inteiro'.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O nome já diz: 10 partes por milhão. Se o grupo inteiro tem 1 milhão de Litros, quantas 'partes' (Litros) pertencem exclusivamente ao Monóxido de Carbono?",
    "options": [
      {
        "id": "a",
        "text": "10 Litros de CO em cada 1 Milhão de Litros de ar.",
        "correct": true
      },
      {
        "id": "b",
        "text": "10 milhões de Litros de CO em 1 Litro de ar."
      },
      {
        "id": "c",
        "text": "10 Litros de ar e 1 milhão de Litros de CO."
      },
      {
        "id": "d",
        "text": "100 Litros de CO, multiplicando por 10."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> A sigla PPM é literal! $10 \\text{ ppm}$ em volume = <mark>10 Litros do Poluente em 1.000.000 (Um Milhão) de Litros da Mistura Total</mark>. Visualiza isso: Uma piscina olímpica de ar contendo apenas um baldinho de gás venenoso dentro.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você inverteu a lógica. É o poluente que está em minoria, afogado na maioria (o ar).<br/>• <strong>Se marcou C:</strong> Se fosse assim, a cidade seria feita 99,99% de monóxido de carbono e todo mundo já estaria morto.<br/>• <strong>Se marcou D:</strong> Você fez uma multiplicação matemática que não existe na sigla. 10 ppm são exatamente 10 partes, sem multiplicar nada."
  },
  {
    "id": "q3-3-7",
    "text": "<strong>Aumentando o Volume SEM colocar água.</strong><br/><br/>O professor te entrega um copo contendo 500 mL de solução aquosa de açúcar. Ele pede que você aumente o Volume total da solução dentro do copo, MAS ele te PROÍBE de colocar mais água (solvente) na mistura. Você só tem açúcar em pó na bancada. Se você jogar o açúcar no copo, é fisicamente possível o volume aumentar?",
    "context": "💡 <strong>Contexto Prático:</strong> Soluto (sólido) também ocupa espaço na vida real! Quando você enche o balde de areia e depois joga água, cabe menos água do que caberia se estivesse vazio.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O volume da Solução é igual ao Volume do Solvente + Volume do Soluto. O pó de açúcar ocupa espaço físico (volume) no universo?",
    "options": [
      {
        "id": "a",
        "text": "Não, sólidos não têm volume na química aquosa."
      },
      {
        "id": "b",
        "text": "Sim. Ao adicionar mais açúcar (Soluto), você está adicionando matéria. O soluto também ocupa espaço, elevando o volume total e aumentando a concentração ao mesmo tempo.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Não, pois a água dissolve o açúcar e o faz desaparecer."
      },
      {
        "id": "d",
        "text": "Sim, mas a concentração vai diminuir (Diluição)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Na matemática fina do laboratório, $\\mark{V_{\\text{solução}} = V_{\\text{soluto}} + V_{\\text{solvente}}}$. Se você jogar 1 quilo de açúcar dentro de um copo quase cheio de água, a água vai transbordar e cair na mesa! Soluto tem volume sim, e jogar pó faz a concentração subir.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou C:</strong> Você achou que o açúcar entra num 'buraco negro' da água e some. Ele dissolve, mas suas moléculas continuam precisando de espaço ali dentro.<br/>• <strong>Se marcou D:</strong> Jogar SOLUTO (pó) nunca vai diluir uma mistura, vai deixar ela mais concentrada (saturada)."
  },
  {
    "id": "q3-3-8",
    "text": "<strong>O Fundamento da Titulação (Para que serve?).</strong><br/><br/>No Enem, você lê sobre um experimento chamado Titulação, onde uma bureta deixa cair pingos de uma base forte dentro de um copo de ácido, até que a cor do líquido mude drasticamente usando um indicador. Qual é o ÚNICO grande objetivo matemático de fazer uma Titulação em um laboratório?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagine que você tem uma garrafa de vinagre sem rótulo e você quer descobrir se ela é forte ou fraca. A titulação é a técnica para descobrir rótulos apagados.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Você conhece perfeitamente o líquido que pinga de cima. O que está no copo de baixo é o mistério. Você pinga para descobrir o quê dele?",
    "options": [
      {
        "id": "a",
        "text": "Descobrir a Concentração exata de uma solução desconhecida usando uma solução padrão (já conhecida).",
        "correct": true
      },
      {
        "id": "b",
        "text": "Filtrar e separar os íons sólidos da água limpa."
      },
      {
        "id": "c",
        "text": "Aquecer o ácido para evaporar a base sem usar fogo."
      },
      {
        "id": "d",
        "text": "Mudar a cor das soluções para fins estéticos na pintura."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> A Titulação é a rainha da Química Analítica! É a técnica de descobrir a $\\mark{\\text{Concentração Desconhecida}}$ de um pote. Se você sabe que a base é $1 \\text{ mol/L}$ e pinga ela no ácido, na hora que a cor muda (Ponto de Equivalência), você faz uma continha boba e descobre quem era o ácido secreto!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> O nome para separar sólido de líquido é Filtração ou Decantação, Titulação é para líquidos homogêneos!<br/>• <strong>Se marcou C:</strong> Evaporar líquido é Destilação.<br/>• <strong>Se marcou D:</strong> A cor (indicador) não é estética, ela é o 'alarme' da química avisando que a reação de neutralização acabou exata naquele segundo."
  },
  {
    "id": "q3-3-9",
    "text": "<strong>Juntando Íons em Comum ($NaCl$ e $KCl$).</strong><br/><br/>Você pega 1 Litro de Água e joga $1 \\text{ mol}$ de Cloreto de Sódio ($NaCl$) dentro. Depois, no MESMO Litro de água, você joga $1 \\text{ mol}$ de Cloreto de Potássio ($KCl$). Qual será a concentração total APENAS do íon Cloreto ($Cl^-$) boiando nessa piscina química de 1 Litro?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a mistura de soluções COM ÍON COMUM. O sal de cozinha ($NaCl$) solta o $Cl^-$ na água. O cloreto de potássio ($KCl$) TAMBÉM solta o $Cl^-$ na água. É o mesmo íon vindo de duas portas diferentes.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O $NaCl$ tem 1 Cloro. O $KCl$ tem 1 Cloro. Se cada um jogou 1 mol do seu cloro pessoal na mesma água de 1 Litro, quantos cloros totais você tem juntos lá?",
    "options": [
      {
        "id": "a",
        "text": "1 mol/L, eles não se somam."
      },
      {
        "id": "b",
        "text": "2 mol/L, pois os íons comuns ($Cl^-$) vindos das duas fontes diferentes se somam no mesmo volume de água.",
        "correct": true
      },
      {
        "id": "c",
        "text": "0 mol/L, pois os dois cloros reagem entre si e viram gás."
      },
      {
        "id": "d",
        "text": "0,5 mol/L (Média)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Na água, tudo se quebra e mistura! O primeiro pote doou $\\mark{1 \\text{ mol}}$ de $Cl^-$. O segundo pote doou mais $\\mark{1 \\text{ mol}}$ de $Cl^-$. Como a água não se importa de quem o Cloro era filho, agora ela tem exatos $\\mark{2 \\text{ mols}}$ de $Cl^-$ espalhados no seu 1 Litro.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Se você não os somar, metade do cloro da mistura desapareceu. Isso ofende a lei de Lavoisier!<br/>• <strong>Se marcou C:</strong> Íon cloreto aquoso é super estável, ele não vira gás Cloro do nada sem eletricidade (eletrólise).<br/>• <strong>Se marcou D:</strong> Média só ocorre se você misturasse DOIS LITROS diferentes. Mas a questão diz que você jogou os pós na MESMA bacia de água!"
  },
  {
    "id": "q3-3-10",
    "text": "<strong>Entendendo a Porcentagem (% m/v).</strong><br/><br/>Alguns rótulos trazem uma porcentagem meio híbrida: '% m/v' (Massa por Volume). Uma solução de Glicose de $5\\% \\text{ (m/v)}$ nos hospitais é muito famosa. Na tradução exata dessa regra da química internacional, o que esse rótulo significa matematicamente?",
    "context": "💡 <strong>Contexto Prático:</strong> M/V significa Gramas do Soluto dentro do Volume da Solução. Mas para a conta do '%' dar certo, o volume internacional padronizado para representar esse '$100\\%$' do denominador é a base de $100 \\text{ mL}$.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O número da porcentagem (5) são os gramas. O símbolo da porcentagem (%) representa 100 de volume (100 mililitros). Junte as frases.",
    "options": [
      {
        "id": "a",
        "text": "Existem 5 mols de Glicose para 100 Litros de água."
      },
      {
        "id": "b",
        "text": "Existem 5 gramas de Glicose dissolvidos em exatos 100 mililitros (mL) de solução.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Existem 5 litros de Glicose dentro de 100 gramas de água."
      },
      {
        "id": "d",
        "text": "O soro tem a densidade de 5 kg/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Grava essa tradução e você destrói na prova! <br/>O '$5$' $\\rightarrow$ Fica a Massa do soluto (<mark>5 gramas</mark>).<br/>O '$\\text{%}$' $\\rightarrow$ Fica o Volume padrão da solução (<mark>100 mL</mark>).<br/>Soro de $5\\% \\text{ m/v}$ nada mais é que colocar 5 gramas de açúcar de hospital num copinho de 100mL de água com sal!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> A unidade de Massa (m) da sigla % é Grama, e não Mol. Mol seria Molaridade.<br/>• <strong>Se marcou C:</strong> Você inverteu tudo. O 'm' tá em cima (Soluto=Grama) e o 'v' tá embaixo (Mistura=Volume líquido). Glicose de hospital não é medida em Litros puros como soluto."
  },
  {
    "id": "q3-3-11",
    "text": "<strong>Diluição Inversa (Concentrando a Solução).</strong><br/><br/>A diluição abaixa a concentração. Mas e se quisermos AUMENTAR a concentração? Na indústria química, além de evaporar o solvente (tirar água), existe outra técnica muito mais rápida para fortalecer uma solução rala, elevando a sua concentração final sem acender o fogo do fogão. Qual é a técnica óbvia?",
    "context": "💡 <strong>Contexto Prático:</strong> Pense na sua cozinha. Você fez um Nescau e ficou com gosto de água, super aguado e fraco. O que é mais fácil: levar o copo pro fogão pra ferver a água, ou fazer outra coisa direto no copo?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se falta força na solução, o que está faltando no sistema? Mais água ou mais pó?",
    "options": [
      {
        "id": "a",
        "text": "Adicionar gelo, pois o resfriamento concentra soluções."
      },
      {
        "id": "b",
        "text": "Agitar mais forte a solução com uma colher."
      },
      {
        "id": "c",
        "text": "Adicionar mais SOLUTO puro (adicionar mais pó na mistura), sem mudar o volume de água.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Filtrar a solução para engrossar o solvente."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Concentrar uma solução é aumentar a fração entre a massa e o volume ($C=m/V$). Você faz isso de duas formas: ou tira $V$ por baixo (Evaporando a água), ou soca $m$ por cima (<mark>Jogando mais pó/soluto puro lá dentro</mark>). Jogar colheradas de soluto é a forma instantânea de 'fortalecer' a mistura.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Gelo é só água dura. Colocar gelo vai DILUIR mais ainda a sua solução (deixá-la mais aguada e fraca quando derreter).<br/>• <strong>Se marcou B:</strong> Agitar dissolve mais rápido, mas não muda as grandezas da fórmula ($m/V$). Se tá aguado, bater não cria açúcar do nada.<br/>• <strong>Se marcou D:</strong> Filtração passa líquido livre e prende sólido. Filtrar solução homogênea não faz efeito nenhum."
  },
  {
    "id": "q3-3-12",
    "text": "<strong>Volume da Titulação: A Troca de Cores.</strong><br/><br/>Você está pingando $NaOH$ (Base) gota a gota usando uma bureta de vidro dentro de um pote de $HCl$ (Ácido) que está cheio de Fenolftaleína transparente. No exato instante em que cai a GOTA número 20, o pote inteiro de ácido pisca para uma cor Rosa-Choque furiosa e não volta mais ao transparente. O que você, como cientista, DEVE fazer EXATAMENTE nesse milissegundo em que a cor mudou e o que isso significa?",
    "context": "💡 <strong>Contexto Prático:</strong> A titulação tem um fim. O indicador de cor (Fenolftaleína) é a sirene avisando: 'Alerta! O ácido foi neutralizado, não existe mais nenhum traço de ácido no copo!'.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se o alarme visual (a cor) disparou avisando que a reação atingiu a equivalência (mols de ácido = mols da base), você tem que parar o experimento ou continuar pingando base à toa?",
    "options": [
      {
        "id": "a",
        "text": "Acelerar as gotas para manter a cor rosa intensa no fundo do vidro."
      },
      {
        "id": "b",
        "text": "Fechar a torneira da bureta IMEDIATAMENTE e anotar o volume exato que foi gasto. Isso significa que o ácido foi 100% neutralizado.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Colocar água para voltar a ser transparente."
      },
      {
        "id": "d",
        "text": "Descartar tudo, pois a cor rosa significa contaminação letal da vidraria."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Na Titulação (Neutralização), o Ponto de Viragem (Muda de cor) é a linha de chegada da corrida! O rosa te avisa: $\\mark{\\text{Você zerou o ácido do pote}}$. O procedimento mundial é $\\mark{\\text{FECHAR A TORNEIRA NA HORA}}$ e anotar quantos mL você gastou pra fazer as contas da Molaridade.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Se você pingar UMA gota a mais depois do rosa, você passou do Ponto de Equivalência. A conta inteira vai dar errada por excesso de base.<br/>• <strong>Se marcou C:</strong> A água não tira a propriedade ácida ou básica que comanda o indicador de cor, ela só dilui.<br/>• <strong>Se marcou D:</strong> Rosa na Fenolftaleína é apenas o sinal químico natural que o ambiente deixou de ser Ácido e virou Básico (pH alto), não tem erro na vidraria não!"
  }
] },
        { id: "p3-4", title: "Fase 4: Desafio Avançado", description: "Problemas complexos.", locked: false, questions: [
  {
    "id": "q3-4-1",
    "text": "<strong>Mistura COM Reação Química: O Choque de Ácido e Base.</strong><br/><br/>Em um experimento de neutralização, um químico mistura 1 Litro de Ácido Clorídrico ($HCl$) de concentração $2 \\text{ mol/L}$ com 1 Litro de Hidróxido de Sódio ($NaOH$) de concentração $1 \\text{ mol/L}$. Eles reagem na proporção de 1 para 1. Ao final da reação, o que vai sobrar boiando no tanque de 2 Litros de mistura?",
    "context": "💡 <strong>Contexto Prático:</strong> Aqui os solutos se odeiam e se destroem! Se o Ácido é 2 Mols e a Base é 1 Mol, a base vai ser aniquilada e vai levar junto 1 Mol do ácido para o túmulo (formando sal e água). Quem sobra na arena?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Tinha 2 mols de Ácido. Gastou 1 mol pra matar a Base. Sobrou 1 mol de Ácido. Mas qual é o NOVO VOLUME do tanque? Lembre que você juntou 1L com 1L. Calcule a nova concentração do que sobrou!",
    "options": [
      {
        "id": "a",
        "text": "A solução final será perfeitamente neutra ($0 \\text{ mol/L}$)."
      },
      {
        "id": "b",
        "text": "Sobrará Ácido com concentração de $1 \\text{ mol/L}$, pois ele era o mais forte."
      },
      {
        "id": "c",
        "text": "Sobrará Ácido com concentração de $0,5 \\text{ mol/L}$.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A concentração será $3 \\text{ mol/L}$, pois os volumes se anulam."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) O Ácido tinha 2 mols e a Base tinha 1 mol.<br/>2) 1 mol de base anula 1 mol de ácido. Sobrou VIVO apenas $\\mark{1 \\text{ mol de Ácido}}$.<br/>3) Cuidado: O volume final é a mistura de tudo! $1\\text{L} + 1\\text{L} = \\mark{2 \\text{ Litros totais}}$.<br/>4) A nova concentração final do Ácido que sobrou é: $1 \\text{ mol} / 2 \\text{ Litros} = \\mark{0,5 \\text{ mol/L}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Eles só se neutralizam por completo se você botar a mesma quantidade dos dois. O ácido estava em excesso e sobreviveu.<br/>• <strong>Se marcou B:</strong> Você percebeu que sobrou 1 mol de Ácido, mas esqueceu de dividir pelo NOVO volume da piscina (que agora tem 2 Litros)."
  },
  {
    "id": "q3-4-2",
    "text": "<strong>Estequiometria na Titulação (A Pegadinha do Índice 2).</strong><br/><br/>O Ácido Sulfúrico ($H_2SO_4$) é um ácido diabólico que libera DOIS íons $H^+$ de uma vez. Para neutralizar totalmente exatos $10 \\text{ mL}$ desse Ácido (que tem concentração de $1 \\text{ mol/L}$), você vai usar uma Base ($NaOH$) que tem concentração de $1 \\text{ mol/L}$. Quantos mL da Base você vai precisar gastar na sua bureta?",
    "context": "💡 <strong>Contexto Prático:</strong> Olhe para a molécula! O Ácido tem 2 Hidrogênios ($H_2$). A Base tem só 1 Hidroxila ($OH$). Isso significa que pra cada gota de ácido, você precisa do DOBRO de base para conseguir neutralizar a ameaça.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se as concentrações (forças) são iguais ($1 \\text{ mol/L}$), a briga é decidida pelo volume. Como o ácido bate 'duas vezes' ($H_2$), a base vai precisar trazer o DOBRO de soldados (volume) para empatar.",
    "options": [
      {
        "id": "a",
        "text": "10 mL."
      },
      {
        "id": "b",
        "text": "20 mL.",
        "correct": true
      },
      {
        "id": "c",
        "text": "5 mL."
      },
      {
        "id": "d",
        "text": "40 mL."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Na Titulação, os $H^+$ têm que ser iguais aos $OH^-$.<br/>O Ácido Sulfúrico ($H_2SO_4$) é um ácido diprótico (fator = 2). A Base é monoprótica (fator = 1).<br/>Equação: $M_a \\cdot V_a \\cdot x = M_b \\cdot V_b \\cdot y$.<br/>$1 \\cdot 10 \\cdot 2 = 1 \\cdot V_b \\cdot 1$.<br/>$20 = V_b$. Você precisa de $\\mark{20 \\text{ mL de Base}}$ para apagar o fogo desse ácido!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que forças iguais gastam volumes iguais. Isso só funciona se as moléculas fossem 1 pra 1 (ex: $HCl$ e $NaOH$).<br/>• <strong>Se marcou C:</strong> Você dividiu pela metade achando que a base era a forte da história. O ácido é que tinha artilharia dupla."
  },
  {
    "id": "q3-4-3",
    "text": "<strong>Diluição Sucessiva (O Truque da Homeopatia).</strong><br/><br/>Você tem um frasco de remédio super concentrado a $1 \\text{ mol/L}$. Você retira $10 \\text{ mL}$ desse frasco, joga num copo novo e completa com água até chegar a $100 \\text{ mL}$. Depois, você retira $10 \\text{ mL}$ desse copo novo, joga num terceiro copo e completa com água de novo até dar $100 \\text{ mL}$. Qual é a concentração final do remédio no terceiro copo?",
    "context": "💡 <strong>Contexto Prático:</strong> Em cada diluição, você pegou 10mL e esticou para 100mL. Ou seja, você aumentou o volume 10 VEZES. Se o volume sobe 10x, a concentração cai 10x.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Copo 1: 1 mol/L. Foi diluído 10 vezes. Como fica o Copo 2? (Divide por 10). Depois pegou o Copo 2 e diluiu mais 10 vezes. Divide por 10 de novo!",
    "options": [
      {
        "id": "a",
        "text": "0,1 mol/L."
      },
      {
        "id": "b",
        "text": "0,01 mol/L.",
        "correct": true
      },
      {
        "id": "c",
        "text": "0,001 mol/L."
      },
      {
        "id": "d",
        "text": "Continua 1 mol/L, o princípio ativo da molécula não some."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Passar de 10mL para 100mL é diluir 10 vezes.<br/>Primeira diluição: $1 \\text{ mol/L} / 10 = 0,1 \\text{ mol/L}$.<br/>Segunda diluição: $0,1 \\text{ mol/L} / 10 = \\mark{0,01 \\text{ mol/L}}$. (Ficou 100 vezes mais fraco que o original!).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você fez a conta de apenas UMA diluição e parou na metade do exercício.<br/>• <strong>Se marcou C:</strong> Você fez uma diluição a mais do que o enunciado mandou.<br/>• <strong>Se marcou D:</strong> O princípio ativo não some, mas como ele tá num mar gigante de água, se você beber uma colher, vai ingerir quase nada dele (a concentração desabou)."
  },
  {
    "id": "q3-4-4",
    "text": "<strong>A Fórmula Secreta de Ouro: $C = 10 \\cdot T \\cdot d$.</strong><br/><br/>No rótulo de um caminhão de Ácido Sulfúrico ($MM = 98 \\text{ g/mol}$) diz: 'Concentração de 98% em massa, e densidade de 1,8 g/mL'. O laboratório te pede a concentração desse monstro em g/L. Como é impossível medir o caminhão, você usa a 'Fórmula do Pijama' ($C = 10 \\cdot T \\cdot d$), onde $T$ é a porcentagem (98) e $d$ é a densidade (1,8). Qual o resultado absurdo dessa concentração comum?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa fórmula é o maior atalho do vestibular! Ela transforma um rótulo confuso cheio de porcentagem e densidade numa Concentração limpa em gramas por Litro.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Não pense, apenas calcule: $10 \\times 98 \\times 1,8$. O número que sair é a massa de ácido puro que tem em cada 1 Litro do caminhão.",
    "options": [
      {
        "id": "a",
        "text": "176 g/L."
      },
      {
        "id": "b",
        "text": "980 g/L."
      },
      {
        "id": "c",
        "text": "1764 g/L.",
        "correct": true
      },
      {
        "id": "d",
        "text": "1800 g/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> O atalho é mágico!<br/>$C = 10 \\cdot T (\\text{a porcentagem sem o símbolo}) \\cdot d (\\text{a densidade})$.<br/>$C = 10 \\cdot 98 \\cdot 1,8$<br/>$C = 980 \\cdot 1,8 = \\mark{1764 \\text{ g/L}}$.<br/>É um ácido absurdamente forte, pesando quase 2 quilos em uma única garrafa pet de 1 Litro!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você esqueceu de multiplicar pela constante '10' da fórmula que arruma as unidades.<br/>• <strong>Se marcou B:</strong> Você fez $10 \\times 98$ e esqueceu de multiplicar pela densidade do líquido."
  },
  {
    "id": "q3-4-5",
    "text": "<strong>Mistura de Sais DIFERENTES (A Pegadinha dos Íons).</strong><br/><br/>Você tem dois béqueres com volumes iguais ($100 \\text{ mL}$). O Béquer 1 tem $1 \\text{ mol/L}$ de $NaCl$. O Béquer 2 tem $1 \\text{ mol/L}$ de $CaBr_2$. Você joga os dois num tanque maior. As moléculas vão se separar na água: O primeiro solta $Na^+$ e $Cl^-$. O segundo solta $Ca^{2+}$ e $Br^-$. O que acontece com a concentração inicial desses íons todos agora que eles estão juntos?",
    "context": "💡 <strong>Contexto Prático:</strong> Mistura sem íon comum e sem reação. Eles não interagem. É como juntar uma sala com 10 meninos com outra sala de mesmo tamanho com 10 meninas. Ninguém sumiu, mas agora o salão é o dobro do tamanho.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se você não tem reação, a única coisa que aconteceu com TODOS eles é que o volume onde eles boiam DOBROU. O que acontece com toda concentração quando o volume dobra?",
    "options": [
      {
        "id": "a",
        "text": "As concentrações dobram."
      },
      {
        "id": "b",
        "text": "As concentrações não mudam, pois os sais são inertes entre si."
      },
      {
        "id": "c",
        "text": "As concentrações caem pela metade, pois cada íon sofreu uma diluição simples quando os líquidos se juntaram.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A concentração zera porque formam precipitado imediatamente."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Quando você junta dois copos do mesmo tamanho, o volume final dobra ($100\\text{mL} + 100\\text{mL} = 200\\text{mL}$). Como os íons NÃO reagem entre si, não há perda de massa. Eles apenas foram <mark>diluídos</mark> na água extra que chegou do outro copo. Logo, o Sódio que era 1 mol/L passa a ser $0,5 \\text{ mol/L}$ no tanque final!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O volume dobrou. Se o espaço aumenta, a concentração cai, não sobe.<br/>• <strong>Se marcou B:</strong> Se a massa não muda, mas a piscina de água aumenta de tamanho, a concentração MUDOU sim (pra menos)."
  },
  {
    "id": "q3-4-6",
    "text": "<strong>Evaporação Brutal para Molaridade.</strong><br/><br/>O professor te entrega uma bacia de $5 \\text{ Litros}$ de água com $200 \\text{ gramas}$ de Hidróxido de Sódio ($NaOH$, $MM = 40 \\text{ g/mol}$) dissolvidos. A Molaridade disso aí é rala ($1 \\text{ mol/L}$). Ele te lança um desafio prático: 'Acenda o fogareiro e evapore essa água até que a concentração final da bacia passe a ser de exatos $5 \\text{ mol/L}$'. Qual deve ser o VOLUME FINAL da água que deve sobrar na bacia?",
    "context": "💡 <strong>Contexto Prático:</strong> Se você sabe quantos MOLS tem lá dentro (que nunca evaporam), basta pegar a fórmula da molaridade $M = n / V$ e usar ela de trás para frente para achar o Volume que você quer que sobre.",
    "hint": "⚠️ <strong>Dica rápida:</strong> 200g de NaOH são quantos mols? ($n = 200/40 = 5 \\text{ mols}$). Você tem 5 Mols de soluto! A sua meta é chegar na Molaridade (M) igual a 5. Jogue na fórmula: $5 = 5 / V$. Qual o V?",
    "options": [
      {
        "id": "a",
        "text": "1 Litro.",
        "correct": true
      },
      {
        "id": "b",
        "text": "2 Litros."
      },
      {
        "id": "c",
        "text": "0,5 Litros."
      },
      {
        "id": "d",
        "text": "10 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> <br/>Passo 1: O pó ($NaOH$) pesa $40\\text{g}$. Como ele jogou $200\\text{g}$, ele botou $5 \\text{ Mols}$ inquebráveis lá dentro.<br/>Passo 2: O alvo é a concentração $M = 5 \\text{ mol/L}$.<br/>Passo 3: Molaridade = n / V $\\rightarrow$ $5 = 5 / V$ $\\rightarrow$ $V = 5 / 5 = \\mark{1 \\text{ Litro}}$.<br/>Você vai ter que ferver a água até secar quase tudo, sobrando só $1 \\text{ Litro}$ na bacia!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B ou C:</strong> Você se enrolou na matemática básica. Se você quer ter 5 mols a cada 1 Litro, e na sua mão você tem exatos 5 mols, você só precisa de 1 Litro pra abrigar eles.<br/>• <strong>Se marcou D:</strong> 10 Litros exigiria que você botasse mais água (diluição), sendo que a questão mandou evaporar (concentrar)."
  },
  {
    "id": "q3-4-7",
    "text": "<strong>PPM no Fundo do Rio (Matemática com Toneladas).</strong><br/><br/>A indústria criminosa vazou e um laudo ambiental avisa: 'O Rio Amazonas atingiu a marca de $2 \\text{ ppm}$ de Mercúrio ($Hg$) na água'. Descobre-se nas câmeras de segurança que a empresa despejou clandestinamente exatos $2 \\text{ kg}$ ($2000 \\text{ gramas}$) de Mercúrio puro no rio. Sabendo que $2 \\text{ ppm}$ significa '2 gramas do veneno em 1 Milhão de gramas de água', qual é a massa absurda de água do rio que foi contaminada por esses 2 quilinhos de mercúrio?",
    "context": "💡 <strong>Contexto Prático:</strong> PPM é uma Regra de Três! Se a proporção que estragou o rio é de 2 gramas para cada milhão... os 2000 gramas que o criminoso jogou estragaram quantos milhões?",
    "hint": "⚠️ <strong>Dica rápida:</strong><br/>2 gramas de Veneno ------- estragam 1.000.000 gramas de Água.<br/>2000 gramas de Veneno --- estragam X gramas de Água. É só multiplicar os números!",
    "options": [
      {
        "id": "a",
        "text": "2 milhões de gramas (2 Toneladas)."
      },
      {
        "id": "b",
        "text": "1 bilhão de gramas (1.000 Toneladas).",
        "correct": true
      },
      {
        "id": "c",
        "text": "1 milhão de gramas (1 Tonelada)."
      },
      {
        "id": "d",
        "text": "500.000 gramas (Meia Tonelada)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Regra de Três do PPM:<br/>$2\\text{g (Hg)} \\longrightarrow 1.000.000\\text{g (Água)}$<br/>$2000\\text{g (Hg)} \\longrightarrow X$<br/>$2 \\cdot X = 2000 \\cdot 1.000.000$<br/>$2X = 2.000.000.000$<br/>$X = \\mark{1.000.000.000 \\text{ de gramas de água contaminada}}$.<br/>Isso dá a monstruosidade de 1000 Toneladas de água poluída por causa de um balde de 2 quilos do metal.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou C:</strong> Você não converteu os $2 \\text{ kg}$ para gramas ($2000$) antes de jogar na fórmula, usando apenas '2' e cortando os zeros.<br/>• <strong>Se marcou D:</strong> Você inverteu a divisão cruzada da matemática."
  },
  {
    "id": "q3-4-8",
    "text": "<strong>Densidade de Álcool no Sangue (Bafômetro Químico).</strong><br/><br/>Você toma $500 \\text{ mL}$ de um vinho. O rótulo diz que o vinho tem $10\\% \\text{ v/v}$ (Volume por Volume) de álcool puro. Como a porcentagem é de 10%, isso significa que você engoliu $50 \\text{ mL}$ de álcool puro. Porém, o médico quer saber a MASSA (em gramas) de álcool que entrou no seu fígado. Se a densidade do álcool puro é de $0,8 \\text{ g/mL}$, quantos gramas bateram no seu corpo?",
    "context": "💡 <strong>Contexto Prático:</strong> Densidade serve pra transformar o volume (espaço do líquido) no peso real dele. Fórmula: $m = d \\cdot V$.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O volume de álcool puro na sua barriga é de 50 mL. Se CADA $1 \\text{ mL}$ pesa $0,8 \\text{ gramas}$, quanto pesam os 50 mL juntos?",
    "options": [
      {
        "id": "a",
        "text": "50 gramas."
      },
      {
        "id": "b",
        "text": "80 gramas."
      },
      {
        "id": "c",
        "text": "40 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "500 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Passo 1: Qual o volume que você engoliu de veneno puro? $10\\%$ de $500\\text{mL} = 50 \\text{ mL}$.<br/>Passo 2: Transformando volume em peso usando a Densidade. $d = m / V \\rightarrow 0,8 = m / 50$. <br/>Passo 3: Multiplicando: $m = 0,8 \\times 50 = \\mark{40 \\text{ gramas}}$ de álcool bruto destruindo suas células hepáticas.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que Álcool pesa igual a Água ($1 \\text{ mL} = 1 \\text{g}$). Mas o álcool é mais leve que a água (ele tem densidade 0,8).<br/>• <strong>Se marcou B:</strong> Você só somou os números perdidão na conta.<br/>• <strong>Se marcou D:</strong> Você multiplicou a densidade pelo volume do vinho TODO ($500 \\text{ mL}$), esquecendo que o vinho é $90\\%$ água e o médico queria só o peso do álcool."
  },
  {
    "id": "q3-4-9",
    "text": "<strong>Achando as Frações Molares (Média = 1).</strong><br/><br/>Um tanque de oxigenação hospitalar tem uma mistura de $2 \\text{ mols}$ de Oxigênio ($O_2$) e $8 \\text{ mols}$ de Hélio ($He$). O total de mols lá dentro é 10. Você é encarregado de calcular a Fração Molar do Oxigênio ($X_o$) e a Fração Molar do Hélio ($X_h$). Pela lei suprema das frações da química, se você somar essas duas frações finais, qual OBRIGATORIAMENTE deve ser o resultado final dessa soma?",
    "context": "💡 <strong>Contexto Prático:</strong> A Fração Molar é a porcentagem decimal (a fatia de pizza). O Oxigênio é dono de uma fatia ($2/10$), o Hélio é dono da outra fatia ($8/10$). Juntando as fatias, a gente forma a pizza...",
    "hint": "⚠️ <strong>Dica rápida:</strong> O $O_2$ é $0,2$ ($20\\%$). O Hélio é $0,8$ ($80\\%$). Some $0,2$ com $0,8$. Isso sempre dá o número que representa 'o pote todo'.",
    "options": [
      {
        "id": "a",
        "text": "A soma deve dar 10, que é o número de mols."
      },
      {
        "id": "b",
        "text": "A soma deve dar 1 (que representa 100% da mistura).",
        "correct": true
      },
      {
        "id": "c",
        "text": "A soma deve dar 0, pois eles são gases em equilíbrio."
      },
      {
        "id": "d",
        "text": "A soma deve dar 100, referenciando o volume."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Lei cravada: Em qualquer sistema fechado, a soma das Frações Molares ($X_1 + X_2 + X_3\\dots$) será **SEMPRE EXATAMENTE IGUAL A 1**! <br/>O '1' em decimais significa a totalidade, os $100\\%$ do recipiente. Aqui, $0,2 + 0,8 = \\mark{1}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> 10 é o 'n' (número de mols), que é absoluto. A Fração ($X$) é um número RELATIVO que mede a fatia do todo, variando sempre entre 0 e 1.<br/>• <strong>Se marcou C:</strong> Se a soma der zero, você estava estudando um tanque de vácuo sem nada dentro.<br/>• <strong>Se marcou D:</strong> Cuidado, 100 é usado se for expresso formalmente como Porcentagem (%), mas a 'Fração' Molar nua e crua trabalha no formato decimal (base 1)."
  },
  {
    "id": "q3-4-10",
    "text": "<strong>Misturando Mesmos Solutos com Alvo Fixo.</strong><br/><br/>Em uma prova prática, você recebe um frasco A com solução a $20 \\text{ g/L}$ e um frasco B com solução a $80 \\text{ g/L}$. O professor quer que você misture os dois numa jarra para criar exatos $3 \\text{ Litros}$ de uma solução final de $60 \\text{ g/L}$. Isso parece impossível, mas a matemática do $C_1 V_1 + C_2 V_2 = C_f V_f$ resolve. Sabendo que o Volume do A mais o Volume do B tem que dar 3 Litros ($V_a + V_b = 3$), quanto de líquido A você vai ter que jogar na jarra?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a álgebra do ENEM! Você sabe que o alvo é 60 (mais perto do 80). Então você já sabe que vai usar MUITO MAIS líquido do pote B do que do pote A.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Equação: $20 \\cdot V_a + 80 \\cdot (3 - V_a) = 60 \\cdot 3$. <br/>$20 V_a + 240 - 80 V_a = 180$. <br/>$240 - 60 V_a = 180 \\rightarrow 60 = 60 V_a$. Ache o $V_a$!",
    "options": [
      {
        "id": "a",
        "text": "1 Litro do A.",
        "correct": true
      },
      {
        "id": "b",
        "text": "1,5 Litros do A."
      },
      {
        "id": "c",
        "text": "2 Litros do A."
      },
      {
        "id": "d",
        "text": "3 Litros inteiros do A."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> Resolvemos a álgebra avançada:<br/>Substituímos o Volume do B por $(3 - V_a)$, já que o total é 3.<br/>$20\\cdot V_a + 80\\cdot(3 - V_a) = 60\\cdot(3)$<br/>$20 V_a + 240 - 80 V_a = 180$<br/>$60 V_a = 60 \\rightarrow V_a = \\mark{1 \\text{ Litro}}$.<br/>(Você vai jogar 1 Litro do A e 2 Litros do forte B para atingir a meta dos 60g/L).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Colocar meio a meio (1,5 L de cada) resultaria numa média aritmética exata: $(20+80)/2 = 50 \\text{ g/L}$, e não os 60 da meta!<br/>• <strong>Se marcou C:</strong> Se botasse muito mais do suco fraco (A), a concentração iria despencar para mais perto do 20 (cairia para 40 g/L)."
  },
  {
    "id": "q3-4-11",
    "text": "<strong>Molaridade a partir do Número de Moléculas.</strong><br/><br/>Um pesquisador analisa $500 \\text{ mL}$ ($0,5 \\text{ L}$) de uma amostra de sangue e diz que lá dentro existem impressionantes $6,02 \\times 10^{22}$ moléculas de Glicose isoladas. Sabemos pela Constante de Avogadro que um Mol cravado equivale a $6,02 \\times 10^{23}$ moléculas. Para classificar a diabetes do paciente, qual é a Molaridade (mol/L) dessa Glicose no sangue analisado?",
    "context": "💡 <strong>Contexto Prático:</strong> Aqui você não tem Gramas. Você tem o número de partículas contadas a dedo! Descubra quantos Mols são isso (dica: é menos de um mol), e divida pelo Volume em litros.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O mol oficial tem o expoente 23. A sua amostra tem expoente 22 (tem um zero a menos). Logo, sua amostra vale $0,1 \\text{ mol}$. Agora divida $0,1 \\text{ mol}$ por $0,5 \\text{ Litros}$.",
    "options": [
      {
        "id": "a",
        "text": "0,1 mol/L."
      },
      {
        "id": "b",
        "text": "1 mol/L."
      },
      {
        "id": "c",
        "text": "0,2 mol/L.",
        "correct": true
      },
      {
        "id": "d",
        "text": "2 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Passo 1: Transformar moléculas em mols. Se a sua quantidade está elevada a 22, você tem um zero a menos que o 23 do Avogadro. Você tem exatamente $\\mark{0,1 \\text{ mol}}$ de soluto em mãos.<br/>Passo 2: Fórmula M = n / V. <br/>$M = 0,1 / 0,5$<br/>$M = \\mark{0,2 \\text{ mol/L}}$. Uma conta de mestre que derruba 80% dos candidatos no vestibular!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou o número de Mols ($0,1$) e achou que a conta tinha acabado. O 'L' da Molaridade exige que você divida pelo volume ($0,5 \\text{ L}$) que o médico te deu!<br/>• <strong>Se marcou B:</strong> Você errou a matemática das potências e achou que a amostra inteira tinha 1 mol cravado.<br/>• <strong>Se marcou D:</strong> Você multiplicou o $0,1$ pelo volume em vez de dividi-lo."
  },
  {
    "id": "q3-4-12",
    "text": "<strong>Evaporação Fina para o Ponto de Saturação.</strong><br/><br/>O sal da sua casa tem um 'Coeficiente de Solubilidade' de $30 \\text{ g} / 100 \\text{ mL}$ (Ou seja, $100 \\text{ mL}$ de água dissolvem no máximo $30 \\text{ gramas}$ de sal e ponto final). Um aluno desatento fez uma solução insaturada e fraca: Jogou apenas $15 \\text{ gramas}$ de sal em $100 \\text{ mL}$ de água. O professor mandou ele ferver a água até a solução se tornar perfeitamente SATURADA. Quantos mililitros (mL) de água esse aluno vai ter que evaporar na panela?",
    "context": "💡 <strong>Contexto Prático:</strong> Saturada é o limite! Se $30 \\text{g}$ de sal precisam de $100 \\text{ mL}$ de água para bater o limite... $15 \\text{g}$ (que é a metade do sal) vai bater o limite em quantos mL de água?",
    "hint": "⚠️ <strong>Dica rápida:</strong> O sal dele (15g) atinge a saturação (ficar apertado) quando tiver apenas 50 mL de água em volta dele. Mas a panela tem 100 mL de água rala. Quanta água ele tem que expulsar da panela para sobrar só 50 mL?",
    "options": [
      {
        "id": "a",
        "text": "Evaporar 100 mL."
      },
      {
        "id": "b",
        "text": "Evaporar 15 mL."
      },
      {
        "id": "c",
        "text": "Evaporar 30 mL."
      },
      {
        "id": "d",
        "text": "Evaporar 50 mL.",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> A matemática do limite!<br/>Se $30 \\text{ gramas}$ exigem $100 \\text{ mL}$ para saturar.<br/>Os $15 \\text{ gramas}$ que ele jogou exigem apenas $50 \\text{ mL}$ para saturar.<br/>Como a panela tem $100 \\text{ mL}$ lá dentro com o sal perdido no meio, o aluno precisa <mark>ferver e matar 50 mL de água</mark> (Evaporar 50). Ficarão os $15\\text{g}$ do sal num restinho de $50 \\text{mL}$ super salgados da panela.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Secaria a panela totalmente e viraria o sal num bloco de pedra.<br/>• <strong>Se marcou B:</strong> Você apenas marcou o número da massa do sal por preguiça de fazer a conta do volume.<br/>• <strong>Se marcou C:</strong> Você marcou o número de solubilidade máxima lá do enunciado de propósito, não resolvendo a regra de três da evaporação."
  }
] },
        { id: "p3-5", title: "Fase 5: Domínio Total", description: "Prova final do módulo.", locked: false, questions: [
  {
    "id": "q3-5-1",
    "text": "<strong>Mistura com Excesso: A Batalha Injusta.</strong><br/><br/>Você tem um tanque e joga lá dentro 200 mL de Ácido Clorídrico ($HCl$) com concentração de 0,5 mol/L. Em seguida, joga 300 mL de Hidróxido de Sódio ($NaOH$) com concentração de 0,2 mol/L. A reação entre eles é de 1 para 1. Essa não é uma mistura perfeita! Alguém vai 'sobrar' vivo no tanque. Após a guerra (neutralização), quem sobreviveu e qual é a concentração final dessa substância no novo tanque?",
    "context": "💡 <strong>Contexto Prático (ENEM Clássico):</strong> Descubra a 'munição' de cada um primeiro. Munição = $C \\times V$ (Ache o número de mols). Quem tiver mais mols, ganha a guerra. O que sobrar, você divide pelo volume total da piscina (500 mL).",
    "hint": "⚠️ <strong>Dica rápida:</strong> Mols do Ácido = $0,5 \\times 0,2\\text{L} = 0,1 \\text{ mol}$. Mols da Base = $0,2 \\times 0,3\\text{L} = 0,06 \\text{ mol}$. O Ácido ganha! $0,1 - 0,06 = 0,04 \\text{ mol}$ de Ácido sobrou. Agora divida isso pelo volume total (0,5 L).",
    "options": [
      {
        "id": "a",
        "text": "Sobrou Base, com concentração final de 0,04 mol/L."
      },
      {
        "id": "b",
        "text": "A mistura ficou perfeitamente neutra."
      },
      {
        "id": "c",
        "text": "Sobrou Ácido, com concentração final de 0,08 mol/L.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Sobrou Ácido, com concentração final de 0,04 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) Ácido: $0,5 \\times 0,2 = 0,1 \\text{ mol}$.<br/>2) Base: $0,2 \\times 0,3 = 0,06 \\text{ mol}$.<br/>3) Guerra: O ácido neutraliza a base, mas $\\mark{\\text{sobram } 0,04 \\text{ mols de Ácido}}$.<br/>4) A piscina agora tem $500 \\text{ mL}$ ($0,5 \\text{ L}$). A nova concentração é $0,04 / 0,5 = \\mark{0,08 \\text{ mol/L}}$. O tanque ficou ácido!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que o maior Volume (300mL) ganha a guerra. Errado! Quem ganha é quem tem mais MOLS.<br/>• <strong>Se marcou B:</strong> Eles não eram iguais em Mols, logo alguém tinha que sobrar.<br/>• <strong>Se marcou D:</strong> Você achou os Mols que sobraram ($0,04$) mas esqueceu de calcular a Molaridade (dividir pelo volume final da mistura)!"
  },
  {
    "id": "q3-5-2",
    "text": "<strong>A Fórmula dos Deuses: Rótulo para Molaridade.</strong><br/><br/>No laboratório, o frasco de Ácido Sulfúrico ($H_2SO_4$, Massa Molar = $98 \\text{ g/mol}$) diz: 'Pureza de $98\\%$ em massa e densidade de $1,8 \\text{ g/cm}^3$'. O professor manda você calcular a Molaridade (mol/L) direto desse rótulo. A 'Fórmula do Pijama' salva vidas aqui: $M = (10 \\cdot T \\cdot d) / MM$. Aplicando esse atalho ninja, qual é a Molaridade monstruosa desse ácido concentrado?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa fórmula emenda a Concentração Comum com a Molaridade de uma vez só. $T$ é a porcentagem (98), $d$ é a densidade (1,8) e $MM$ é a massa da tabela (98).",
    "hint": "⚠️ <strong>Dica rápida:</strong> $M = (10 \\times 98 \\times 1,8) / 98$. Tem um '98' multiplicando em cima e um '98' dividindo embaixo. Você nem precisa de calculadora para essa!",
    "options": [
      {
        "id": "a",
        "text": "1,8 mol/L."
      },
      {
        "id": "b",
        "text": "18 mol/L.",
        "correct": true
      },
      {
        "id": "c",
        "text": "98 mol/L."
      },
      {
        "id": "d",
        "text": "17,6 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Substituindo na fórmula mágica: $M = (10 \\cdot 98 \\cdot 1,8) / 98$. Você corta o $98$ de cima com o $98$ de baixo (Simplificação matemática). Sobra apenas $10 \\times 1,8 = \\mark{18 \\text{ mol/L}}$. É um ácido absurdamente denso e letal!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você esqueceu a constante universal '10' da fórmula, que serve exatamente para alinhar as unidades de cm³ para Litros.<br/>• <strong>Se marcou C:</strong> Você marcou a pureza como se fosse a molaridade, ignorando a fórmula.<br/>• <strong>Se marcou D:</strong> Você se atrapalhou nas contas de multiplicação e divisão com decimais."
  },
  {
    "id": "q3-5-3",
    "text": "<strong>Evaporação para Precipitar (Coeficiente de Solubilidade).</strong><br/><br/>A regra de saturação do sal da sua cozinha a 20ºC é $36\\text{g} / 100\\text{mL}$. Se passar disso, o sal empedra no fundo. Você preparou uma panela com $500 \\text{ mL}$ de água e jogou $108 \\text{ gramas}$ de sal dentro. Dissolveu tudo perfeitamente (Insaturada). Mas você ligou o fogo e a água começou a evaporar. Quando o volume da água na panela chegar a qual marca o sal vai COMEÇAR a empedrar no fundo?",
    "context": "💡 <strong>Contexto Prático:</strong> O sal está confortável. Mas se a água secar demais, ele perde o espaço dele e vai pro fundo. A regra é: Se $36\\text{g}$ precisam de $100\\text{mL}$ pra viver... $108\\text{g}$ precisam de quanto?",
    "hint": "⚠️ <strong>Dica rápida:</strong> O seu sal (108g) é o triplo da receita base (36g). Logo, ele precisa do triplo de água da receita base para se manter dissolvido. O triplo de 100mL é...?",
    "options": [
      {
        "id": "a",
        "text": "100 mL."
      },
      {
        "id": "b",
        "text": "200 mL."
      },
      {
        "id": "c",
        "text": "300 mL.",
        "correct": true
      },
      {
        "id": "d",
        "text": "500 mL."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>$36\\text{g}$ --------- exigem $100\\text{mL}$ de água no mínimo.<br/>$108\\text{g}$ ------- exigem $X$.<br/>$36X = 10800 \\rightarrow X = \\mark{300 \\text{ mL}}$.<br/>Se a panela cair pra $299 \\text{ mL}$ ou menos, o sal não aguenta e começa a formar pedras no fundo!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> 100 mL seguram apenas 36g. Se a água caísse pra 100mL, uma montanha gigante de sal iria pro fundo.<br/>• <strong>Se marcou B:</strong> Erro no cálculo da regra de três ($108 / 36 = 3$, e não $2$).<br/>• <strong>Se marcou D:</strong> 500 mL é o volume original que você fez. Nele estava super diluído e confortável, não estava no limite da saturação."
  },
  {
    "id": "q3-5-4",
    "text": "<strong>Mistura Sólida para Subir Concentração (O Suco Ralo).</strong><br/><br/>Você tem uma jarra com $500 \\text{ mL}$ ($0,5 \\text{ L}$) de suco, mas ele está numa concentração fraca de $1 \\text{ mol/L}$. Você quer transformar essa jarra em um suco super forte de $3 \\text{ mol/L}$, mas sem acender o fogo e sem mudar o volume de água. Quantos MOLS de PÓ de suco (soluto sólido) você precisa jogar ali dentro para atingir seu objetivo?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a 'Diluição Inversa'. Você quer aumentar a nota! Ache quantos mols você já tem na jarra. Depois, descubra quantos mols o 'suco forte' exige para aquele volume. A diferença é o que você tem que jogar!",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>1) O que você tem: $M = 1$, $V = 0,5$. ($n = 1 \\times 0,5 = 0,5 \\text{ mol}$ no pote).<br/>2) O que você quer: $M = 3$, $V = 0,5$. ($n = 3 \\times 0,5 = 1,5 \\text{ mol}$ de alvo).<br/>Se você tem 0,5 e quer chegar a 1,5, falta colocar quanto?",
    "options": [
      {
        "id": "a",
        "text": "Falta colocar 1 mol de pó.",
        "correct": true
      },
      {
        "id": "b",
        "text": "Falta colocar 2 mols de pó."
      },
      {
        "id": "c",
        "text": "Falta colocar 3 mols de pó."
      },
      {
        "id": "d",
        "text": "Falta colocar 0,5 mols de pó."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> <br/>Mols Atuais: $1 \\text{ mol/L} \\times 0,5 \\text{ L} = 0,5 \\text{ mol}$ já estão lá nadando.<br/>Mols Necessários para o alvo: $3 \\text{ mol/L} \\times 0,5 \\text{ L} = 1,5 \\text{ mols}$ exigidos.<br/>A matemática da cozinha: $1,5 \\text{ exigido} - 0,5 \\text{ que já tem} = \\mark{1 \\text{ mol a ser adicionado}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você subtraiu as molaridades ($3 - 1 = 2$) e usou como resposta. Você não coloca 'Molaridade' no pote com a mão, você coloca massa/mols.<br/>• <strong>Se marcou C:</strong> Você olhou para a meta (3 mol/L) e ignorou o volume de meio litro que a jarra tem.<br/>• <strong>Se marcou D:</strong> Isso é o que você já tinha no pote, se jogar só mais isso a jarra não atinge a meta estipulada."
  },
  {
    "id": "q3-5-5",
    "text": "<strong>A Matemática do Soro Fisiológico (ENEM).</strong><br/><br/>O Soro Fisiológico hospitalar é uma solução aquosa de Cloreto de Sódio ($NaCl$, Massa Molar = $58,5 \\text{ g/mol}$) com concentração exata de $0,9\\% \\text{ m/v}$ (massa/volume). O paciente tomou exatos $2 \\text{ Litros}$ de soro na veia durante a madrugada. A enfermeira te pergunta: 'Quantos MOLS inteiros de Sal (NaCl) entraram no sangue desse paciente?'. O que você responde?",
    "context": "💡 <strong>Contexto Prático:</strong> Passo 1: Traduzir a porcentagem. $0,9\\% \\text{ m/v}$ significa $0,9 \\text{ gramas}$ em cada $100 \\text{ mL}$. Passo 2: Achar quantos gramas entraram nos $2 \\text{ Litros}$ inteiros. Passo 3: Passar as gramas totais para mols.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se tem $0,9\\text{g}$ em $100\\text{mL}$, em $1000\\text{mL}$ (1 Litro) tem $9\\text{g}$. No soro dele de $2 \\text{ Litros}$, foram $18\\text{g}$ de sal pro corpo. Divida essa massa (18) pela Massa Molar (58,5) para achar os mols!",
    "options": [
      {
        "id": "a",
        "text": "Cerca de 0,15 mols."
      },
      {
        "id": "b",
        "text": "Cerca de 0,30 mols.",
        "correct": true
      },
      {
        "id": "c",
        "text": "1,8 mols."
      },
      {
        "id": "d",
        "text": "0,9 mols."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Questão digna de nota mil! <br/>1) $0,9\\% \\text{ m/v}$ = $0,9\\text{g}$ em $100 \\text{ mL}$ = $9\\text{g}$ em $1 \\text{ Litro}$.<br/>2) Ele tomou $2 \\text{ Litros}$, então engoliu $18 \\text{ gramas}$ de sal puro.<br/>3) Transformando em mol: $n = m / MM \\rightarrow 18 / 58,5 = \\mark{\\text{Aproximadamente } 0,30 \\text{ mols}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você calculou os mols para apenas 1 Litro de soro (9/58,5 = 0,15), mas o paciente tomou 2 Litros.<br/>• <strong>Se marcou C:</strong> Você apenas brincou com a vírgula das 18 gramas. Gramas não é igual a Mols.<br/>• <strong>Se marcou D:</strong> Você pegou o número da porcentagem do rótulo e colou o nome 'mols' do lado na preguiça!"
  },
  {
    "id": "q3-5-6",
    "text": "<strong>A Fração Molar Combinada.</strong><br/><br/>Você tem uma solução feita misturando $20 \\text{ gramas}$ de Hidróxido de Sódio ($NaOH$, $MM = 40 \\text{ g/mol}$) com $36 \\text{ gramas}$ de Água pura ($H_2O$, $MM = 18 \\text{ g/mol}$). A Fração Molar foca apenas na quantidade de MOLÉCULAS. Qual é a Fração Molar APENAS do soluto ($NaOH$) nessa mistura?",
    "context": "💡 <strong>Contexto Prático:</strong> Você precisa converter as massas para mols primeiro! Ache os mols do NaOH, ache os mols da água. Depois aplique a regra da fatia de pizza (Mols do NaOH divididos pelos Mols Totais da mistura).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Mols de NaOH = $20 / 40 = 0,5 \\text{ mol}$.<br/>Mols de Água = $36 / 18 = 2 \\text{ mols}$.<br/>Mols totais do pote = $2 + 0,5 = 2,5 \\text{ mols}$.<br/>Fração do NaOH = $0,5 / 2,5$. Qual o valor?",
    "options": [
      {
        "id": "a",
        "text": "0,2",
        "correct": true
      },
      {
        "id": "b",
        "text": "0,8"
      },
      {
        "id": "c",
        "text": "0,5"
      },
      {
        "id": "d",
        "text": "20"
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> <br/>Mols Soluto: $n_1 = 20 / 40 = 0,5$.<br/>Mols Solvente: $n_2 = 36 / 18 = 2,0$.<br/>Mols Totais: $2,5$.<br/>Fração Molar do Soluto ($X_1$) = $0,5 / 2,5 = \\mark{0,2}$. (Significa que de todas as moléculas no copo, 20% são de NaOH).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Esse $0,8$ é a Fração Molar da ÁGUA ($2,0 / 2,5$). Lembre-se, a soma das duas dá sempre $1$ ($0,2 + 0,8 = 1$).<br/>• <strong>Se marcou C:</strong> Você parou na primeira conta! Achou o número de mols do NaOH e achou que a Fração Molar era a mesma coisa.<br/>• <strong>Se marcou D:</strong> Você usou a MASSA (20g) em vez dos mols. Fração molar odeia gramas!"
  },
  {
    "id": "q3-5-7",
    "text": "<strong>Misturando Soluções com Íons Comuns Diferentes.</strong><br/><br/>Um aluno superdotado mistura $100 \\text{ mL}$ de $NaCl$ a $2 \\text{ mol/L}$ com $100 \\text{ mL}$ de $CaCl_2$ a $1 \\text{ mol/L}$. O volume total agora é $200 \\text{ mL}$ ($0,2 \\text{ L}$). Ele quer saber a concentração TOTAL do íon CLORETO ($Cl^-$) na piscina inteira. Lembre-se: o $CaCl_2$ solta DOIS cloros na água! Qual a concentração final exata de Cloro?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a mistura de Íons Comuns Nível Ouro! Calcule a carga militar de cada um. <br/>Tanque 1 manda $0,1\\text{L} \\times 2 \\text{mol/L}$ = $0,2 \\text{ mols}$ de Cloro.<br/>Tanque 2 manda $0,1\\text{L} \\times 1 \\text{mol/L}$, mas solta o DOBRO de cloro porque é $CaCl_2$!",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Tanque 1 contribui com 0,2 mols de Cloro.<br/>Tanque 2 contribui com $0,1 \\times 1 \\times 2 = 0,2 \\text{ mols}$ de Cloro.<br/>O tanque novo tem $0,4 \\text{ mols}$ totais de cloro afogados em $0,2 \\text{ Litros}$ totais de água. Qual a nova concentração ($M = n / V$)?",
    "options": [
      {
        "id": "a",
        "text": "1,5 mol/L (A média)."
      },
      {
        "id": "b",
        "text": "2 mol/L.",
        "correct": true
      },
      {
        "id": "c",
        "text": "4 mol/L."
      },
      {
        "id": "d",
        "text": "3 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> É um malabarismo químico! <br/>Cloro da Fonte A: $C \\times V \times 1 = 2 \\times 0,1 \\times 1 = 0,2 \\text{ mols}$.<br/>Cloro da Fonte B: $C \\times V \times \\mark{2} = 1 \\times 0,1 \\times \\mark{2} = 0,2 \\text{ mols}$.<br/>Cloro Total = $0,4 \\text{ mols}$.<br/>Volume Total = $0,2 \\text{ Litros}$.<br/>Concentração Final = $0,4 / 0,2 = \\mark{2 \\text{ mol/L de Cloro}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você fez uma média aritmética burra, ignorando que o $CaCl_2$ tem munição dupla de Cloro no núcleo dele.<br/>• <strong>Se marcou C:</strong> Você somou as molaridades iniciais direto ($2 + 2$) sem diluir no novo volume ($200 \\text{ mL}$) do tanque combinado."
  },
  {
    "id": "q3-5-8",
    "text": "<strong>Titulação com Comprimido Antiácido (Sólido x Líquido).</strong><br/><br/>Um aluno quer testar se um comprimido de Leite de Magnésia ($Mg(OH)_2$, Base Forte, $MM = 58 \\text{ g/mol}$) presta. Ele esmaga o comprimido na água. Ele gasta exatos $40 \\text{ mL}$ ($0,04 \\text{ L}$) de um Ácido Clorídrico ($HCl$) de $0,5 \\text{ mol/L}$ na bureta para neutralizar todo o pó branco. Sabendo que 1 molécula de $Mg(OH)_2$ neutraliza exatas 2 moléculas de $HCl$, quantas GRAMAS pesava esse comprimido de Base?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa cai em toda prova de farmácia. Calcule quantos Mols de ácido caíram da torneira ($n = M \\cdot V$). A base exigia dois ácidos pra morrer. Logo, a quantidade da base é a metade da do ácido.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Mols do Ácido = $0,5 \\times 0,04 = 0,02 \\text{ mols}$ gastos. Como a proporção é 1 Base para 2 Ácidos, os mols da Base são apenas 0,01. Multiplique esses 0,01 mols da base pela sua Massa Molar (58) para achar o peso do comprimido!",
    "options": [
      {
        "id": "a",
        "text": "1,16 gramas."
      },
      {
        "id": "b",
        "text": "0,01 gramas."
      },
      {
        "id": "c",
        "text": "0,58 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "5,8 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) Ácido usado: $0,5 \\text{ mol/L} \\times 0,04 \\text{L} = 0,02 \\text{ mols}$ de $HCl$.<br/>2) A base é $Mg(OH)_2$. Ela tem dois 'OH'. A estequiometria manda: A base é a METADE do ácido gasto. Logo, temos $\\mark{0,01 \\text{ mols}}$ de base no comprimido.<br/>3) Peso: $m = n \\times MM \\rightarrow 0,01 \\times 58 = \\mark{0,58 \\text{ gramas}}$ (ou 580 mg).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você esqueceu a proporção 1:2. Achou que era 1 pra 1, usou $0,02 \\text{ mols}$ de base e o peso deu o dobro.<br/>• <strong>Se marcou B:</strong> Você parou na metade da questão, achou os mols ($0,01$) da base mas esqueceu de passar para GRAMAS usando a Massa Molar ($58$).<br/>• <strong>Se marcou D:</strong> Você errou a casa da vírgula nas multiplicações decimais!"
  },
  {
    "id": "q3-5-9",
    "text": "<strong>Diluição Assassina: Achando a Água Adicionada.</strong><br/><br/>Um tanque industrial possui $200 \\text{ Litros}$ de suco concentrado a $50 \\text{ g/L}$. O engenheiro precisa que esse suco saia nas garrafas com apenas $10 \\text{ g/L}$. Usando $C_1 \\cdot V_1 = C_2 \\cdot V_2$, você descobre que o Volume Final ($V_2$) do tanque deve ser de $1000 \\text{ Litros}$. A pergunta da prova é a pegadinha: QUANTOS LITROS DE ÁGUA o engenheiro teve que adicionar no tanque para atingir essa marca?",
    "context": "💡 <strong>Contexto Prático:</strong> O vestibular ama essa pegadinha. O $V_2$ da fórmula te dá a água TOTAL da mistura. Mas a água que você 'ADICIONOU' é a diferença entre a água que já estava lá ($V_1$) e a água final ($V_2$).",
    "hint": "⚠️ <strong>Dica rápida:</strong> O tanque já tinha $200 \\text{ Litros}$. A fórmula disse que ele tem que chegar a $1000 \\text{ Litros}$ cheios. Quanto de água ele teve que injetar lá dentro para a marca subir do 200 até o 1000?",
    "options": [
      {
        "id": "a",
        "text": "1000 Litros de água."
      },
      {
        "id": "b",
        "text": "800 Litros de água.",
        "correct": true
      },
      {
        "id": "c",
        "text": "1200 Litros de água."
      },
      {
        "id": "d",
        "text": "200 Litros de água."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> A fórmula te diz o Volume Final ($1000 \\text{ L}$). Mas a pergunta é 'Quanto de água foi <mark>adicionada</mark>'. Se o tanque já começava marcando $200 \\text{ L}$, o engenheiro só precisou jogar mais $\\mark{800 \\text{ Litros}}$ da torneira para o nível bater nos $1000$ ideais. Cuidado redobrado com a leitura da pergunta no Enem!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você caiu na pegadinha mais mortífera. O $V_2$ da fórmula é 1000. Mas 1000 é o total final, e não a 'mangueirada' extra que entrou!<br/>• <strong>Se marcou C:</strong> Você somou o 1000 com o 200.<br/>• <strong>Se marcou D:</strong> Esse é apenas o volume inicial do suco."
  },
  {
    "id": "q3-5-10",
    "text": "<strong>Mistura Álcool e Água (Efeito de Contração Volumétrica).</strong><br/><br/>Na escola, $100 \\text{ mL}$ de água + $100 \\text{ mL}$ de álcool dão $200 \\text{ mL}$ de solução. MAS, em uma prova universitária rigorosa (Realidade), se você misturar os dois, o volume final vai dar $196 \\text{ mL}$! Os $4 \\text{ mL}$ 'desapareceram'. Sem envolver buracos negros, por que o volume final de soluções reais com pontes de hidrogênio fortes NÃO é a soma perfeita dos volumes originais?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a 'Contração Volumétrica'. Água e Álcool se amam tanto, e suas ligações (Pontes de Hidrogênio) são tão fortes, que as moléculas se 'abraçam' mais forte do que faziam quando estavam sozinhas.",
    "hint": "⚠️ <strong>Dica rápida:</strong> As moléculas pequenas de água conseguem se espremer nos espaços vazios entre as moléculas grandonas do álcool, gerando uma compactação do líquido.",
    "options": [
      {
        "id": "a",
        "text": "Ocorreu a evaporação imediata de 4 mL de álcool."
      },
      {
        "id": "b",
        "text": "As moléculas de álcool destruíram as moléculas de água."
      },
      {
        "id": "c",
        "text": "As fortes interações intermoleculares (pontes de hidrogênio) e o arranjo espacial (uma molécula se encaixando no vazio da outra) causaram a Contração Volumétrica.",
        "correct": true
      },
      {
        "id": "d",
        "text": "A densidade da água muda dependendo do balão de vidro."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Na química pesada, Volumes NÃO são perfeitamente aditivos. Um copo de feijão + um copo de areia não dão 2 copos de mistura, dão menos, pois a areia entra nos buracos do feijão! A água (pequena) entra nos buracos da teia do Etanol (grande). Além disso, a <mark>Ponte de Hidrogênio</mark> puxa todo mundo para perto, 'encolhendo' a solução em $4 \\text{ mL}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O experimento é feito em recipiente fechado (balão volumétrico tapado), nada escapa pro ar.<br/>• <strong>Se marcou B:</strong> Água e Álcool não se anulam, são solventes irmãos que apenas se dissolvem maravilhosamente bem.<br/>• <strong>Se marcou D:</strong> A densidade do líquido não muda porque o copo de vidro quis."
  },
  {
    "id": "q3-5-11",
    "text": "<strong>Titulação de Retorno (A Arte de Voltar Atrás).</strong><br/><br/>Um aluno quer achar a quantidade de Calcário ($CaCO_3$, sólido) numa amostra suja. Ele joga $100 \\text{ mL}$ de $HCl$ $1 \\text{ mol/L}$ (um Excesso de ácido gigante) em cima da pedra. Todo o calcário reage, mas ainda SOBRA muito ácido vivo no copo. O aluno então pega uma Base ($NaOH$ $1 \\text{ mol/L}$) e titula o copo, gastando $30 \\text{ mL}$ de Base para zerar esse resto de ácido que sobrou. Quantos mL de Ácido foram consumidos APENAS pela pedra de Calcário?",
    "context": "💡 <strong>Contexto Prático:</strong> Isso é Titulação de Retorno! Eu jogo 100 soldados de ácido. A pedra mata alguns, mas sobram outros vivos. Eu uso a Base para contar os que sobraram vivos (30 soldados). Se eu mandei 100 e a base achou 30 vivos... quantos morreram na pedra?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Você jogou 100 mL de HCl no total. O gasto de NaOH te avisou que 30 mL desse ácido não fizeram nada (sobraram). Faça a subtração e ache a cota do calcário.",
    "options": [
      {
        "id": "a",
        "text": "30 mL."
      },
      {
        "id": "b",
        "text": "100 mL."
      },
      {
        "id": "c",
        "text": "70 mL.",
        "correct": true
      },
      {
        "id": "d",
        "text": "130 mL."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Ácido Total Adicionado = $100 \\text{ mL}$.<br/>Ácido que SOBROU sem reagir com a pedra (neutralizado depois pela base) = $30 \\text{ mL}$.<br/>Ácido que efetivamente CUSTOU para destruir a pedra: $100 - 30 = \\mark{70 \\text{ mL}}$. (E é com esse '70' que ele vai fazer as contas de peso da pedra!).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> 30 mL foi a SOBRA de ácido (o que não reagiu com a pedra).<br/>• <strong>Se marcou B:</strong> 100 mL foi o TOTAL que você jogou no balde no começo. É óbvio que foi demais.<br/>• <strong>Se marcou D:</strong> Você somou os volumes, o que é um erro de raciocínio. A base veio para contar a sobra, não para ajudar o ácido."
  },
  {
    "id": "q3-5-12",
    "text": "<strong>Molaridade de Água do Mar (O Fim das Contas).</strong><br/><br/>A água do mar aberto possui uma densidade média de $1,02 \\text{ g/mL}$ e contém cerca de $3,5\\% \\text{ em massa}$ de vários sais (vamos assumir que seja $100\\%$ Cloreto de Sódio ($NaCl$, $MM = 58,5 \\text{ g/mol}$) para facilitar). Se o Enem pedir a MOLARIDADE absurda desse mar gigante usando nossa Fórmula de Ouro ($M = 10 \\cdot T \\cdot d / MM$), qual será o valor aproximado?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é para fechar o módulo! Aplique direto o 'Cheat Code'. $T = 3,5$, $d = 1,02$, $MM = 58,5$.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Numerador: $10 \\times 3,5 \\times 1,02$ = $\\approx 35,7$. Denominador: $58,5$. <br/>Divida $35,7$ por $58,5$. Vai dar um número menor que 1. Qual alternativa parece certa?",
    "options": [
      {
        "id": "a",
        "text": "Aproximadamente 0,6 mol/L.",
        "correct": true
      },
      {
        "id": "b",
        "text": "Aproximadamente 1,0 mol/L."
      },
      {
        "id": "c",
        "text": "Aproximadamente 3,5 mol/L."
      },
      {
        "id": "d",
        "text": "Aproximadamente 35 mol/L."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> <br/>$M = (10 \\cdot T \\cdot d) / MM$<br/>$M = (10 \\cdot 3,5 \\cdot 1,02) / 58,5$<br/>$M = 35,7 / 58,5 = \\mark{0,61 \\text{ mol/L}}$.<br/>A água do oceano tem uma concentração de Sódio consideravelmente alta (0,6 Molar), o que explica a morte das células humanas por desidratação (osmose) se você beber ela!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Erro no arredondamento mental. $35$ dividido por $58$ não chega nem perto de 1 inteiro.<br/>• <strong>Se marcou C:</strong> Você jogou a porcentagem da massa ($3,5\\%$) como se fosse a Molaridade direta, ignorando todo o peso do sal e a densidade da água.<br/>• <strong>Se marcou D:</strong> Você achou o valor da Concentração Comum em g/L ($35,7 \\text{ g/L}$) e esqueceu de dividir pela Massa Molar no final da fórmula para converter pra Mols."
  }
] }
      ]
    },
    {
      id: "gases",
      title: "Termodinâmica de Gases",
      icon: "wind",
      phases: [
        {
          id: "p4-1",
          title: "Fase 1: Diagnóstico Inicial",
          description: "Leis dos Gases Ideais.",
          locked: false,
          questions: [
            {
              id: "q4-1",
              text: "Um gás ideal ocupa 20L a 27ºC. Qual será o volume se a temperatura subir para 327ºC, mantendo a pressão constante?",
              data: "K = ºC + 273",
              context: "💡 Entenda o Contexto: Se você esquenta um balão, ele incha (volume aumenta). Mas cuidado com a temperatura!",
              hint: "Transforme Celsius para Kelvin (K = C + 273). Use V1/T1 = V2/T2.",
              options: [
                { id: "a", text: "40L", correct: true },
                { id: "b", text: "20L" },
                { id: "c", text: "242L" },
                { id: "d", text: "10L" }
              ],
              explanation: "T1 = 27 + 273 = 300K. T2 = 327 + 273 = 600K. A temperatura dobrou (300K -> 600K). Como V e T são proporcionais (isobárica), o volume também dobra. 20L x 2 = <mark>40L</mark>."
            },
            {
              id: "q4-2",
              text: "Um cilindro de oxigênio hospitalar tem volume fixo. Se a temperatura do ambiente aumentar, o que acontece com a pressão interna?",
              context: "💡 Entenda o Contexto: Imagine uma panela de pressão fechada no fogo. O espaço é o mesmo, mas as moléculas estão mais agitadas.",
              hint: "Volume constante (Isocórica). P e T são proporcionais.",
              options: [
                { id: "a", text: "A pressão diminui." },
                { id: "b", text: "A pressão aumenta.", correct: true },
                { id: "c", text: "A pressão permanece constante." },
                { id: "d", text: "O volume aumenta." }
              ],
              explanation: "Em uma transformação isocórica (volume constante), se a temperatura aumenta, a energia cinética das moléculas aumenta, colidindo mais forte com as paredes, logo a <mark>pressão aumenta</mark>."
            },
            {
              id: "q4-3",
              text: "Se você apertar uma seringa tampada (diminuir o volume) sem mudar a temperatura, o que acontece com a pressão do gás lá dentro?",
              context: "💡 Entenda o Contexto: Você está espremendo as mesmas moléculas em um espaço menor. Elas vão bater mais nas paredes.",
              hint: "Lei de Boyle. P e V são inversamente proporcionais.",
              options: [
                { id: "a", text: "A pressão aumenta.", correct: true },
                { id: "b", text: "A pressão diminui." },
                { id: "c", text: "A pressão não muda." },
                { id: "d", text: "A temperatura aumenta muito." }
              ],
              explanation: "Pela Lei de Boyle (Isotérmica), se o volume diminui, a <mark>pressão aumenta</mark> proporcionalmente."
            },
            {
              id: "q4-4",
              text: "Quantos mols de gás existem em um recipiente de 8,2 L, a 127ºC e 4 atm de pressão?",
              data: "R = 0,082 atm.L/mol.K",
              context: "💡 Entenda o Contexto: Usando a equação geral dos gases para contar as partículas.",
              hint: "PV = nRT. Não esqueça de passar a temperatura para Kelvin!",
              options: [
                { id: "a", text: "1 mol", correct: true },
                { id: "b", text: "2 mols" },
                { id: "c", text: "10 mols" },
                { id: "d", text: "0,5 mol" }
              ],
              explanation: "T = 127 + 273 = 400K. PV = nRT -> 4 * 8,2 = n * 0,082 * 400. 32,8 = n * 32,8. Logo, n = <mark>1 mol</mark>."
            },
            {
              id: "q4-5",
              text: "Nas CNTP, 1 mol de qualquer gás ocupa 22,4 L. Qual o volume de 0,5 mol de H₂ nas CNTP?",
              context: "💡 Entenda o Contexto: Metade da quantidade, metade do espaço.",
              hint: "Regra de três simples.",
              options: [
                { id: "a", text: "11,2 L", correct: true },
                { id: "b", text: "22,4 L" },
                { id: "c", text: "44,8 L" },
                { id: "d", text: "5,6 L" }
              ],
              explanation: "Se 1 mol ocupa 22,4 L, então 0,5 mol ocupa a metade: <mark>11,2 L</mark>."
            },
            {
              id: "q4-6",
              text: "Em uma mistura gasosa contendo 2 mols de Hélio e 3 mols de Neônio, a pressão total é 5 atm. Qual a pressão parcial do Hélio?",
              context: "💡 Entenda o Contexto: Cada gás empurra as paredes proporcionalmente à sua quantidade. O Hélio é 2/5 da gangue.",
              hint: "Fração molar do He = 2 / (2+3). P(He) = X(He) * P(total).",
              options: [
                { id: "a", text: "1 atm" },
                { id: "b", text: "2 atm", correct: true },
                { id: "c", text: "3 atm" },
                { id: "d", text: "5 atm" }
              ],
              explanation: "Fração molar do He = 2/5 = 0,4. Pressão parcial = 0,4 * 5 atm = <mark>2 atm</mark>."
            },
            {
              id: "q4-7",
              text: "Qual gás se difunde (espalha) mais rapidamente no ar: Hidrogênio (H₂, 2 g/mol) ou Oxigênio (O₂, 32 g/mol)?",
              context: "💡 Entenda o Contexto: Quem corre mais: o magrinho ou o gordinho? O mais leve é mais rápido.",
              hint: "Lei de Graham. Menor massa molar = Maior velocidade.",
              options: [
                { id: "a", text: "O₂" },
                { id: "b", text: "H₂", correct: true },
                { id: "c", text: "Ambos têm a mesma velocidade." },
                { id: "d", text: "Depende da pressão." }
              ],
              explanation: "Pela Lei de Graham, a velocidade de difusão é inversamente proporcional à raiz quadrada da massa molar. O <mark>H₂</mark> é muito mais leve, logo, mais rápido."
            },
            {
              id: "q4-8",
              text: "Por que a panela de pressão cozinha os alimentos mais rápido?",
              context: "💡 Entenda o Contexto: A tampa não deixa o vapor sair, a pressão sobe. Com pressão alta, a água ferve a mais de 100ºC.",
              hint: "Aumenta a temperatura de ebulição da água.",
              options: [
                { id: "a", text: "Porque diminui a temperatura de ebulição da água." },
                { id: "b", text: "Porque aumenta a pressão e, consequentemente, a temperatura de ebulição da água.", correct: true },
                { id: "c", text: "Porque o fogo fica mais forte." },
                { id: "d", text: "Porque diminui a pressão interna." }
              ],
              explanation: "O aumento da pressão sobre o líquido eleva seu ponto de ebulição. A água ferve a cerca de 120ºC, cozinhando o alimento <mark>mais rápido</mark>."
            },
            {
              id: "q4-9",
              text: "A Hipótese de Avogadro afirma que volumes iguais de gases diferentes, nas mesmas condições de temperatura e pressão, contêm:",
              context: "💡 Entenda o Contexto: Se as caixas têm o mesmo tamanho e as condições são iguais, cabe o mesmo número de 'bolinhas' (moléculas), não importa a cor da bolinha.",
              hint: "Mesmo número de moléculas.",
              options: [
                { id: "a", text: "A mesma massa." },
                { id: "b", text: "O mesmo número de moléculas.", correct: true },
                { id: "c", text: "A mesma densidade." },
                { id: "d", text: "O mesmo tipo de átomo." }
              ],
              explanation: "Avogadro postulou que volumes iguais de gases quaisquer, nas mesmas CNTP, contêm o <mark>mesmo número de moléculas</mark>."
            },
            {
              id: "q4-10",
              text: "Em um gráfico Pressão x Volume (PV), uma curva isotérmica (temperatura constante) tem qual formato?",
              context: "💡 Entenda o Contexto: Se você aperta (V diminui), a pressão sobe. É uma curva suave (hipérbole).",
              hint: "Uma hipérbole equilátera.",
              options: [
                { id: "a", text: "Uma reta crescente." },
                { id: "b", text: "Uma reta constante." },
                { id: "c", text: "Uma hipérbole.", correct: true },
                { id: "d", text: "Uma parábola." }
              ],
              explanation: "Como P e V são inversamente proporcionais (P = k/V), o gráfico é uma <mark>hipérbole</mark>."
            },
            {
              id: "q4-11",
              text: "Um gás real se comporta como gás ideal preferencialmente em quais condições?",
              context: "💡 Entenda o Contexto: Para o gás ser 'ideal' (livre), as moléculas devem estar longe umas das outras e correndo muito.",
              hint: "Baixa pressão (longe) e Alta temperatura (rápido).",
              options: [
                { id: "a", text: "Alta pressão e baixa temperatura." },
                { id: "b", text: "Baixa pressão e alta temperatura.", correct: true },
                { id: "c", text: "Alta pressão e alta temperatura." },
                { id: "d", text: "Baixa pressão e baixa temperatura." }
              ],
              explanation: "Em <mark>baixa pressão</mark> (volume grande, moléculas afastadas) e <mark>alta temperatura</mark> (alta energia cinética, interações desprezíveis), o gás real se aproxima do ideal."
            }
          ]
        },
        { id: "p4-2", title: "Fase 2: Aprofundamento", description: "Exercícios de fixação.", locked: false, questions: [
  {
    "id": "q4-2-1",
    "text": "<strong>O Segredo do Bolo (Decomposição Térmica).</strong><br/><br/>Para o bolo crescer, a receita usa Fermento Químico (Bicarbonato de Sódio - $NaHCO_3$). No calor do forno, ele sofre a reação: $2 \\text{ NaHCO}_3 \\rightarrow 1 \\text{ Na}_2\\text{CO}_3 + 1 \\text{ CO}_2 + 1 \\text{ H}_2\\text{O}$. É o gás $CO_2$ que estufa a massa! Sabendo que a Massa Molar do Bicarbonato é $84 \\text{ g/mol}$ e a do $CO_2$ é $44 \\text{ g/mol}$, quantos gramas de gás carbônico ($CO_2$) serão produzidos se você assar exatos $168 \\text{ gramas}$ de Bicarbonato?",
    "context": "💡 <strong>Contexto Prático:</strong> Olhe sempre o número grande na frente (coeficiente)! A receita pede DUAS vezes o Bicarbonato para formar UMA vez o gás. Multiplique o peso do Bicarbonato (84) por 2 antes de fazer a regra de três.",
    "hint": "⚠️ <strong>Dica rápida:</strong> A equação diz: $2 \\times 84\\text{g}$ de fermento formam $1 \\times 44\\text{g}$ de gás.<br/>Ou seja, $168\\text{g}$ de fermento formam... opa, a questão perguntou exatamente para 168g! A conta já está pronta!",
    "options": [
      {
        "id": "a",
        "text": "88 gramas."
      },
      {
        "id": "b",
        "text": "44 gramas.",
        "correct": true
      },
      {
        "id": "c",
        "text": "22 gramas."
      },
      {
        "id": "d",
        "text": "168 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> A equação balanceada salva vidas! O '2' na frente do $NaHCO_3$ significa que a receita usa 2 mols dele. $2 \\times 84 = 168 \\text{ gramas}$. Do outro lado, sai 1 mol de $CO_2$ ($1 \\times 44 = \\mark{44 \\text{ gramas}}$). O bolo fica fofinho!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você esqueceu de ler o '1' na frente do CO2 e multiplicou tudo por 2 sem motivo.<br/>• <strong>Se marcou C:</strong> Você achou que era 1 mol de Bicarbonato pra 1 mol de Gás, ignorando o balanceamento da equação ($2 \\rightarrow 1$).<br/>• <strong>Se marcou D:</strong> Pela lei de Lavoisier a massa se conserva, mas o Bicarbonato se divide em TRÊS coisas diferentes, não vira apenas gás!"
  },
  {
    "id": "q4-2-2",
    "text": "<strong>A Química Salvando Vidas (O Airbag do Carro).</strong><br/><br/>Quando o carro bate, uma faísca elétrica ativa a Azida de Sódio ($NaN_3$, $MM = 65 \\text{ g/mol}$), que explode virando Gás Nitrogênio ($N_2$) para inflar o airbag em milissegundos. A reação é: $2 \\text{ NaN}_3 \\rightarrow 2 \\text{ Na} + 3 \\text{ N}_2$. Se o fabricante colocar $130 \\text{ gramas}$ de Azida de Sódio no volante, quantos LITROS de Gás Nitrogênio vão estourar na sua cara, considerando as CNTP?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a 'Ponte 2'. De um lado você usa Gramas (sólido), do outro você usa Litros (gás nas CNTP). Lembre que nas CNTP, 1 mol de gás = $22,4 \\text{ Litros}$.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O $NaN_3$ pesa 65. A receita pede $2 \\text{ mols}$ dele ($2 \\times 65 = 130\\text{g}$). Isso forma $3 \\text{ mols}$ de $N_2$. A questão já te deu os 130g! Quanto valem 3 mols de gás em Litros? ($3 \\times 22,4$)",
    "options": [
      {
        "id": "a",
        "text": "22,4 Litros."
      },
      {
        "id": "b",
        "text": "44,8 Litros."
      },
      {
        "id": "c",
        "text": "67,2 Litros.",
        "correct": true
      },
      {
        "id": "d",
        "text": "130 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Linha da Receita: $2 \\times 65\\text{g}$ ($130\\text{g}$) $\\rightarrow$ formam $3 \\times 22,4 \\text{ L}$ ($67,2 \\text{ L}$).<br/>Como a fábrica colocou exatamente os $130 \\text{ gramas}$, o airbag vai inflar ocupando exatos $\\mark{67,2 \\text{ Litros}}$ de espaço na sua cara para te proteger da batida!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que formava apenas 1 mol de gás ($22,4\\text{L}$). Olhe o número grande '3' na frente do $N_2$!<br/>• <strong>Se marcou B:</strong> Você viu o '2' do $NaN_3$ e multiplicou o volume por 2. Quem manda no volume final é o coeficiente do Gás, que é 3."
  },
  {
    "id": "q4-2-3",
    "text": "<strong>Reagente Limitante (A Lógica do Churrasco).</strong><br/><br/>Imagine a reação: $1 \\text{ Pão} + 1 \\text{ Hambúrguer} \\rightarrow 1 \\text{ Sanduíche}$. Se você tem 10 Pães e apenas 8 Hambúrgueres, você só consegue fazer 8 Sanduíches. Sobram 2 Pães (Reagente em Excesso). O Hambúrguer foi o 'Reagente Limitante'. Na química: $1 \\text{ C} + 1 \\text{ O}_2 \\rightarrow 1 \\text{ CO}_2$. Sabendo que 1 mol de Carbono (C) pesa 12g, e 1 mol de Oxigênio ($O_2$) pesa 32g, o que acontece se você misturar $12 \\text{ gramas}$ de Carbono com $50 \\text{ gramas}$ de Oxigênio?",
    "context": "💡 <strong>Contexto Prático:</strong> A natureza não faz mágica. A reação obedece à receita original! 12 de C só 'puxam' 32 de O2. Quem você colocou a mais na panela vai ficar sobrando no fundo.",
    "hint": "⚠️ <strong>Dica rápida:</strong> A proporção ideal é 12 para 32. Você colocou o 12 certinho, mas 'exagerou' e colocou 50 de oxigênio. Quem vai ditar a parada da reação? O Carbono, que vai acabar primeiro!",
    "options": [
      {
        "id": "a",
        "text": "O Carbono é o Limitante, e sobrarão 18 gramas de Oxigênio sem reagir.",
        "correct": true
      },
      {
        "id": "b",
        "text": "O Oxigênio é o Limitante, pois 50 é maior que 12."
      },
      {
        "id": "c",
        "text": "Formarão 62 gramas de Gás Carbônico, pois tudo se mistura."
      },
      {
        "id": "d",
        "text": "A reação não acontece pois a proporção não foi exata."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> O Carbono ($12\\text{g}$) consumiu os $32\\text{g}$ de Oxigênio dele e acabou (Ele limitou a festa). Você tinha jogado $50\\text{g}$ de oxigênio lá dentro. A sobra (excesso) é simples: $50 - 32 = \\mark{18 \\text{ gramas de Oxigênio sobrando no ar}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> O nome 'limitante' não é pra quem é o maior número! Limitante é quem acaba primeiro e trava a reação.<br/>• <strong>Se marcou C:</strong> Você somou $12 + 50$. Lembre-se, o excesso não vira produto! Só vão se formar os $44\\text{g}$ ($12+32$) que a receita de Proust permite."
  },
  {
    "id": "q4-2-4",
    "text": "<strong>Limitante e Excesso com Cálculos: Ácido e Base.</strong><br/><br/>A reação é $1 \\text{ HCl} + 1 \\text{ NaOH} \\rightarrow 1 \\text{ NaCl} + 1 \\text{ H}_2\\text{O}$.<br/>$1 \\text{ mol}$ de Ácido ($36,5\\text{g}$) precisa de $1 \\text{ mol}$ de Base ($40\\text{g}$) para gerar $1 \\text{ mol}$ de Sal ($58,5\\text{g}$). Um aluno distraído joga num balde $36,5 \\text{ gramas}$ de Ácido e absurdos $80 \\text{ gramas}$ de Base. Quantos gramas EXATOS de sal ($NaCl$) ele vai conseguir produzir?",
    "context": "💡 <strong>Contexto Prático:</strong> Regra fundamental da estequiometria: NUNCA faça a regra de três usando o número do Reagente em Excesso, ele vai mentir pra você! Faça a conta usando quem vai acabar primeiro (o limitante).",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Ácido (36,5) é o limitante, ele só tinha força pra reagir com 40g de base. Ele é o 'chefe'. Siga a linha dele na receita: $36,5\\text{g}$ de ácido geram $58,5\\text{g}$ de Sal. O que o '80' que ele jogou altera nisso? Nada!",
    "options": [
      {
        "id": "a",
        "text": "117 gramas."
      },
      {
        "id": "b",
        "text": "58,5 gramas.",
        "correct": true
      },
      {
        "id": "c",
        "text": "80 gramas."
      },
      {
        "id": "d",
        "text": "116,5 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Receita: $36,5 \\rightarrow$ pede $40 \\rightarrow$ dá $58,5$.<br/>Ele tinha: $36,5$. Acabou na hora! Gerou seus $\\mark{58,5 \\text{ gramas}}$ de Sal cravados.<br/>A base extra ($40\\text{g}$ a mais) ficou lá boiando, sem ter ácido pra abraçar, não formando nada de produto extra.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você fez a regra de três com a Base ($80$ é o dobro de $40$, logo formaria o dobro de sal). ISSO É A ARMADILHA! A base estava sobrando (excesso), ela não determina o fim da reação.<br/>• <strong>Se marcou D:</strong> Você somou $36,5 + 80$. Mais uma vez, excesso não entra na conta do produto."
  },
  {
    "id": "q4-2-5",
    "text": "<strong>A Pureza do Reagente (O Minério Sujo).</strong><br/><br/>Uma indústria precisa derreter minério de ferro (Magnetita - $Fe_2O_3$, $MM = 160 \\text{ g/mol}$) em um alto-forno. Eles compram $200 \\text{ Toneladas}$ de minério bruto da pedreira. Mas o laboratório avisa que a PUREZA dessa pedra é de apenas $80\\%$ (ou seja, $20\\%$ da rocha é apenas terra inútil que não derrete). Quando o engenheiro for montar a Regra de Três da estequiometria, qual é a MASSA de Magnetita que ele realmente vai usar na conta como reagente?",
    "context": "💡 <strong>Contexto Prático:</strong> Barro não faz ferro! Você só pode calcular a reação química com a parte que é 'química pura'. O resto é peso morto.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O caminhão pesou 200 Toneladas na balança. Mas só 80% disso presta. Quanto é 80% de 200?",
    "options": [
      {
        "id": "a",
        "text": "200 Toneladas."
      },
      {
        "id": "b",
        "text": "160 Toneladas.",
        "correct": true
      },
      {
        "id": "c",
        "text": "40 Toneladas."
      },
      {
        "id": "d",
        "text": "80 Toneladas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Pureza é o primeiro passo de todos! <br/>$80\\%$ de $200 \\text{ Toneladas} = 0,8 \\times 200 = \\mark{160 \\text{ Toneladas}}$.<br/>O engenheiro joga as 40 toneladas de areia fora do cálculo e faz a Regra de Três inteira apenas começando pelo número 160.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Usar o peso 'sujo' na conta é erro fatal. A fábrica vai prometer pro cliente uma quantidade de ferro que não existe na vida real.<br/>• <strong>Se marcou C:</strong> 40 toneladas são as impurezas (areia) do lote!<br/>• <strong>Se marcou D:</strong> Você marcou o número da porcentagem (80) como se fosse a massa final, ignorando que o caminhão tinha 200 toneladas."
  },
  {
    "id": "q4-2-6",
    "text": "<strong>Rendimento da Reação (Quando a teoria decepciona).</strong><br/><br/>Pela regra de três que você fez no caderno, a sua reação química de laboratório tinha o dever de produzir exatamente $50 \\text{ gramas}$ de Aspirina (Isso é o Rendimento Teórico, os 100%). Mas você é um aluno um pouco desastrado: derramou líquido na mesa, o pó grudou no vidro, e no final, ao pesar a Aspirina seca, a balança marcou apenas $40 \\text{ gramas}$. Qual foi a Porcentagem de Rendimento REAL da sua reação?",
    "context": "💡 <strong>Contexto Prático:</strong> Rendimento é como uma nota de prova. A prova valia 50 pontos. Você conseguiu apenas 40. Qual foi o seu percentual de acerto?",
    "hint": "⚠️ <strong>Dica rápida:</strong> A conta é: $(\\text{O que você conseguiu} / \\text{O que a teoria prometeu}) \\times 100$. Ou seja: $(40 / 50) \\times 100$.",
    "options": [
      {
        "id": "a",
        "text": "100%"
      },
      {
        "id": "b",
        "text": "40%"
      },
      {
        "id": "c",
        "text": "80%",
        "correct": true
      },
      {
        "id": "d",
        "text": "20%"
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>$50\\text{g}$ ----- $100\\%$<br/>$40\\text{g}$ ----- $X\\%$<br/>$50X = 4000 \\rightarrow X = 400 / 5 = \\mark{80\\%}$.<br/>O seu laboratório teve um rendimento de $80\\%$. (Os outros $20\\%$ você jogou fora sem querer lavando as mãos!).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você viu o número $40$ e marcou $40\\%$. Cuidado, a base era $50$ e não $100$!<br/>• <strong>Se marcou D:</strong> $20\\%$ foi o que FULTOU (a perda, os 10 gramas de prejuízo). A questão pede o que RENDEU de verdade."
  },
  {
    "id": "q4-2-7",
    "text": "<strong>Rendimento Embutido no Início (A Pegadinha).</strong><br/><br/>O vestibular te dá uma questão invertida: A reação $A \\rightarrow B$ diz que $10 \\text{ gramas}$ de A deveriam formar $30 \\text{ gramas}$ de B. A prova avisa no começo: 'Atenção, o tanque do laboratório está velho e tem um rendimento fixo de apenas $50\\%$'. Você coloca os $10 \\text{ gramas}$ de A lá dentro e liga a máquina. Quanto de produto B sai na esteira final?",
    "context": "💡 <strong>Contexto Prático:</strong> Você descobre primeiro o 'Mundo Ideal' (quanto deveria sair). Depois, você bate a realidade nela: o tanque é ruim e só entrega a metade do que devia.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Mundo Ideal diz que sai 30g de B. Mas a máquina trabalha com $50\\%$ de preguiça. Qual é a metade de 30?",
    "options": [
      {
        "id": "a",
        "text": "30 gramas."
      },
      {
        "id": "b",
        "text": "15 gramas.",
        "correct": true
      },
      {
        "id": "c",
        "text": "60 gramas."
      },
      {
        "id": "d",
        "text": "5 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Teoria linda: $10\\text{g}$ faz $30\\text{g}$.<br/>Realidade cruel: Como o rendimento é de $50\\%$, você só tira $\\mark{15 \\text{ gramas}}$ de produto final da máquina! Em cálculos de rendimento, você acha o resultado normal e depois multiplica pela porcentagem de eficiência.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você ignorou o alerta de que o tanque era velho e ruim. Na química de indústrias, nunca se bate 100%.<br/>• <strong>Se marcou C:</strong> Você inverteu a conta e deu um 'boost' de $200\\%$ pra máquina! Rendimento sempre diminui o produto.<br/>• <strong>Se marcou D:</strong> Você cortou pela metade a massa do REAGENTE (A) antes da hora."
  },
  {
    "id": "q4-2-8",
    "text": "<strong>O Terror do Termita: Cargas Gigantes!</strong><br/><br/>Para soldar um trilho de trem quebrado no meio do nada, engenheiros usam a Reação de Termita (Fogo e alumínio). A equação é: $2 \\text{ Al} + 1 \\text{ Fe}_2\\text{O}_3 \\rightarrow 1 \\text{ Al}_2\\text{O}_3 + 2 \\text{ Fe}$. O ferro líquido sai pegando fogo para tapar o buraco. <br/>Massas: $Al = 27 \\text{ g/mol}$; $Fe = 56 \\text{ g/mol}$. <br/>Se o engenheiro acender um balde contendo exatos $54 \\text{ gramas}$ de pó de Alumínio (com óxido de sobra), quantos gramas de Ferro líquido ($Fe$) derreterão no trilho?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é uma regra de três dupla! A receita diz: $2 \\times 27\\text{g}$ de Al formam $2 \\times 56\\text{g}$ de Fe. Simplifique primeiro: O '2' da frente de ambos corta fora (proporção 1 pra 1 em mols).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>A receita diz: $54\\text{g}$ de Al ($2 \\times 27$) $\\rightarrow$ formam $112\\text{g}$ de Fe ($2 \\times 56$).<br/>O que a questão perguntou? Exatamente o que acontece se queimar 54g de Al. O número já tá lá!",
    "options": [
      {
        "id": "a",
        "text": "27 gramas."
      },
      {
        "id": "b",
        "text": "56 gramas."
      },
      {
        "id": "c",
        "text": "112 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "54 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Receita original: $2 \\text{ mols}$ de Al geram $2 \\text{ mols}$ de Fe.<br/>Peso original: $2 \\times 27 = 54\\text{g}$ de Al $\\rightarrow$ formam $2 \\times 56 = 112\\text{g}$ de Fe.<br/>Como o cara do trem jogou os mesmos $\\mark{54\\text{g}}$, a reação produziu os $\\mark{112 \\text{ gramas}}$ de ferro vulcânico cravados!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou B:</strong> Você usou a massa de 1 mol sozinho, e esqueceu de olhar o número grande '2' (coeficiente estequiométrico) na frente dos metais!<br/>• <strong>Se marcou D:</strong> Você assumiu que massas se transferem de metal pra metal sem mudar. Massas não se clonam, cada metal tem seu peso (Massa Molar) na tabela!"
  },
  {
    "id": "q4-2-9",
    "text": "<strong>Misturando Clapeyron sem ser nas CNTP.</strong><br/><br/>Na reação de eletrólise da água ($2 \\text{ H}_2\\text{O} \\rightarrow 2 \\text{ H}_2 + 1 \\text{ O}_2$), você conseguiu capturar exatos $2 \\text{ mols}$ do Gás Hidrogênio ($H_2$) em uma seringa de vidro duro. Diferente dos problemas fáceis, hoje o ar está fervendo a $300 \\text{ K}$ (Não é CNTP!), sob a pressão local de $1 \\text{ atm}$. Dado $R = 0,082$, qual será o VOLUME aproximado desses 2 mols de gás gerado na seringa?",
    "context": "💡 <strong>Contexto Prático:</strong> Estequiometria misturada com Física! Quando não é 0ºC, você não pode usar o '22,4 Litros'. Você é obrigado a apelar pro 'PV = nRT' com o número de mols que a química te deu.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Jogue tudo no $P \\cdot V = n \\cdot R \\cdot T$.<br/>$1 \\cdot V = 2 \\cdot 0,082 \\cdot 300$<br/>Multiplique o 300 por 2. Fica $600$. Multiplique $600$ por $0,082$.",
    "options": [
      {
        "id": "a",
        "text": "22,4 Litros."
      },
      {
        "id": "b",
        "text": "44,8 Litros."
      },
      {
        "id": "c",
        "text": "49,2 Litros.",
        "correct": true
      },
      {
        "id": "d",
        "text": "24,6 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>$P \\cdot V = n \\cdot R \\cdot T$<br/>$1 \\cdot V = 2 \\cdot 0,082 \\cdot 300$<br/>$V = 0,164 \\cdot 300 = \\mark{49,2 \\text{ Litros}}$. (Sendo quente, o gás estufa bem mais do que os $44,8L$ que daria se fosse no gelo).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou B:</strong> Você viu a palavra 'gás' e usou a decoreba das CNTP ($22,4$ ou $44,8$). CUIDADO! O texto gritou que o sol estava quente a 300K!<br/>• <strong>Se marcou D:</strong> Esse é o volume para apenas 1 Mol de gás a 300K. A eletrólise cuspiu 2 Mols de H2 na sua cara!"
  },
  {
    "id": "q4-2-10",
    "text": "<strong>Reagente Limitante Visual: Quantos Gols?</strong><br/><br/>Pense no balanceamento da síntese da água: $2 \\text{ H}_2 + 1 \\text{ O}_2 \\rightarrow 2 \\text{ H}_2\\text{O}$. <br/>Imagine isso como legos de montar. Pra montar DUAS moléculas de água, eu preciso encaixar QUATRO bloquinhos de Hidrogênio (que são 2 de $H_2$) com DOIS bloquinhos de Oxigênio (que são 1 de $O_2$).<br/>Se a professora colocar na sua mesa $\\textbf{6}$ caixas de $H_2$ e apenas $\\textbf{1}$ caixa de $O_2$, quantas caixas de água ($H_2O$) você consegue montar antes que as peças de um dos potes acabem?",
    "context": "💡 <strong>Contexto Prático:</strong> O ENEM adora desenho. O $O_2$ é o gargalo. Ele dita as regras. Cada 1 pacote de $O_2$ faz mágica com 2 de $H_2$ e monta a água. Se só tem 1 pacote dele, o resto do Hidrogênio fica no chão chorando.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Olhe pra receita: $1 \\text{ O}_2$ só aguenta segurar $2 \\text{ H}_2$ e monta $2 \\text{ H}_2\\text{O}$. Se a professora só te deu $1 \\text{ O}_2$, a sua fábrica para por aí. Quantas águas saíram?",
    "options": [
      {
        "id": "a",
        "text": "6 águas, pois o Hidrogênio manda."
      },
      {
        "id": "b",
        "text": "2 águas. O O2 é o limitante, ele acaba rápido e 4 caixas de H2 sobram de excesso inúteis na mesa.",
        "correct": true
      },
      {
        "id": "c",
        "text": "3 águas, a média das caixas."
      },
      {
        "id": "d",
        "text": "Nenhuma água, eles não reagem sem CNTP."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> $\\mark{\\text{Limitante Visual!}}$ O Oxigênio acabou super cedo. Aquele único pacote de $O_2$ abraçou 2 pacotes de $H_2$ e formou as $2$ moléculas de Água ($H_2O$). E os outros 4 potes de $H_2$ que a professora te deu? Excesso puro, não fazem nada se não tiver mais $O_2$ pra casar com eles.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você foi ganancioso e olhou para o número maior. Reação química não é somatória de tijolos avulsos, exige as pontes de atração entre ambos.<br/>• <strong>Se marcou C:</strong> Média aritmética não existe em montagem de moléculas com proporção travada."
  },
  {
    "id": "q4-2-11",
    "text": "<strong>Fotossíntese (Biologia abraça a Química).</strong><br/><br/>A reação mais importante da Terra é: $6 \\text{ CO}_2 + 6 \\text{ H}_2\\text{O} \\rightarrow 1 \\text{ C}_6\\text{H}_{12}\\text{O}_6 \\text{ (Glicose)} + 6 \\text{ O}_2$.<br/>A Massa Molar da fantástica Glicose ($C_6H_{12}O_6$) é de $180 \\text{ g/mol}$. A Massa Molar do gás carbônico ($CO_2$) é $44 \\text{ g/mol}$.<br/>Se uma pequena árvore produz $360 \\text{ gramas}$ de Glicose num dia ensolarado, quantos MOLS de Gás Carbônico ($CO_2$) ela teve que 'puxar' do ar poluído para conseguir esse feito?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é em duas etapas mentais! <br/>1) A árvore fez $360\\text{g}$ de glicose. A tabela diz que 1 mol é $180\\text{g}$. Logo, ela produziu 2 mols de glicose!<br/>2) Olhe a receita lá em cima: Para fazer 1 mol de glicose, a planta precisa sugar 6 mols de $CO_2$. Se a sua planta fez 2 mols...",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Receita de Deus: $6 \\text{ mols}$ de $CO_2$ $\\rightarrow$ Fazem $1 \\text{ mol}$ de Glicose.<br/>Sua árvore dobrou a meta (Fez 2 mols de Glicose, pois $360$ é o dobro de $180$). Quantos mols de $CO_2$ ela precisou sugar?",
    "options": [
      {
        "id": "a",
        "text": "6 mols."
      },
      {
        "id": "b",
        "text": "12 mols.",
        "correct": true
      },
      {
        "id": "c",
        "text": "2 mols."
      },
      {
        "id": "d",
        "text": "44 mols."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1) $360\\text{g}$ de glicose $= 2 \\text{ mols}$ da planta.<br/>2) A equação pede $\\textbf{6}$ $CO_2$ para cada $\\textbf{1}$ Glicose. A regra de três: $6 \\rightarrow 1$<br/>$X \\rightarrow 2$<br/>$X = \\mark{12 \\text{ Mols de } CO_2}$. A árvore puxou muito ar ruim pra fazer seu açúcar!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você olhou para a equação original e não acompanhou que a árvore da questão era mais forte e dobrou a meta de açúcar.<br/>• <strong>Se marcou C:</strong> Você marcou o número de mols da Glicose, e o vestibular perguntou a quantidade do Reagente gasoso ($CO_2$)."
  },
  {
    "id": "q4-2-12",
    "text": "<strong>A Combinação do Terror: Pureza + Rendimento Juntos!</strong><br/><br/>Você quer obter Prata pura ($Ag$). Você compra $100 \\text{ gramas}$ de uma rocha, mas sabe que ela só tem $\\textbf{50\\%}$ de pureza do sal que vira prata. A reação da quebra desse sal diz que: $50 \\text{ gramas}$ de sal PURO geram $20 \\text{ gramas}$ de Prata brilhante.<br/>O problema é que o seu forno é ruim e a reação tem um rendimento de apenas $\\textbf{50\\%}$. Misturando as perdas da rocha suja com as perdas do forno ruim, quantas gramas de Prata limpa vão cair na sua mão no final?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa cai no Enem todo ano. Resolva pela ordem natural dos fatos: 1º Limpe a pedra (Pureza de 50%). 2º Veja o quanto ela promete gerar na química (A conta principal). 3º Tire o pedágio do forno preguiçoso (Rendimento de 50%).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>1. Pedra era 100g, pureza é 50%. Sobrou só 50g úteis. <br/>2. A química promete: 50g úteis GERAM 20g de Prata.<br/>3. A promessa era boa, mas a máquina erra. Rendimento 50%. Tire 50% dos 20g de prata que você esperava.",
    "options": [
      {
        "id": "a",
        "text": "20 gramas."
      },
      {
        "id": "b",
        "text": "5 gramas."
      },
      {
        "id": "c",
        "text": "10 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "50 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Passo a Passo Triplo:<br/>1) Pureza: Dos $100\\text{g}$ da pedra, $50\\%$ é lixo. Você entrou na máquina com $50\\text{g}$ úteis.<br/>2) Teoria: A estequiometria prometeu que esses $50\\text{g}$ gerariam exatos $20\\text{g}$ de Prata.<br/>3) Rendimento: A máquina falhou e só entregou metade ($50\\%$) do prometido. Metade de $20\\text{g}$ = $\\mark{10 \\text{ gramas}}$ faturados!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você aplicou a pureza, mas ignorou que o forno era ruim e considerou rendimento de 100%.<br/>• <strong>Se marcou B:</strong> Você aplicou $50\\%$ de novo achando que precisava descontar dos 10g.<br/>• <strong>Se marcou D:</strong> Você jogou toda a pedra bruta (suja) e achou que a matemática de reagentes funcionava em barrancos!"
  }
] },
        { id: "p4-3", title: "Fase 3: Desafio Intermediário", description: "Aumentando a complexidade.", locked: false, questions: [
  {
    "id": "q4-3-1",
    "text": "<strong>Azia e o Leite de Magnésia (Neutralização).</strong><br/><br/>O suco gástrico do nosso estômago contém Ácido Clorídrico ($HCl$, $MM = 36,5 \\text{ g/mol}$). Quando você tem azia, toma Leite de Magnésia, que é Hidróxido de Magnésio ($Mg(OH)_2$, $MM = 58 \\text{ g/mol}$). A reação de alívio é: $1 \\text{ Mg(OH)}_2 + 2 \\text{ HCl} \\rightarrow 1 \\text{ MgCl}_2 + 2 \\text{ H}_2\\text{O}$. Se o seu estômago está 'queimando' com um excesso de exatos $0,1 \\text{ mol}$ de $HCl$, quantos GRAMAS de Leite de Magnésia você precisa engolir para neutralizar essa queimação perfeitamente?",
    "context": "💡 <strong>Contexto Prático:</strong> A estequiometria é a arte de ler a receita. A receita química diz: 1 molécula da Base precisa lutar contra 2 do Ácido. Ou seja, você sempre gasta METADE da quantidade de Base em relação ao Ácido.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Ácido tem 0,1 mol. Como a Base é metade, você precisa de 0,05 mols de Base. Agora, pegue esse 0,05 e multiplique pela Massa Molar da Base (58) para descobrir os gramas!",
    "options": [
      {
        "id": "a",
        "text": "5,8 gramas."
      },
      {
        "id": "b",
        "text": "2,9 gramas.",
        "correct": true
      },
      {
        "id": "c",
        "text": "11,6 gramas."
      },
      {
        "id": "d",
        "text": "0,05 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1) Pela equação: $2 \\text{ mols de HCl}$ exigem $1 \\text{ mol de Base}$.<br/>2) Seu estômago: $0,1 \\text{ mol de HCl}$ exige $X$.<br/>$X = 0,05 \\text{ mols}$ de Base ($Mg(OH)_2$).<br/>3) Transformando em massa: $m = n \\times MM \\rightarrow 0,05 \\times 58 = \\mark{2,9 \\text{ gramas}}$. Uma colherzinha de café já resolve sua azia!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que a proporção era 1 para 1 e multiplicou 0,1 direto por 58. Lembre do índice '2' no HCl!<br/>• <strong>Se marcou C:</strong> Você inverteu a proporção e multiplicou por 2, achando que precisava do DOBRO de base (0,2 mols).<br/>• <strong>Se marcou D:</strong> Você parou a conta no meio! 0,05 é o número de MOLS, mas a questão pediu em GRAMAS."
  },
  {
    "id": "q4-3-2",
    "text": "<strong>A Química da Cerveja e do Pão (Fermentação).</strong><br/><br/>Tanto o pão quanto a cerveja dependem do fungo <em>Saccharomyces cerevisiae</em>. Ele pega a Glicose ($C_6H_{12}O_6$, $MM = 180 \\text{ g/mol}$) e faz a Fermentação Alcoólica: $1 \\text{ Glicose} \\rightarrow 2 \\text{ Etanol} + 2 \\text{ CO}_2$. O gás carbônico ($CO_2$) é o que faz o pão inchar! Se o padeiro usar $90 \\text{ gramas}$ de Glicose na massa, qual será o VOLUME de gás carbônico gerado para inchar o pão, considerando que a padaria está nas CNTP?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa cai todo ano! É uma conta que mistura gramas de um lado com Litros (CNTP) do outro. Lembre-se que nas CNTP, cada 1 mol de gás = $22,4 \\text{ Litros}$.",
    "hint": "⚠️ <strong>Dica rápida:</strong> A receita diz: $180\\text{g}$ de Glicose (1 mol) $\\rightarrow$ formam $2 \\text{ mols}$ de Gás ($2 \\times 22,4 = 44,8\\text{L}$).<br/>O padeiro usou $90\\text{g}$ (que é exatamente a METADE da receita original). Logo, o volume de gás também cai pela metade!",
    "options": [
      {
        "id": "a",
        "text": "44,8 Litros."
      },
      {
        "id": "b",
        "text": "22,4 Litros.",
        "correct": true
      },
      {
        "id": "c",
        "text": "11,2 Litros."
      },
      {
        "id": "d",
        "text": "90 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Receita original: $180\\text{g}$ Glicose $\\rightarrow$ $2 \\text{ mols}$ de $CO_2$ ($44,8 \\text{ Litros}$).<br/>Como o padeiro usou $90\\text{g}$ (Metade de 180), ele vai produzir a METADE do gás.<br/>Metade de 44,8 = $\\mark{22,4 \\text{ Litros}}$. A massa do pão vai ficar enorme!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você calculou para 180g (1 mol inteiro de Glicose), esquecendo que o padeiro só usou 90g.<br/>• <strong>Se marcou C:</strong> Você cortou o volume pela metade duas vezes, ou esqueceu do número '2' na frente do $CO_2$ na equação.<br/>• <strong>Se marcou D:</strong> Você misturou a massa da glicose (90g) dizendo que era 90 Litros. Unidades diferentes não se transferem assim!"
  },
  {
    "id": "q4-3-3",
    "text": "<strong>Proporção Volumétrica (Lei de Gay-Lussac para Gases).</strong><br/><br/>Quando TODOS os participantes de uma reação são gases e estão na mesma temperatura e pressão, os coeficientes da equação não indicam apenas Mols, eles indicam diretamente o VOLUME! Veja a queima do Propano: $1 \\text{ C}_3\\text{H}_8 + 5 \\text{ O}_2 \\rightarrow 3 \\text{ CO}_2 + 4 \\text{ H}_2\\text{O}$. Sabendo dessa Lei de Gay-Lussac, se você queimar exatos $10 \\text{ Litros}$ de gás Propano, quantos Litros de Gás Oxigênio ($O_2$) o fogo vai puxar do ar para conseguir manter a chama acesa?",
    "context": "💡 <strong>Contexto Prático:</strong> Aqui não tem tabela periódica, não tem massa molar, não tem sofrimento! O número grande na frente da letra É o próprio litro. Se 1 gasta 5. Então 10 gastam...",
    "hint": "⚠️ <strong>Dica rápida:</strong> Olhe a proporção na equação: Para CADA 1 litro de Propano, o sistema DEVORA 5 litros de Oxigênio (relação 1 para 5). Você tem 10 litros de Propano. Multiplique por 5!",
    "options": [
      {
        "id": "a",
        "text": "5 Litros."
      },
      {
        "id": "b",
        "text": "10 Litros."
      },
      {
        "id": "c",
        "text": "50 Litros.",
        "correct": true
      },
      {
        "id": "d",
        "text": "22,4 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Para gases ideais, a estequiometria serve de espelho para o Volume. A relação é $\\textbf{1 para 5}$. <br/>$1 \\text{ Litro}$ de Combustível $\\rightarrow$ gasta $5 \\text{ Litros}$ de Oxigênio.<br/>$10 \\text{ Litros}$ de Combustível $\\rightarrow$ vão gastar $\\mark{50 \\text{ Litros}}$ de Oxigênio do ar para queimar tudo!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você marcou apenas o coeficiente do oxigênio isolado da equação e esqueceu de fazer a regra de três com os 10 Litros.<br/>• <strong>Se marcou B:</strong> Você achou que a proporção era 1 pra 1 (volumes iguais).<br/>• <strong>Se marcou D:</strong> Você tentou usar a regra de 22,4 L da CNTP. Em Lei Volumétrica de Gay-Lussac a gente não usa massa nem CNTP, usa a proporção direta das linhas!"
  },
  {
    "id": "q4-3-4",
    "text": "<strong>Reagente Limitante e Excesso na Síntese da Amônia.</strong><br/><br/>A produção de Amônia para fertilizantes é a reação química que mantém a humanidade viva: $1 \\text{ N}_2 + 3 \\text{ H}_2 \\rightarrow 2 \\text{ NH}_3$.<br/>Massas: $N_2 = 28 \\text{ g/mol}$; $H_2 = 2 \\text{ g/mol}$.<br/>No reator industrial, o engenheiro despeja $28 \\text{ gramas}$ de Gás Nitrogênio e $12 \\text{ gramas}$ de Gás Hidrogênio. Um deles está sobrando. Qual deles é o reagente LIMITANTE (o que acaba primeiro e trava a máquina) e quantos gramas de Amônia ($NH_3$) ele consegue fabricar?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a conta mais temida! Descubra de quem é a culpa primeiro. A receita diz: $28\\text{g}$ de $N_2$ PRECISAM EXATAMENTE de $6\\text{g}$ de $H_2$ (pois $3 \\times 2\\text{g} = 6\\text{g}$). Mas o engenheiro jogou 12g de $H_2$!",
    "hint": "⚠️ <strong>Dica rápida:</strong> O $N_2$ pedia 6g de Hidrogênio. O engenheiro jogou 12g. Então o Hidrogênio está em EXCESSO (vai sobrar). Quem acaba primeiro é o $N_2$ ($28\\text{g}$). Use ele para fazer a conta da Amônia final ($2 \\text{ mols de } NH_3 = 2 \\times 17 = 34\\text{g}$).",
    "options": [
      {
        "id": "a",
        "text": "O Hidrogênio é o limitante, formando 68 gramas de Amônia."
      },
      {
        "id": "b",
        "text": "O Nitrogênio é o limitante, formando 34 gramas de Amônia.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Ambos acabam juntos, formando 40 gramas de Amônia."
      },
      {
        "id": "d",
        "text": "O Nitrogênio é o limitante, formando 17 gramas de Amônia."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1) A Receita Original: $28\\text{g}$ de $N_2$ + $6\\text{g}$ de $H_2$ $\\rightarrow$ gera $34\\text{g}$ de $NH_3$.<br/>2) A Realidade: Você tem $28\\text{g}$ de $N_2$ e $12\\text{g}$ de $H_2$.<br/>3) O Veredito: O Nitrogênio ($28\\text{g}$) consome suas $6\\text{g}$ de $H_2$ e acaba! Ele é o $\\mark{\\text{LIMITANTE}}$. O resto do $H_2$ ($6\\text{g}$ que sobraram) ficam inúteis. Logo, só se formam os exatos $\\mark{34 \\text{ gramas}}$ de Amônia previstos pela receita original do Nitrogênio.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que o Hidrogênio era o limitante só porque o peso dele é um número menor ($12$), e tentou calcular a produção usando esse $12$.<br/>• <strong>Se marcou C:</strong> Você somou a massa dos dois reagentes ($28 + 12 = 40$) e ignorou totalmente as sobras.<br/>• <strong>Se marcou D:</strong> Você acertou o Limitante, mas errou o produto. A Amônia pesa $17\\text{g/mol}$, mas a reação produz DOIS mols ($2 \\times 17 = 34$)."
  },
  {
    "id": "q4-3-5",
    "text": "<strong>A Formação da Ferrugem (Estequiometria Simples).</strong><br/><br/>Deixar uma barra de ferro na chuva gera a clássica Oxidação: $4 \\text{ Fe} + 3 \\text{ O}_2 \\rightarrow 2 \\text{ Fe}_2\\text{O}_3$ (Ferrugem).<br/>Sabendo que a Massa Molar do Ferro ($Fe$) é $56 \\text{ g/mol}$ e a do Gás Oxigênio ($O_2$) é $32 \\text{ g/mol}$. Se um portão de ferro perder $112 \\text{ gramas}$ da sua massa por causa da ferrugem, quantos GRAMAS de Gás Oxigênio ele consumiu do ar atmosférico para causar esse estrago?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é uma Reação de Oxirredução clássica, mas a matemática da estequiometria continua a mesma: Compare os pesos de quem o enunciado citou (Fe e O2).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Receita de Ferro: $4 \\times 56 = 224\\text{g}$.<br/>Receita de Oxigênio: $3 \\times 32 = 96\\text{g}$.<br/>A regra de três é: se $224\\text{g}$ de Fe gastam $96\\text{g}$ de $O_2$, então os $112\\text{g}$ do portão (que é exatamente a METADE de 224) vão gastar quanto?",
    "options": [
      {
        "id": "a",
        "text": "32 gramas."
      },
      {
        "id": "b",
        "text": "96 gramas."
      },
      {
        "id": "c",
        "text": "48 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "112 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>A equação balizada diz: $4 \\text{ mols}$ de Fe pesam $224\\text{g}$ e consomem $3 \\text{ mols}$ de $O_2$ (que pesam $96\\text{g}$).<br/>$224\\text{g}$ ---- $96\\text{g}$<br/>$112\\text{g}$ ---- $X$<br/>Como $112$ é a metade de $224$, o gasto de Oxigênio também será a metade de $96$. Logo, $X = \\mark{48 \\text{ gramas}}$ de oxigênio furtados do ar!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você marcou a massa de 1 único mol de $O_2$ ($32\\text{g}$), ignorando totalmente a regra de três da ferrugem.<br/>• <strong>Se marcou B:</strong> Você achou o peso dos 3 mols de $O_2$ e parou. Faltou cruzar com os $112\\text{g}$ do problema.<br/>• <strong>Se marcou D:</strong> Você achou que $112\\text{g}$ de Ferro pesam a mesma coisa que $112\\text{g}$ de Oxigênio na reação de 1 pra 1."
  },
  {
    "id": "q4-3-6",
    "text": "<strong>Rendimento Industrial de Remédios (Rendimento % Cativante).</strong><br/><br/>Em uma farmacêutica, a engenharia previu que o reator deveria produzir exatos $10 \\text{ mols}$ do princípio ativo de um remédio ($100\\%$ de sucesso). Porém, após rodar a máquina o dia todo e secar o pó, a balança indicou que o remédio produzido pesava apenas $340 \\text{ gramas}$. Sabendo que a Massa Molar do remédio é de $40 \\text{ g/mol}$, qual foi a PORCENTAGEM DE RENDIMENTO (a nota da máquina) desse reator quebrado?",
    "context": "💡 <strong>Contexto Prático:</strong> A máquina não te dá 'Mols', ela te dá 'Gramas'. O seu desafio é passar o que a balança te deu (gramas) para a língua da máquina (mols) e ver a porcentagem de falha.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O remédio pesa 40g por mol. Você conseguiu 340g. Quantos mols isso dá? ($340 / 40 = 8,5 \\text{ mols}$).<br/>A máquina deveria ter te dado $10 \\text{ mols}$, mas te deu $8,5 \\text{ mols}$. Qual é a porcentagem disso?",
    "options": [
      {
        "id": "a",
        "text": "100%."
      },
      {
        "id": "b",
        "text": "34%."
      },
      {
        "id": "c",
        "text": "85%.",
        "correct": true
      },
      {
        "id": "d",
        "text": "8,5%."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) O alvo teórico era $10 \\text{ mols}$.<br/>2) A produção real em gramas foi $340\\text{g}$. Dividindo pela massa molar ($40\\text{g/mol}$), descobrimos que a máquina fabricou $\\textbf{8,5 mols}$ reais.<br/>3) Porcentagem: $(8,5 / 10) \\times 100 = \\mark{85\\%}$ de rendimento da fábrica.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você viu o número 340 e chutou 34%, ignorando que ele precisava ser dividido pela massa da molécula primeiro.<br/>• <strong>Se marcou D:</strong> Erro clássico de conversão de decimal para porcentagem. 0,85 equivale a 85%, e não a 8,5%!"
  },
  {
    "id": "q4-3-7",
    "text": "<strong>Reações Consecutivas (O Atalho do Ensino Médio).</strong><br/><br/>Na indústria de Ácido Sulfúrico, existem 3 etapas chatas: <br/>1) $S + O_2 \\rightarrow SO_2$<br/>2) $SO_2 + 1/2 O_2 \\rightarrow SO_3$<br/>3) $SO_3 + H_2O \\rightarrow H_2SO_4$<br/>Em vez de fazer 3 contas enormes, o atalho diz: Corte os repetidos e junte o primeiro com o último! Fica apenas: $1 \\text{ S} \\dots \\rightarrow \\dots 1 \\text{ H}_2\\text{SO}_4$. Sabendo que o Enxofre ($S$) pesa $32 \\text{ g/mol}$ e o Ácido ($H_2SO_4$) pesa $98 \\text{ g/mol}$, quantos gramas de Ácido você consegue produzir se começar a fábrica com $320 \\text{ gramas}$ de Enxofre bruto?",
    "context": "💡 <strong>Contexto Prático:</strong> Reações globais assustam, mas é só ligar o primeiro reagente com o último produto final. Se você notar, 1 mol de Enxofre no início gera sempre 1 mol de Ácido lá no fim da linha. É 1 pra 1!",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Receita simplificada: $32\\text{g}$ de $S$ formam $98\\text{g}$ de Ácido.<br/>A fábrica começou com $320\\text{g}$ (que é 10 VEZES mais que a receita). O que você faz com os $98\\text{g}$?",
    "options": [
      {
        "id": "a",
        "text": "98 gramas."
      },
      {
        "id": "b",
        "text": "980 gramas.",
        "correct": true
      },
      {
        "id": "c",
        "text": "320 gramas."
      },
      {
        "id": "d",
        "text": "3062 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Usando o atalho das Reações Sucessivas Globais:<br/>$32\\text{g de S}$ ----> geram $98\\text{g de Ácido}$.<br/>$320\\text{g de S}$ ---> geram $X$.<br/>Como a massa de Enxofre aumentou $10$ vezes (de 32 pra 320), a produção de ácido aumentará $10$ vezes também. $98 \\times 10 = \\mark{980 \\text{ gramas de Ácido Sulfúrico}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você marcou a resposta para 1 Mol (a receita básica) e não aplicou o peso que o caminhão descarregou na fábrica ($320\\text{g}$).<br/>• <strong>Se marcou C:</strong> A massa não é transferida magicamente de 320 pra 320. O ácido é muito mais gordo (pesado) que o enxofre sozinho, porque ele ganha oxigênio e hidrogênio na fábrica!"
  },
  {
    "id": "q4-3-8",
    "text": "<strong>Respiração Celular (A Fotossíntese Inversa).</strong><br/><br/>Sempre que você corre, seu corpo queima Glicose ($C_6H_{12}O_6$, $MM = 180 \\text{ g/mol}$) com a ajuda da sua respiração: $1 \\text{ Glicose} + 6 \\text{ O}_2 \\rightarrow 6 \\text{ CO}_2 + 6 \\text{ H}_2\\text{O}$. Se durante um sprint você queimou exatos $90 \\text{ gramas}$ de Glicose, qual foi a MASSA de Gás Oxigênio ($O_2$, $MM = 32 \\text{ g/mol}$) que seus pulmões tiveram que sugar para não deixar você desmaiar?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a matemática do emagrecimento! Pra queimar gordura ou açúcar, você precisa jogar Oxigênio no forno. O oxigênio é o comburente, sem ele nada queima.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Receita diz: $180\\text{g}$ de Glicose precisam de $6 \\times 32\\text{g}$ de $O_2$ (ou seja, $192\\text{g}$ de $O_2$).<br/>Se você correu e queimou $90\\text{g}$ (que é a METADE de 180g), quanto oxigênio seu pulmão sugou? Metade de 192!",
    "options": [
      {
        "id": "a",
        "text": "32 gramas."
      },
      {
        "id": "b",
        "text": "192 gramas."
      },
      {
        "id": "c",
        "text": "96 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "90 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Receita original: $180\\text{g}$ de Glicose consomem $6 \\text{ mols}$ de $O_2$ ($6 \\times 32 = 192\\text{g}$).<br/>Regra de Três:<br/>$180\\text{g}$ ---- $192\\text{g}$<br/>$90\\text{g}$ ----- $X$<br/>$X = \\mark{96 \\text{ gramas de Gás Oxigênio}}$. Seu coração teve que bater rápido para mandar esse ar todo pras células!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você pegou o peso de 1 molécula sozinha de Oxigênio. Lembre que o seu corpo exige SEIS moléculas ($6 O_2$) pra quebrar o açúcar.<br/>• <strong>Se marcou B:</strong> 192g é a exigência se você queimar 180g de Glicose. Você correu pouco e queimou só 90g.<br/>• <strong>Se marcou D:</strong> Você não pode só 'copiar e colar' o peso de um lado da equação para o outro."
  },
  {
    "id": "q4-3-9",
    "text": "<strong>Cálculos com Toneladas (A Engenharia Civil).</strong><br/><br/>Para fazer cimento, precisamos de Cal Viva ($CaO$, $MM = 56 \\text{ g/mol}$). Ela é feita esquentando o Calcário da pedreira ($CaCO_3$, $MM = 100 \\text{ g/mol}$) em fornos gigantes. A reação é: $1 \\text{ CaCO}_3 \\rightarrow 1 \\text{ CaO} + 1 \\text{ CO}_2$. Se a cimenteira jogar $5 \\text{ TONELADAS}$ (5000 kg) de Calcário $100\\%$ puro no forno, qual é a massa absurda de Cal Viva ($CaO$) gerada? Dica: a proporção de gramas para toneladas funciona da mesma maneira se você mantiver a unidade!",
    "context": "💡 <strong>Contexto Prático:</strong> O ENEM e a engenharia usam 'Toneladas' pra assustar o aluno. Mas não precisa converter para gramas e encher o papel de zeros! Trate a Tonelada como se fosse grama na regra de três, e o X final sairá em Toneladas lindamente.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Receita: $100\\text{g}$ de Calcário $\\rightarrow$ formam $56\\text{g}$ de Cal.<br/>Substitua o 'g' por 'toneladas': $100 \\text{ Ton}$ $\\rightarrow$ formam $56 \\text{ Ton}$. <br/>Se eu jogar 5 Toneladas (que é $100 / 20$), divida $56$ por $20$ ou use a regra de três direta ($100 X = 5 \\times 56$).",
    "options": [
      {
        "id": "a",
        "text": "56 Toneladas."
      },
      {
        "id": "b",
        "text": "280 Toneladas."
      },
      {
        "id": "c",
        "text": "2,8 Toneladas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "5 Toneladas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Pode confiar no atalho das unidades!<br/>$100 \\text{ Toneladas}$ de Calcário --- formam $56 \\text{ Toneladas}$ de Cal.<br/>$5 \\text{ Toneladas}$ de Calcário ----- formam $X$.<br/>$100 X = 5 \\times 56$<br/>$100 X = 280 \\rightarrow X = 280 / 100 = \\mark{2,8 \\text{ Toneladas de Cal Viva}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> 56 toneladas seria o resultado se a fábrica tivesse jogado 100 toneladas de pedra no forno. Eles jogaram apenas 5.<br/>• <strong>Se marcou B:</strong> Erro nas casas decimais. Você multiplicou $5 \\times 56$ mas esqueceu de passar o 100 dividindo depois.<br/>• <strong>Se marcou D:</strong> Você achou que o peso não diminui. Diminui muito, porque a pedra 'vomita' muito gás $CO_2$ pro céu, perdendo peso."
  },
  {
    "id": "q4-3-10",
    "text": "<strong>Explosão Química: Sodio em Água.</strong><br/><br/>Vídeos no YouTube mostram professores jogando um pedaço de Sódio metálico ($Na$, $MM = 23 \\text{ g/mol}$) na água e ele explodindo como uma granada. A reação é: $2 \\text{ Na} + 2 \\text{ H}_2\\text{O} \\rightarrow 2 \\text{ NaOH} + 1 \\text{ H}_2$. A explosão ocorre porque a reação é muito quente e queima o Gás Hidrogênio ($H_2$, $MM = 2 \\text{ g/mol}$) que sai dela. Se o professor jogou $46 \\text{ gramas}$ de metal Sódio na água, quantos gramas do inflamável Gás $H_2$ foram ejetados no ar para a explosão?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é uma reação que gera um gás extremamente explosivo. Olhe bem os coeficientes! São $2 \\text{ Na}$ para formar $1 \\text{ H}_2$. Não erre o número inicial.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Sódio pesa $23\\text{g}$. A fórmula pede dois deles ($2 \\times 23 = 46\\text{g}$). Isso gera $1 \\text{ H}_2$ ($1 \\times 2\\text{g} = 2\\text{g}$). A pergunta quer saber o que acontece se o professor jogar 46g. Ué, é a própria resposta da base!",
    "options": [
      {
        "id": "a",
        "text": "23 gramas."
      },
      {
        "id": "b",
        "text": "4 gramas."
      },
      {
        "id": "c",
        "text": "2 gramas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "1 grama."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Lendo a reação: $2 \\text{ mols de Na}$ ($2 \\times 23 = 46\\text{g}$) $\\rightarrow$ formam $1 \\text{ mol de } H_2$ ($1 \\times 2 = \\mark{2 \\text{ gramas}}$).<br/>Como o professor jogou os exatos $46\\text{g}$ na bacia d'água, ele ejetou pra fora $2 \\text{ gramas}$ de hidrogênio (O que em volume dá incriveis 22,4 Litros de gás explosivo. Cabum!).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você confundiu o peso do gás Hidrogênio com o peso do próprio metal Sódio (23).<br/>• <strong>Se marcou B:</strong> Você viu os números '2' nas partes da equação e multiplicou o hidrogênio de novo. Mas ele já é apenas $1 \\text{ H}_2$!<br/>• <strong>Se marcou D:</strong> Você errou a conta do $H_2$. Cada átomo de hidrogênio pesa 1, a molécula $H_2$ pesa 2."
  },
  {
    "id": "q4-3-11",
    "text": "<strong>Estequiometria Fora da CNTP (Clapeyron Ataca Novamente).</strong><br/><br/>O laboratório fez a queima do Carbono ($C + O_2 \\rightarrow CO_2$). Através da Regra de Três de massas, o aluno descobriu que foram gerados exatos $2 \\text{ mols}$ do Gás $CO_2$. Porém, o laboratório estava a $300 \\text{ K}$ de temperatura e a pressão era de $1 \\text{ atm}$. Sabendo que a constante $R = 0,082$, qual o volume exato que esses $2 \\text{ mols}$ ocuparam na sala?",
    "context": "💡 <strong>Contexto Prático:</strong> A Regra de três tradicional te dá Massas ou Mols. Se o exercício é maldoso e pede o volume e o local NÃO está a 0ºC, você tem que usar o Clapeyron no final da conta.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Jogue o mol no $PV = nRT$.<br/>$1 \\times V = 2 \\times 0,082 \\times 300$. Faça a multiplicação e seja feliz!",
    "options": [
      {
        "id": "a",
        "text": "44,8 Litros."
      },
      {
        "id": "b",
        "text": "22,4 Litros."
      },
      {
        "id": "c",
        "text": "49,2 Litros.",
        "correct": true
      },
      {
        "id": "d",
        "text": "24,6 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>$P \\cdot V = n \\cdot R \\cdot T$<br/>$1 \\cdot V = 2 \\cdot 0,082 \\cdot 300$<br/>$V = 0,164 \\cdot 300 = \\mark{49,2 \\text{ Litros}}$. (Como estava calor, os gases se expandiram ocupando mais espaço que o normal da CNTP).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou B:</strong> Cuidado com as pegadinhas prontas! Você usou as decorebas das CNTP ($22,4$ pra um mol, $44,8$ pra dois), sendo que o enunciado gritou $300 \\text{ K}$ pra você usar a fórmula completa!<br/>• <strong>Se marcou D:</strong> Você fez a conta pra apenas 1 Mol ($24,6\\text{L}$), esquecendo que o aluno produziu $2 \\text{ mols}$ na reação."
  },
  {
    "id": "q4-3-12",
    "text": "<strong>A Combinação Cruel: Pureza do Mármore.</strong><br/><br/>O mármore também é feito de Carbonato de Cálcio ($CaCO_3$, $MM = 100 \\text{ g/mol}$). A reação dele quebrando com ácido é o que faz as estátuas antigas derreterem com a chuva ácida: $CaCO_3 + 2 \\text{ HCl} \\rightarrow CaCl_2 + H_2O + CO_2$. <br/>Uma estátua de $200 \\text{ gramas}$ de mármore tem uma pureza de apenas $\\textbf{75\\%}$ de $CaCO_3$ (o resto é pedra inerte). Quantos Mols de gás $CO_2$ essa estátua vai soltar ao ser completamente corroída pelo ácido forte?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a escadinha do sucesso! Nunca jogue o número $200$ na regra de três. Limpe a pedra primeiro ($75\\%$ de 200). Depois pegue a massa limpa e converta pro número de Mols do gás gerado.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: $75\\%$ de 200g = 150g de material útil.<br/>Passo 2: A receita diz que 1 mol ($100\\text{g}$) de $CaCO_3$ gera $1 \\text{ mol}$ de gás $CO_2$. Se você tem $150\\text{g}$ úteis... isso é 1 mol e meio! Logo, forma 1 mol e meio de gás.",
    "options": [
      {
        "id": "a",
        "text": "2 mols."
      },
      {
        "id": "b",
        "text": "0,75 mols."
      },
      {
        "id": "c",
        "text": "1,5 mols.",
        "correct": true
      },
      {
        "id": "d",
        "text": "150 mols."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) Pureza: Dos $200\\text{g}$ da estátua, $75\\%$ podem reagir. $0,75 \\times 200 = 150\\text{g}$ de $CaCO_3$ de verdade.<br/>2) A conta: A proporção é de $1$ para $1$. $100\\text{g}$ da base geram $1 \\text{ mol}$ de gás.<br/>$100\\text{g}$ ---- $1 \\text{ mol}$<br/>$150\\text{g}$ ---- $X$<br/>$X = 150 / 100 = \\mark{1,5 \\text{ mols de gás } CO_2}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você pegou o peso total sujo da pedra ($200\\text{g}$) e ignorou que as impurezas não geram gás! (200g daria 2 mols).<br/>• <strong>Se marcou B:</strong> Você viu a porcentagem ($75$) e marcou $0,75$ por ansiedade, sem fazer os $75\\%$ em cima do 200g.<br/>• <strong>Se marcou D:</strong> Você achou a massa limpa ($150\\text{g}$) e chamou de mols sem dividir pelo peso da Tabela ($100\\text{g/mol}$)."
  }
] },
        { id: "p4-4", title: "Fase 4: Desafio Avançado", description: "Problemas complexos.", locked: false, questions: [
  {
    "id": "q4-4-1",
    "text": "<strong>Rendimento Reverso (O Pedido do Chefe).</strong><br/><br/>Em uma indústria de fertilizantes, o chefe ordena: 'Eu preciso de exatos $34 \\text{ Toneladas}$ de Amônia ($NH_3$, $MM = 17 \\text{ g/mol}$) prontas no fim do dia'. A reação é: $1 \\text{ N}_2 + 3 \\text{ H}_2 \\rightarrow 2 \\text{ NH}_3$. Você sabe que o Nitrogênio ($N_2$) pesa $28 \\text{ g/mol}$. Mas a máquina da sua fábrica é velha e tem um **Rendimento de apenas 50%**. Para garantir as 34 Toneladas que o chefe quer, quantas toneladas de Gás Nitrogênio você tem que jogar no início do processo?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a pegadinha mais temida do Enem! Quando a questão te dá o PRODUTO e pede o REAGENTE com rendimento falho, você tem que pensar de trás para frente. Se a máquina entrega só a metade, você tem que jogar o DOBRO de matéria-prima para compensar a perda!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: Use a estequiometria normal ($28\\text{t}$ de $N_2$ formam $34\\text{t}$ de $NH_3$). A conta te diz que você precisa de 28t. <br/>Passo 2: Como a máquina perde metade (50%), se você jogar 28t, só vão sair 17t. O que você precisa fazer com a carga inicial de $N_2$ para salvar o seu emprego?",
    "options": [
      {
        "id": "a",
        "text": "28 Toneladas."
      },
      {
        "id": "b",
        "text": "14 Toneladas."
      },
      {
        "id": "c",
        "text": "56 Toneladas.",
        "correct": true
      },
      {
        "id": "d",
        "text": "68 Toneladas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Receita Perfeita (100%): $28 \\text{ ton}$ de $N_2$ $\\rightarrow$ formam $34 \\text{ ton}$ de $NH_3$.<br/>Mas a máquina tem $50\\%$ de eficiência (ela 'rouba' metade). Para ela 'cuspir' as 34 toneladas finais, você tem que enganar a máquina e prever a perda, jogando o $\\mark{\\text{DOBRO de reagente (56 Toneladas)}}$.<br/>Prova: $56 \\text{ ton}$ gerariam teóricos $68 \\text{ ton}$. Mas a máquina perde $50\\%$, entregando as $34 \\text{ ton}$ cravadas para o chefe!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você fez a regra de três e ignorou que o tanque estava vazando/perdendo $50\\%$. Seu chefe te demitiu porque você só entregou 17 toneladas!<br/>• <strong>Se marcou B:</strong> Você aplicou os $50\\%$ diminuindo o reagente! Se você botar SÓ $14 \\text{ ton}$, a máquina ruim vai entregar míseras $8,5 \\text{ ton}$.<br/>• <strong>Se marcou D:</strong> Você multiplicou o produto ($34$) por 2, e não o reagente."
  },
  {
    "id": "q4-4-2",
    "text": "<strong>Mistura de Limitante com Volume de Gases (A Combinação Cúbica).</strong><br/><br/>No motor do carro, a queima do Etanol ocorre por: $1 \\text{ C}_2\\text{H}_6\\text{O} + 3 \\text{ O}_2 \\rightarrow 2 \\text{ CO}_2 + 3 \\text{ H}_2\\text{O}$. A estequiometria diz que para cada $1 \\text{ mol}$ ($46 \\text{g}$) de Álcool, precisamos de $3 \\text{ mols}$ de Gás Oxigênio para uma queima limpa. O motor injeta $46 \\text{ gramas}$ de Álcool e, pela entrada de ar, ele injeta exatos $44,8 \\text{ Litros}$ de $O_2$ (nas CNTP, onde 1 mol = $22,4 \\text{ L}$). Ocorrerá uma combustão perfeita ou alguém vai limitar a reação?",
    "context": "💡 <strong>Contexto Prático:</strong> Você tem duas unidades diferentes. Transforme os $44,8 \\text{ Litros}$ de ar em 'Mols' para poder comparar com a receita original. Se a receita pede $3 \\text{ mols}$ de Oxigênio, será que o motor injetou tudo isso?",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Álcool tem $46\\text{g}$ ($1 \\text{ mol}$ certinho). Ele exige $3 \\text{ mols}$ de $O_2$. Mas $44,8 \\text{ Litros}$ de $O_2$ equivalem a quantos mols? (Lembre que $1 \\text{ mol} = 22,4\\text{L}$). Deu menos de 3? Então o oxigênio faltou!",
    "options": [
      {
        "id": "a",
        "text": "O Álcool é o limitante, ele acaba antes do oxigênio."
      },
      {
        "id": "b",
        "text": "Ocorre a queima perfeita, pois 46g exigem 44,8L exatos."
      },
      {
        "id": "c",
        "text": "O Gás Oxigênio é o limitante, pois foram injetados apenas 2 mols e a receita pedia 3 mols.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Nenhum reage, as unidades Litros e Gramas não se misturam."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Receita pede: $1 \\text{ mol}$ de Álcool para $3 \\text{ mols}$ de $O_2$.<br/>O que entrou: $46\\text{g}$ de Álcool ($1 \\text{ mol}$ exato). E $44,8 \\text{ L}$ de $O_2$ (Como $22,4 \\text{ L}$ é $1 \\text{ mol}$, entraram apenas $2 \\text{ mols}$ de ar).<br/>Resultado: O motor 'engasga'. Faltou ar! O $\\mark{\\text{Oxigênio é o Limitante}}$, gerando queima incompleta e fumaça preta (monóxido de carbono).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O álcool estava lá inteiro ($1 \\text{ mol}$), quem falhou e apareceu em menor quantidade foi o gás.<br/>• <strong>Se marcou B:</strong> Você viu dois números clássicos (46 e 44,8) e chutou que eles se completavam, ignorando o '3' gigante na frente do $O_2$ na equação.<br/>• <strong>Se marcou D:</strong> Gramas e litros 'conversam' o tempo todo na química através da ponte sagrada do MOL!"
  },
  {
    "id": "q4-4-3",
    "text": "<strong>Reações Sucessivas e o Rendimento Duplo.</strong><br/><br/>A produção do Ácido Sulfúrico ($H_2SO_4$) em uma usina passa por DUAS etapas industriais conectadas:<br/>1ª Etapa: $S + O_2 \\rightarrow SO_2$ (Rendimento de $80\\%$)<br/>2ª Etapa: $SO_2 + 1/2 O_2 + H_2O \\rightarrow H_2SO_4$ (Rendimento de $50\\%$)<br/>Quando você liga uma reação na outra, os rendimentos se acumulam. Qual é o Rendimento Global (a nota final da fábrica inteira) desde o enxofre até pingar a última gota de ácido?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagine uma loja de roupas. O cortador estraga $20\\%$ dos tecidos (aproveita $80\\%$). O costureiro pega o que sobrou, erra muito e perde metade (aproveita $50\\%$). O rendimento global é o corte de um sobre o outro!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Para achar o rendimento global de etapas conectadas, você apenas MULTIPLICA as porcentagens. $80\\%$ de $50\\%$ é a mesma coisa que fazer: $0,80 \\times 0,50$.",
    "options": [
      {
        "id": "a",
        "text": "130% (A soma)."
      },
      {
        "id": "b",
        "text": "65% (A média)."
      },
      {
        "id": "c",
        "text": "40%.",
        "correct": true
      },
      {
        "id": "d",
        "text": "30% (A subtração)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Em reações em cadeia, o erro de uma máquina contamina o resto. Você multiplica os rendimentos!<br/>$R_{\\text{global}} = R_1 \\times R_2$<br/>$R_{\\text{global}} = 0,80 \\times 0,50 = 0,40 = \\mark{40\\%}$.<br/>No final do dia, a fábrica inteira só entrega $40\\%$ do que a química teórica prometeu no papel.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Somar rendimento é crime! Você criaria matéria do nada ultrapassando os 100%.<br/>• <strong>Se marcou B:</strong> Rendimentos não fazem média aritmética. A segunda etapa só trabalha em cima da 'sucata' que a primeira entregou pra ela.<br/>• <strong>Se marcou D:</strong> Subtração não existe nessa lógica de aproveitamento industrial."
  },
  {
    "id": "q4-4-4",
    "text": "<strong>Limpando o Minério de Cobre (Pureza em Duas Fases).</strong><br/><br/>Um engenheiro extrai Malaquita ($Cu_2S$) do solo. A pedra inteira pesa $200 \\text{ Kg}$. Sabendo que a pedra tem apenas $40\\%$ de pureza, a quantidade real do mineral que importa é $80 \\text{ Kg}$ ($0,4 \\times 200$). A reação de purificação é $1 \\text{ Cu}_2\\text{S} \\rightarrow 2 \\text{ Cu} + 1 \\text{ S}$. <br/>Massas Molares: $Cu_2S = 160 \\text{ g/mol}$; $Cu = 64 \\text{ g/mol}$. <br/>Usando os $80 \\text{ Kg}$ do mineral limpo, quantos Quilogramas de Cobre metálico puro ($Cu$) a mineradora vai vender para a fábrica de fios?",
    "context": "💡 <strong>Contexto Prático:</strong> Aqui você vai operar com as grandezas da reação: $160\\text{g}$ de reagente formam DOIS cobres ($2 \\times 64 = 128\\text{g}$). Aplique a regra de três ignorando o fato de ser Kilos, trate como se fossem gramas para facilitar!",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Receita original: $160 \\text{ Kg}$ de minério $\\rightarrow$ formam $128 \\text{ Kg}$ de Cobre (pois $2 \\times 64 = 128$).<br/>Nossa pedra limpa: $80 \\text{ Kg}$ de minério $\\rightarrow$ formam $X$.<br/>Notou que 80 é exatamente a metade de 160? A resposta é a metade de 128!",
    "options": [
      {
        "id": "a",
        "text": "64 Kg."
      },
      {
        "id": "b",
        "text": "32 Kg."
      },
      {
        "id": "c",
        "text": "128 Kg."
      },
      {
        "id": "d",
        "text": "64 Kg (pois é a massa de 2 mols de cobre juntos).",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> <br/>Receita de bolo: $160 \\text{ Kg}$ ($Cu_2S$) ---- formam $128 \\text{ Kg}$ ($2 \\times 64 \\text{ de Cu}$).<br/>Como entramos com apenas $80 \\text{ Kg}$ da pedra limpa (que é a METADE de $160$), o produto também vai cair pela metade.<br/>Metade de $128$ = $\\mark{64 \\text{ Kg}}$ de fios de Cobre produzidos!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você deve ter olhado o $64\\text{g/mol}$ na tabela e achou que a resposta era direto o peso de 1 mol. Acertou por pura sorte o número, mas a justificativa da A estaria sem a base dos 2 mols.<br/>• <strong>Se marcou B:</strong> Você calculou para apenas 1 mol de $Cu$ na receita original ($64$), caindo a resposta pra metade ($32$). Esqueceu o '2' na frente do Cobre na equação!<br/>• <strong>Se marcou C:</strong> Esse seria o total se você usasse os $\\text{160 Kg}$ redondos, você não reduziu pra $80 \\text{ Kg}$ de minério sujo."
  },
  {
    "id": "q4-4-5",
    "text": "<strong>Fotossíntese e Estequiometria do Espaço (Leis de Clapeyron e Dalton).</strong><br/><br/>Uma planta aquática absorve $264 \\text{ gramas}$ de Gás Carbônico ($CO_2$, $MM = 44 \\text{ g/mol}$) durante a tarde para realizar a fotossíntese ($6 \\text{ CO}_2 + 6 \\text{ H}_2\\text{O} \\rightarrow \\text{Glicose} + 6 \\text{ O}_2$). Notou que a reação entra '6' gases e saem '6' gases (Proporção 1 para 1). Todo o Gás Oxigênio ($O_2$) gerado foi capturado em um frasco a $300 \\text{ K}$ e $1,2 \\text{ atm}$. Sabendo que $R = 0,082$, qual o volume aproximado de $O_2$ capturado pelo cientista?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa cai muito! Mas a matemática te ajuda: A planta puxa 6 de um gás e cospe 6 de outro. Ou seja, ela troca elas por elas. Quantos Mols de $CO_2$ o cientista forneceu ($264 \\text{g}$ / $44$)? Esse é o mesmo número de mols de Oxigênio que vai sair no final!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: Quantos mols são $264\\text{g}$ de $CO_2$? ($264 / 44 = 6 \\text{ mols}$). Como a proporção é 6 para 6, saem os mesmos $6 \\text{ mols}$ de $O_2$.<br/>Passo 2: Jogue no PV=nRT $\\rightarrow$ $1,2 \\times V = 6 \\times 0,082 \\times 300$. <br/>$1,2 \\times V = 147,6$.",
    "options": [
      {
        "id": "a",
        "text": "123 Litros.",
        "correct": true
      },
      {
        "id": "b",
        "text": "22,4 Litros."
      },
      {
        "id": "c",
        "text": "147 Litros."
      },
      {
        "id": "d",
        "text": "6 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> <br/>1) $264\\text{g}$ de $CO_2$ $= 6 \\text{ mols}$. Pela estequiometria $6:6$, a planta produziu $6 \\text{ mols}$ de Gás $O_2$.<br/>2) PV = nRT<br/>$1,2 \\cdot V = 6 \\cdot 0,082 \\cdot 300$<br/>$1,2 \\cdot V = 147,6$<br/>$V = 147,6 / 1,2 = \\mark{123 \\text{ Litros}}$.<br/>A planta foi uma máquina excelente de fazer ar respirável!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Nunca use 22,4L se a temperatura não for 0ºC ($273\\text{K}$).<br/>• <strong>Se marcou C:</strong> Você multiplicou todo o lado direito da fórmula e esqueceu de passar o $1,2$ (Pressão) dividindo no final!<br/>• <strong>Se marcou D:</strong> Você parou a conta no 'Número de Mols' e achou que isso já era o Volume."
  },
  {
    "id": "q4-4-6",
    "text": "<strong>A Pegadinha da Liga Metálica (Reagentes Seletivos).</strong><br/><br/>Você tem uma moeda de $10 \\text{ gramas}$ feita de uma liga de Ouro ($Au$) e Zinco ($Zn$). Você quer descobrir quanto de Zinco falso tem ali. Você joga a moeda num pote de Ácido Clorídrico ($HCl$). Apenas o Zinco reage com o ácido ($1 \\text{ Zn} + 2 \\text{ HCl} \\rightarrow 1 \\text{ ZnCl}_2 + 1 \\text{ H}_2$). O Ouro puro ignora o ácido e fica intacto no fundo. Após a fervura, o Ouro que sobrou pesava $6 \\text{ gramas}$. Quantos MOLS de gás Hidrogênio ($H_2$) foram gerados pela quebra do Zinco falso? (Massa Molar $Zn = 65 \\text{ g/mol}$).",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a chamada 'Pureza Reversa'. O problema não te deu a pureza, ele te deu as sobras para você descobrir. Se a moeda tinha 10g, e sobrou 6g de ouro puro... os 4g que desapareceram no ácido eram do Zinco!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Massa do Zinco que reagiu: $10\\text{g} - 6\\text{g (Ouro)} = 4 \\text{ gramas de Zinco}$.<br/>Quantos mols são 4 gramas de Zinco? Faça $n = m / MM$ ($4 / 65$). Como a relação de Zinco e $H_2$ é de 1 para 1, o valor de Mols do zinco será igual ao do Gás Hidrogênio.",
    "options": [
      {
        "id": "a",
        "text": "Aproximadamente 0,15 mols."
      },
      {
        "id": "b",
        "text": "Aproximadamente 0,06 mols.",
        "correct": true
      },
      {
        "id": "c",
        "text": "1 mol inteiro."
      },
      {
        "id": "d",
        "text": "Aproximadamente 0,03 mols."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1) Achar o reagente: Dos $10\\text{g}$ de moeda, $6\\text{g}$ são Ouro inerte. Logo, APENAS $\\mark{4 \\text{ gramas}}$ de Zinco reagiram.<br/>2) Passar pra Mol: $4\\text{g} / 65\\text{g/mol} \\approx \\mark{0,06 \\text{ mols de Zinco}}$.<br/>3) Estequiometria: A reação diz que 1 Mol de Zn libera 1 Mol de Gás $H_2$. Se entraram $0,06 \\text{ mols}$, o efervescente liberou exatos $0,06 \\text{ mols}$ de Gás.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você jogou os $10\\text{g}$ inteiros da moeda na conta ($10/65 = 0,15$), esquecendo que o Ouro não reage com ácido comum e é apenas 'impureza' nesse sistema.<br/>• <strong>Se marcou C:</strong> Você chutou achando que a proporção era 1 e o mol seria 1 direto.<br/>• <strong>Se marcou D:</strong> Você cortou o valor pela metade achando que a proporção era de 2 Zn para 1 H2."
  },
  {
    "id": "q4-4-7",
    "text": "<strong>Calculando o Excesso Real (Quanto sobra?).</strong><br/><br/>A reação é $1 \\text{ C}_2\\text{H}_4 + 3 \\text{ O}_2 \\rightarrow 2 \\text{ CO}_2 + 2 \\text{ H}_2\\text{O}$.<br/>Massas: Etileno ($C_2H_4$) = $28 \\text{ g/mol}$; Oxigênio ($O_2$) = $32 \\text{ g/mol}$.<br/>A receita rigorosa de massas é: $28\\text{g}$ de Etileno exigem $96\\text{g}$ de Oxigênio ($3 \\times 32$). Você é louco e joga na fogueira exatos $28 \\text{ gramas}$ de Etileno, mas taca $150 \\text{ gramas}$ de Oxigênio por cima. A pergunta NÃO é quem ganha, a pergunta é: Quantos GRAMAS do reagente em excesso vão FICAR SOBRANDO no ar da sala sem reagir?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa conta é muito útil na vida real. Saber o quanto sobrou te ajuda a não desperdiçar dinheiro comprando reagente demais.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O limitante (Etileno) tem 28g. Ele só chama pro 'abraço' exatos 96g de Oxigênio. O resto fica de vela. Você jogou 150g. Faça uma subtração de colégio: O que você colocou MENOS o que ele chamou para reagir.",
    "options": [
      {
        "id": "a",
        "text": "Sobram 28 gramas de Etileno."
      },
      {
        "id": "b",
        "text": "Sobram 54 gramas de Oxigênio.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Sobram 150 gramas de Oxigênio."
      },
      {
        "id": "d",
        "text": "Sobram 122 gramas de Oxigênio."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1) O limitante é o Etileno ($28\\text{g}$), que estava na conta cravada.<br/>2) A estequiometria fixa diz que o limitante gasta apenas $\\mark{96 \\text{ gramas de Oxigênio}}$.<br/>3) Cálculo da Sobra: $150\\text{g} \\text{ (Total injetado)} - 96\\text{g} \\text{ (Gasto na fogueira)} = \\mark{54 \\text{ gramas}}$. Ficaram 54 gramas de oxigênio flutuando sem ter parceiro para queimar!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O Etileno é o limitante, o limitante consome a si mesmo até o ZERAR, não sobra nada dele!<br/>• <strong>Se marcou C:</strong> 150 foi o total colocado, uma grande parte disso foi queimada.<br/>• <strong>Se marcou D:</strong> Você diminuiu 150 de 28. Você não subtrai um reagente do outro. Você subtrai 'O que você colocou' menos 'O que a regra de três disse que gastaria'."
  },
  {
    "id": "q4-4-8",
    "text": "<strong>Rendimento Percentual pelo Volume (O Bafão de Gás).</strong><br/><br/>A decomposição da Água Oxigenada ($2 \\text{ H}_2\\text{O}_2 \\rightarrow 2 \\text{ H}_2\\text{O} + 1 \\text{ O}_2$) deveria liberar $22,4 \\text{ Litros}$ de Oxigênio nas CNTP, segundo o seu caderno de anotações (Esse é o seu $100\\%$). Você faz o experimento em laboratório e recolhe com uma seringa gigante o gás que subiu. A seringa marcou apenas $5,6 \\text{ Litros}$ de oxigênio capturados. Qual foi o Rendimento em Porcentagem desse seu experimento?",
    "context": "💡 <strong>Contexto Prático:</strong> O Rendimento pode ser feito comparando Mols, Gramas ou Litros. É só ver a relação do 'Mundo Real' com o 'Mundo de Papel'.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O que você conseguiu (5,6) dividido pelo que você esperava conseguir (22,4).<br/>Regra de Três: $22,4\\text{L}$ é o seu $100\\%$. Os seus $5,6\\text{L}$ são $X\\%$.",
    "options": [
      {
        "id": "a",
        "text": "50%"
      },
      {
        "id": "b",
        "text": "10%"
      },
      {
        "id": "c",
        "text": "75%"
      },
      {
        "id": "d",
        "text": "25%",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> <br/>$22,4 \\text{ Litros}$ ---- $100\\%$<br/>$5,6 \\text{ Litros}$ ---- $X\\%$<br/>$22,4 X = 560$<br/>$X = 560 / 22,4 = \\mark{25\\%}$.<br/>O seu experimento foi bem fraco, a água oxigenada tava velha e você só extraiu $25\\%$ do oxigênio prometido! Dica matemática: 5,6 é exatamente a quarta parte de 22,4.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> 50% de 22,4 Litros seriam 11,2 Litros gerados na seringa.<br/>• <strong>Se marcou C:</strong> 75% foi o que você PERDEU, a questão pergunta o Rendimento (o que você GANHOU)."
  },
  {
    "id": "q4-4-9",
    "text": "<strong>Estequiometria 'C x V' (Achando os Mols pelo Líquido).</strong><br/><br/>Essa cai muito na FUVEST! O problema não te dá nem gramas nem a massa molar na tabela. Ele te dá uma garrafa de reagente em Molaridade! A reação é $1 \\text{ A} + 2 \\text{ B} \\rightarrow \\text{Produtos}$.<br/>O exercício diz que você usou $\\textbf{2 Litros}$ da substância A numa concentração de $\\textbf{0,5 mol/L}$. Para a reação ser perfeita sem sobrar ninguém, quantos mols de B você precisa injetar no tanque?",
    "context": "💡 <strong>Contexto Prático:</strong> Use a fórmula da concentração para achar o 'n' invisível: $M = n / V \\rightarrow n = M \\times V$. O número de mols é sempre Concentração vezes Volume!",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: Mols de A = $0,5 \\text{ mol/L} \\times 2 \\text{ Litros} = 1 \\text{ mol}$. Legal, você jogou 1 mol de A lá dentro.<br/>Passo 2: A receita pede $2 \\text{ B}$ para cada $1 \\text{ A}$. Qual a resposta final?",
    "options": [
      {
        "id": "a",
        "text": "0,5 mols de B."
      },
      {
        "id": "b",
        "text": "1 mol de B."
      },
      {
        "id": "c",
        "text": "2 mols de B.",
        "correct": true
      },
      {
        "id": "d",
        "text": "4 mols de B."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) Descobrindo os mols camuflados no líquido A: $n = 0,5 \\times 2 = \\mark{1 \\text{ mol de A}}$.<br/>2) Olhando a Estequiometria (Balanceamento): A molécula $A$ exige o DOBRO dela mesma da molécula $B$ para reagir ($1$ pra $2$).<br/>3) Logo, se eu coloquei $1 \\text{ mol}$ de $A$, o tanque vai exigir de mim exatos $\\mark{2 \\text{ mols}}$ de $B$ para uma queima perfeita e sem sobras.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você pegou apenas a Molaridade de A (0,5) e tentou aplicar sem transformar em mols totais usando o volume da garrafa (2L).<br/>• <strong>Se marcou B:</strong> Você descobriu que tinha 1 mol de A no tanque e achou que a resposta era essa. Você esqueceu que o B exige o dobro (coeficiente 2) do companheiro A.<br/>• <strong>Se marcou D:</strong> Você multiplicou tudo cruzado sem pensar na lógica de estequiometria dupla."
  },
  {
    "id": "q4-4-10",
    "text": "<strong>Reagente Limitante com Volume (Gases de Lussac).</strong><br/><br/>Reação da Síntese da Água: $2 \\text{ H}_2 + 1 \\text{ O}_2 \\rightarrow 2 \\text{ H}_2\\text{O}$ (tudo em estado gasoso, temperatura e pressão constantes).<br/>O químico injeta no reator de foguete exatos $\\textbf{40 Litros}$ de $H_2$ e $\\textbf{30 Litros}$ de $O_2$. Como são todos gases, você não precisa passar para mols, o Volume reage de forma direta! Quem vai ser o REAGENTE LIMITANTE e quantos litros de vapor d'água vão sair pelo escape do motor?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é linda! Como a relação de mols é idêntica à de volume: $2 \\text{ Litros}$ de Hidrogênio consomem APENAS $1 \\text{ Litro}$ de Oxigênio. Eles consomem metade do volume do parceiro.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Os $40 \\text{ L}$ de Hidrogênio só puxam metade deles em Oxigênio ($20 \\text{ L}$). Você tem $30 \\text{ L}$ de $O_2$. Logo o $O_2$ sobra (excesso)! O Hidrogênio é o Limitante. A receita diz que 2H forma 2H2O. Ou seja, $40 \\text{L}$ forma...?",
    "options": [
      {
        "id": "a",
        "text": "Oxigênio é o limitante, formam 60 Litros de água."
      },
      {
        "id": "b",
        "text": "Hidrogênio é o limitante, formam 40 Litros de água.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Nenhum é limitante, formam 70 Litros de água."
      },
      {
        "id": "d",
        "text": "Hidrogênio é o limitante, formam 20 Litros de água."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1) O $H_2$ tem $40\\text{L}$. Pela equação ($2$ pra $1$), ele só consome $20\\text{L}$ de $O_2$. Como você botou $30\\text{L}$ de $O_2$, vão sobrar $10\\text{L}$ desse oxigênio flutuando no foguete. O $H_2$ secou primeiro, ele é o LIMITANTE.<br/>2) Cálculo do Produto: Como o limitante era 40L e o coeficiente dele ($2$) é igualzinho ao da água ($2$), o volume gerado na descarga é exatamente $\\mark{40 \\text{ Litros}}$ de vapor d'água.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você assumiu que o menor número (30L de $O_2$) seria o limitante. A matemática não concorda: Pra gastar os 30L de oxigênio todos, precisaria de 60L de Hidrogênio e você só injetou 40L.<br/>• <strong>Se marcou C:</strong> Somar reagente ignorando limite é erro n°1 em vestibular!<br/>• <strong>Se marcou D:</strong> Você aplicou a metade do oxigênio na água. O coeficiente da água é '2', assim como o do Hidrogênio."
  },
  {
    "id": "q4-4-11",
    "text": "<strong>Pureza Escondida nas Impurezas Inertes.</strong><br/><br/>O gesso da sua casa contém Sulfato de Cálcio ($CaSO_4$, $MM = 136 \\text{ g/mol}$). Você joga Ácido Sulfúrico numa pedra de gesso de $500 \\text{ gramas}$ ($CaSO_4 + \\text{Ácido} \\rightarrow \\text{Sal} + \\text{Água}$). Você nota que um montinho de areia negra fica no fundo e não dissolve com ácido nenhum. Você seca a areia e pesa: Deu $100 \\text{ gramas}$. Sabendo que a areia negra era a IMPUREZA da pedra, qual foi a % de PUREZA do seu gesso inicial e quantos gramas reais reagiram?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a 'Pureza do Fundo do Copo'. O exercício não te dá a pureza no texto, ele manda você fazer uma conta com as sobras do lixo da reação para descobrir o quão limpo era o material.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se o bloco inteiro tinha $500\\text{g}$ e $100\\text{g}$ eram de lixo não-reagente, sobram $400\\text{g}$ de reagente PURO e bom. Que porcentagem é 400 em relação aos 500 totais? ($400 / 500 = ?$)",
    "options": [
      {
        "id": "a",
        "text": "20% pura e reagiu 100g."
      },
      {
        "id": "b",
        "text": "100% pura e reagiu 500g."
      },
      {
        "id": "c",
        "text": "80% pura e reagiu 400g.",
        "correct": true
      },
      {
        "id": "d",
        "text": "50% pura e reagiu 250g."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) Achando o Puro: Total da pedra ($500\\text{g}$) - O lixo do fundo que não reagiu ($100\\text{g}$) = $\\mark{400 \\text{ gramas}}$ de $CaSO_4$ puro e cheiroso.<br/>2) Achando a Porcentagem: Regra de três simples. Se $500$ é $100\\%$, o seu material limpo ($400$) é $\\mark{80\\%}$ da pedra!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você calculou a porcentagem DO LIXO! A pedra era $20\\%$ IMPURA. Mas a química foca no reagente limpo, que é os $80\\%$ de pureza restante.<br/>• <strong>Se marcou B:</strong> Você ignorou o texto que disse que o lixo sobrou no fundo, e botou fogo em tudo na regra de três!"
  },
  {
    "id": "q4-4-12",
    "text": "<strong>A Combinação Titânica do ENEM (Mistura e Molaridade com Impurezas).</strong><br/><br/>Respire fundo! O aluno tem uma barra de $10 \\text{ gramas}$ de Cálcio Metálico ($Ca$, $MM = 40 \\text{ g/mol}$) com **20% de impurezas**. Ele joga essa barra suja num balde contendo $1 \\text{ Litro}$ de Ácido ($HCl$) super forte a **1,0 mol/L**. A reação é: $1 \\text{ Ca} + 2 \\text{ HCl} \\rightarrow 1 \\text{ CaCl}_2 + 1 \\text{ H}_2$. Depois que o Cálcio explodir todo, o que vai sobrar no tanque: Excesso de Cálcio sem derreter ou excesso de Ácido sem ter com quem lutar?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa divide os homens dos meninos! <br/>1) Limpe o Cálcio ($10\\text{g} - 20\\%$). <br/>2) Passe o Cálcio limpo pra mols ($m / MM$). <br/>3) Ache os mols do Ácido ($C \\times V$). <br/>4) Veja a briga ($1$ pra $2$) e veja quem sobra na piscina.",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Cálcio: O puro são 8 gramas ($80\\%$ de 10). $8\\text{g} / 40 = 0,2 \\text{ mols}$.<br/>Ácido: $1 \\text{ mol/L} \\times 1 \\text{ L} = 1 \\text{ mol}$ no tanque.<br/>Para derreter 0,2 mols de Cálcio, você precisa de 0,4 mols de ácido (é o dobro na equação). Mas o tanque tem 1,0 mol gigante! Quem vai sobrar?",
    "options": [
      {
        "id": "a",
        "text": "Excesso de Cálcio (O ácido acaba)."
      },
      {
        "id": "b",
        "text": "A reação é exata, ninguém sobra."
      },
      {
        "id": "c",
        "text": "Excesso de Ácido (0,6 mols de HCl vão sobrar vivos boiando).",
        "correct": true
      },
      {
        "id": "d",
        "text": "Excesso de Ácido (0,8 mols vão sobrar vivos)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) Ca limpo = $8 \\text{ gramas}$. Mols de Ca = $8 / 40 = \\mark{0,2 \\text{ mols}}$.<br/>2) Ácido no tanque = $M \\cdot V = 1 \\cdot 1 = \\mark{1,0 \\text{ mol}}$.<br/>3) O Limite: A equação pede 2 ácidos para cada 1 cálcio. O Cálcio ($0,2$) devora $0,4 \\text{ mols}$ de Ácido e DESAPARECE (Derreteu!). Ele era o limitante.<br/>4) O Excesso: Você tinha $1,0 \\text{ mol}$ de ácido e gastou $0,4$. Ficaram sobrando $\\mark{0,6 \\text{ mols de Ácido}}$ nadando sem rumo no tanque!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O tanque de ácido era colossal perto das 8 graminhas de Cálcio. O ácido fuzilou o metal em segundos!<br/>• <strong>Se marcou D:</strong> Você esqueceu de multiplicar por $2$ a necessidade do ácido (usou $0,2$ de gasto e subtraiu de $1,0$ dando $0,8$). Leia os coeficientes do ENEM!"
  }
] },
        { id: "p4-5", title: "Fase 5: Domínio Total", description: "Prova final do módulo.", locked: false, questions: [
  {
    "id": "q4-5-1",
    "text": "<strong>A Combinação Suprema: Pureza e Rendimento (Siderurgia).</strong><br/><br/>Na produção de ferro em um alto-forno, a reação é: $1 \\text{ Fe}_2\\text{O}_3 + 3 \\text{ CO} \\rightarrow 2 \\text{ Fe} + 3 \\text{ CO}_2$.<br/>A massa molar da Hematita ($Fe_2O_3$) é $160 \\text{ g/mol}$ e a do Ferro ($Fe$) é $56 \\text{ g/mol}$. Uma mineradora joga $\\textbf{1000 Quilogramas (1 Tonelada)}$ de minério no forno. O laboratório avisa que o minério tem apenas $\\textbf{80\\% de pureza}$, e o gerente da fábrica avisa que o forno está velho e tem um $\\textbf{Rendimento de 50\\%}$. Qual será a massa de Ferro ($Fe$) real que sairá brilhando da máquina?",
    "context": "💡 <strong>Contexto Prático (O Chefão do ENEM):</strong> Você tem que fazer o 'Sanduíche Matemático'. 1º: Limpe a sujeira do caminhão (Tire os 20% de terra inútil). 2º: Faça a regra de três clássica com o material limpo. 3º: Do resultado perfeito, corte metade porque a máquina é ruim (Rendimento 50%).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>1) 80% de 1000 kg = 800 kg de Hematita limpa.<br/>2) Receita: 160g geram 112g (2x 56). Então 800kg vão gerar 560kg de Ferro.<br/>3) A máquina entrega só 50% disso. Qual a metade de 560?",
    "options": [
      {
        "id": "a",
        "text": "560 kg."
      },
      {
        "id": "b",
        "text": "280 kg.",
        "correct": true
      },
      {
        "id": "c",
        "text": "448 kg."
      },
      {
        "id": "d",
        "text": "700 kg."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> O Triplo Combo do Enem!<br/>Passo 1 (Pureza): $1000 \\text{ kg} \\times 0,80 = 800 \\text{ kg}$ de reagente real.<br/>Passo 2 (Estequiometria): $160 \\rightarrow 112$ (lembre do '2' no Fe). Logo, $800 \\rightarrow 560 \\text{ kg}$ teóricos.<br/>Passo 3 (Rendimento): A máquina falha $50\\%$. Metade de $560 = \\mark{280 \\text{ kg de Ferro final}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você aplicou a pureza, mas esqueceu do aviso do gerente sobre a máquina ruim (Rendimento).<br/>• <strong>Se marcou C:</strong> Você usou os 1000kg sujos para fazer a conta inteira (gerando 700kg) e só tirou o rendimento no final.<br/>• <strong>Se marcou D:</strong> Você considerou rendimento perfeito de 100% sobre a pedra suja."
  },
  {
    "id": "q4-5-2",
    "text": "<strong>Rendimento Global em Cadeia (Chuva Ácida).</strong><br/><br/>A indústria queima Enxofre ($S$, $32 \\text{ g/mol}$) que vira Ácido Sulfúrico ($H_2SO_4$, $98 \\text{ g/mol}$) através de três reações seguidas. O atalho liga o início ao fim: $1 \\text{ S} \\dots \\rightarrow \\dots 1 \\text{ H}_2\\text{SO}_4$. <br/>A fábrica processou $\\textbf{32 Toneladas}$ de Enxofre. Se a fábrica fosse perfeita, geraria $98 \\text{ Toneladas}$ de Ácido. Porém, o Rendimento Global de todo o complexo de máquinas juntas é de $\\textbf{90\\%}$. Qual é a massa de Ácido realmente produzida e pronta para venda?",
    "context": "💡 <strong>Contexto Prático:</strong> Em reações sucessivas (etapas), a conta do rendimento é feita EXCLUSIVAMENTE em cima do produto final da última linha da fábrica. A teoria prometia 98, mas a realidade cobra seu pedágio.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O atalho de 1 pra 1 salvou a conta (32 gera 98). A fábrica usou 32. Então deveria sair 98 Toneladas cravadas! Mas ela só tem 90% de sucesso. Quanto é 90% de 98?",
    "options": [
      {
        "id": "a",
        "text": "88,2 Toneladas.",
        "correct": true
      },
      {
        "id": "b",
        "text": "98 Toneladas."
      },
      {
        "id": "c",
        "text": "28,8 Toneladas."
      },
      {
        "id": "d",
        "text": "108,8 Toneladas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> <br/>1) O Mundo Ideal: $32 \\text{ Ton}$ geram $98 \\text{ Ton}$.<br/>2) O Mundo Real: A fábrica perde $10\\%$ no caminho (rendimento de $90\\%$).<br/>3) Conta: $98 \\times 0,90 = \\mark{88,2 \\text{ Toneladas de Ácido Sulfúrico}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você ignorou o enunciado dizendo que as máquinas não são perfeitas e têm 90% de eficiência.<br/>• <strong>Se marcou C:</strong> Você tirou 90% dos 32 Toneladas de Enxofre. Rendimento é falha de máquina, ele afeta o PRODUTO (o que sai), não a matéria-prima (o que entra).<br/>• <strong>Se marcou D:</strong> Você somou os $10\\%$ extras ao invés de descontar."
  },
  {
    "id": "q4-5-3",
    "text": "<strong>A Armadilha do Gás Fora da CNTP (Airbag Nível 2).</strong><br/><br/>Voltamos ao Airbag: $2 \\text{ NaN}_3 \\rightarrow 2 \\text{ Na} + 3 \\text{ N}_2$.<br/>Você tem os mesmos $\\textbf{130 gramas}$ de $NaN_3$ ($MM = 65 \\text{ g/mol}$). Pela proporção ($2$ mols geram $3$ mols), você sabe que vão nascer $\\textbf{3 Mols}$ de gás $N_2$.<br/>Mas hoje o carro bateu no Deserto do Saara: a temperatura explodiu para $\\textbf{300 K}$ e o impacto espremeu a bolsa com uma pressão de $\\textbf{1,5 atm}$. Sabendo que $R = 0,082$, qual o volume real do airbag nesse calor escaldante sob alta pressão?",
    "context": "💡 <strong>Contexto Prático:</strong> Chega de 22,4L! Se a temperatura não for 0ºC e a pressão não for 1 atm, a regra do 22,4L é MENTIRA. Você tem que plugar os seus 3 mols na equação completa do PV=nRT.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Jogue no $P \\cdot V = n \\cdot R \\cdot T$.<br/>$1,5 \\cdot V = 3 \\cdot 0,082 \\cdot 300$<br/>$1,5 \\cdot V = 73,8$. Agora passe o 1,5 dividindo!",
    "options": [
      {
        "id": "a",
        "text": "67,2 Litros."
      },
      {
        "id": "b",
        "text": "49,2 Litros.",
        "correct": true
      },
      {
        "id": "c",
        "text": "73,8 Litros."
      },
      {
        "id": "d",
        "text": "24,6 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Fora da CNTP, o Clapeyron governa!<br/>$1,5 \\cdot V = 3 \\cdot 0,082 \\cdot 300$<br/>$1,5 \\cdot V = 73,8$<br/>$V = 73,8 / 1,5 = \\mark{49,2 \\text{ Litros}}$.<br/>A alta pressão do impacto (1,5 atm) não deixou o balão crescer tanto, segurando ele em quase 50 litros!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você caiu bonito na pegadinha. 67,2 Litros é a resposta nas CNTP ($3 \\times 22,4$). Mas a pressão e temperatura da questão eram outras!<br/>• <strong>Se marcou C:</strong> Você fez toda a conta da direita (multiplicou $n \\cdot R \\cdot T$) mas esqueceu de passar o 1,5 da pressão dividindo no final.<br/>• <strong>Se marcou D:</strong> Você usou apenas 1 Mol na fórmula. Lembre-se, a equação do Airbag gerou TRÊS mols de gás."
  },
  {
    "id": "q4-5-4",
    "text": "<strong>Mistura de Ácido e Base com Excesso em Massa.</strong><br/><br/>O laboratório tem a reação de neutralização: $1 \\text{ H}_2\\text{SO}_4 + 2 \\text{ NaOH} \\rightarrow 1 \\text{ Na}_2\\text{SO}_4 + 2 \\text{ H}_2\\text{O}$.<br/>Massas molares: Ácido ($H_2SO_4$) = $98 \\text{ g/mol}$; Base ($NaOH$) = $40 \\text{ g/mol}$.<br/>O aluno despeja no tanque $\\textbf{98 gramas}$ de Ácido e $\\textbf{100 gramas}$ de Base. Ele quer produzir o Sal Neutro. Descubra quem está em excesso e assinale qual a massa exata que SOBROU no tanque boiando sem reagir.",
    "context": "💡 <strong>Contexto Prático:</strong> Cuidado com o balanceamento! O Ácido precisa de DUAS bases. Ou seja, 98g de ácido vão 'agarrar' $2 \\times 40\\text{g}$ de base ($80\\text{g}$ no total). Se você jogou 100g de base, muita coisa vai ficar de vela.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Ácido (98g) exigia $80\\text{g}$ de base. Você foi lá e jogou $100\\text{g}$ de base. Quem é que sobrou e não encontrou um ácido pra se abraçar? Foi a Base. Subtraia o que você botou (100) pelo que o ácido aceitou (80).",
    "options": [
      {
        "id": "a",
        "text": "Sobram 2 gramas de Ácido."
      },
      {
        "id": "b",
        "text": "Sobram 60 gramas de Base."
      },
      {
        "id": "c",
        "text": "Sobram 20 gramas de Base.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Ninguém sobra, a neutralização é completa."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1) O Ácido (1 mol = $98\\text{g}$) atua como limitante.<br/>2) A estequiometria EXIGE 2 mols de Base ($2 \\times 40 = 80\\text{g}$).<br/>3) O aluno colocou $100\\text{g}$. A Base está em excesso!<br/>4) A sobra é: $100\\text{g (Total)} - 80\\text{g (Usado)} = \\mark{20 \\text{ gramas de } NaOH \\text{ sobrando}}$. O tanque final vai ficar básico!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você só subtraiu 100 de 98 de forma preguiçosa. Reação não é cabo de guerra de gramas diretos, depende do mol!<br/>• <strong>Se marcou B:</strong> Você esqueceu do índice '2' da base. Calculou que $98$ pedia $40$ e sobravam $60$. Erro fatal de balanceamento!<br/>• <strong>Se marcou D:</strong> Para não sobrar ninguém, você teria que ter colocado exatamente $80\\text{g}$ da base."
  },
  {
    "id": "q4-5-5",
    "text": "<strong>Titulação Real: Descobrindo a Pureza da Casca de Ovo.</strong><br/><br/>A casca de ovo é quase toda feita de Carbonato de Cálcio ($CaCO_3$, $MM = 100 \\text{ g/mol}$). Um biólogo pega exatos $\\textbf{10 gramas}$ de casca suja esmagada e joga Ácido Clorídrico nela ($CaCO_3 + 2 \\text{ HCl} \\rightarrow CaCl_2 + H_2O + CO_2$). Para derreter todo o calcário da casca, ele precisou gastar da sua bureta $\\textbf{0,1 mol de HCl}$. Sabendo que 2 ácidos derretem 1 calcário, qual a PUREZA real (em %) de Carbonato de Cálcio nessa casca de 10 gramas?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a prova real do químico. Você gasta um ácido medido perfeitamente na máquina para descobrir quanto daquela casca de ovo era matéria química e quanto era só lixo biológico.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Passo 1: Gastou 0,1 mol de HCl. Como a proporção é 2:1, a casca tinha a METADE disso (0,05 mols de $CaCO_3$).<br/>Passo 2: Transforme 0,05 mols em gramas (Multiplique por 100g/mol). Deu 5 gramas!<br/>Passo 3: Se a casca tinha 10g totais e só 5g era pura... qual é a %?",
    "options": [
      {
        "id": "a",
        "text": "100% de pureza."
      },
      {
        "id": "b",
        "text": "50% de pureza.",
        "correct": true
      },
      {
        "id": "c",
        "text": "10% de pureza."
      },
      {
        "id": "d",
        "text": "25% de pureza."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Gasto do titilante: $0,1 \\text{ mol de HCl}$.<br/>Estequiometria (2:1): Então havia $0,05 \\text{ mols de } CaCO_3$ na pedra.<br/>Massa limpa: $0,05 \\times 100 \\text{ g/mol} = 5 \\text{ gramas}$ de $CaCO_3$ real.<br/>Porcentagem da rocha inteira: Se pesava $10\\text{g}$ e $5\\text{g}$ são puros, a pureza é exatamente $\\mark{50\\%}$. Uma questão completa e elegante!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Para ser 100%, você precisaria ter gastado $0,2 \\text{ mols de HCl}$ na máquina para achar $10\\text{g}$ na rocha.<br/>• <strong>Se marcou C:</strong> Você pegou o $0,1$ mol do ácido e usou como se fosse a porcentagem final direta.<br/>• <strong>Se marcou D:</strong> Você se confundiu no meio da conta das metades. Nunca desista, revise o rascunho!"
  },
  {
    "id": "q4-5-6",
    "text": "<strong>Estequiometria com Hidratos (O Gesso que chora).</strong><br/><br/>O Sulfato de Cobre hidratado ($CuSO_4 \\cdot 5 H_2O$) é um cristal azul brilhante. O '$5 H_2O$' significa que existem 5 moléculas de água presas DENTRO do cristal sólido. Ao esquentar no fogo, toda a água vira vapor e vai embora ($CuSO_4 \\cdot 5 H_2O \\rightarrow CuSO_4 + 5 H_2O$), e o cristal vira um pó branco sem graça.<br/>Massa do Cristal inteiro = $250 \\text{ g/mol}$ (Sendo 160 do Sal e 90 das Águas).<br/>Se você esquentar $\\textbf{25 gramas}$ do cristal azul no fogo até ele ficar branco, quantos GRAMAS DE ÁGUA vão evaporar e desaparecer da sua balança?",
    "context": "💡 <strong>Contexto Prático:</strong> Um sal hidratado é uma esponja seca. A água está no peso dele. A receita diz: a cada 250g do cristal total, 90g são pura água. Se você colocar 25g na panela, quanta água vai fugir?",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>$250\\text{g}$ de Cristal ------- têm $90\\text{g}$ de Água escondida.<br/>$25\\text{g}$ de Cristal --------- têm $X\\text{g}$ de Água escondida.<br/>Notou que $25$ é $250$ dividido por 10? É só dividir o 90 por 10!",
    "options": [
      {
        "id": "a",
        "text": "16 gramas."
      },
      {
        "id": "b",
        "text": "25 gramas."
      },
      {
        "id": "c",
        "text": "5 gramas."
      },
      {
        "id": "d",
        "text": "9 gramas.",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> A matemática dos hidratos assusta no visual, mas é só olhar a proporção.<br/>Massa Molar Inteira = $250\\text{g}$. A porção de Água nisso é $5 \\times 18 = 90\\text{g}$.<br/>Como a amostra ($25\\text{g}$) é $\\frac{1}{10}$ do mol principal, a água perdida também será $\\frac{1}{10}$. Portanto, evaporaram $\\mark{9 \\text{ gramas}}$ de água e sobraram $16\\text{g}$ do pó branco no fundo da panela.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> $16\\text{g}$ é a massa do Sal Sólido que ficou na panela. O texto perguntou a água que evaporou.<br/>• <strong>Se marcou B:</strong> 25g foi o que você jogou no total. Se evaporassem 25g de água, não sobraria pó nenhum, sumiria tudo!<br/>• <strong>Se marcou C:</strong> Você marcou 5 porque viu o '$5 H_2O$' na fórmula, achando que eram 5 gramas. 5 é o número de Mols de água, que pesam 90 gramas."
  },
  {
    "id": "q4-5-7",
    "text": "<strong>Economia de Átomos (Princípio da Química Verde).</strong><br/><br/>O ENEM ama Química Verde! A 'Economia de Átomos' calcula o quanto do LIXO gerado foi parar no produto que você quer. Fórmula: (Massa do Produto Desejado / Massa Total dos Reagentes) x 100.<br/>Considere a Reação de Adição para fazer plásticos: Etileno ($C_2H_4$) + Cloro ($Cl_2$) $\\rightarrow$ Dicloroetano ($C_2H_4Cl_2$). Não sobrou nenhuma molécula extra, as duas se uniram em uma só! Qual a porcentagem de Economia de Átomos dessa reação?",
    "context": "💡 <strong>Contexto Prático:</strong> Na reação de ADIÇÃO (A + B = AB), não tem 'lixo químico', não tem gás escapando nem sobra de pó no fundo. Absolutamente tudo o que você colocou virou o Produto Final.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se você jogou $10\\text{g}$ de A e $20\\text{g}$ de B (Total $30\\text{g}$), e o seu Produto final maravilhoso pesou exatos $30\\text{g}$. O que você desperdiçou? Nada!",
    "options": [
      {
        "id": "a",
        "text": "50% de economia."
      },
      {
        "id": "b",
        "text": "0% de economia."
      },
      {
        "id": "c",
        "text": "100% de economia, pois é uma reação de adição perfeita.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Depende do rendimento da máquina."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Essa não precisa de calculadora! Na Química Verde, reações de Adição são o Santo Graal. Dois reagentes se fundem num único produto sem gerar subprodutos tóxicos ou lixo. Como a Massa do Produto é igual à Massa dos Reagentes, a fração dá 1. Multiplicado por 100 = $\\mark{100\\% \\text{ de economia de átomos}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou que por ter 2 reagentes e 1 produto o valor cairia pela metade. Mas a massa (os átomos) se conserva 100% na mesma molécula.<br/>• <strong>Se marcou D:</strong> Cuidado! Economia de Átomos é uma medida TEÓRICA da equação química (é sustentável ou não?). O Rendimento da máquina é um problema prático da fábrica. O ENEM separa bem os dois conceitos!"
  },
  {
    "id": "q4-5-8",
    "text": "<strong>Gases com Sobra (O Paradoxo do Recipiente).</strong><br/><br/>Temos um cilindro super resistente fechado a vácuo. Injetamos lá dentro $\\textbf{10 Litros}$ de gás Metano ($CH_4$) e $\\textbf{10 Litros}$ de gás Oxigênio ($O_2$). Uma faísca aciona a combustão (P e T constantes): $1 \\text{ CH}_4 + 2 \\text{ O}_2 \\rightarrow 1 \\text{ CO}_2 + 2 \\text{ H}_2\\text{O (vapor)}$.<br/>Como o $O_2$ gasta o dobro (precisa de $2$ pra $1$), os $10\\text{L}$ de Oxigênio vão ser o limitante e vão secar primeiro. O $O_2$ acaba e gasta apenas $5\\text{L}$ de Metano. A pergunta é: Após a queima, qual o VOLUME TOTAL de todos os gases somados que ficaram lá dentro passeando no tanque?",
    "context": "💡 <strong>Contexto Prático:</strong> Contabilidade pesada! O que ficou no tanque? Ficou o Gás Carbônico que nasceu. Ficou a Água de vapor que nasceu. E ficou a SOBRA do Metano que não encontrou oxigênio pra queimar. Some tudo!",
    "hint": "⚠️ <strong>Dica rápida:</strong><br/>Reagiram: $5\\text{L}$ de Metano e $10\\text{L}$ de $O_2$.<br/>Sobrou vivo: $5\\text{L}$ de Metano.<br/>Nasceu do fogo: Pela regra (1:2:1:2), os 10L do limitante $O_2$ formam $5\\text{L}$ de $CO_2$ e $10\\text{L}$ de Vapor de água.<br/>Total Final: $5\\text{L (Metano vivo)} + 5\\text{L (CO2 novo)} + 10\\text{L (Vapor novo)} = ?$",
    "options": [
      {
        "id": "a",
        "text": "20 Litros.",
        "correct": true
      },
      {
        "id": "b",
        "text": "15 Litros."
      },
      {
        "id": "c",
        "text": "10 Litros."
      },
      {
        "id": "d",
        "text": "30 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> Um clássico de Fuvest! <br/>O $O_2$ limitou a festa ($10\\text{L}$ gastos).<br/>Consumiu $5\\text{L}$ do Metano. (Sobraram $5\\text{L}$ de Metano vivos no tanque).<br/>Formou-se o Produto: O $O_2$ gera a mesma proporção pros filhos: Formou $5\\text{L}$ de $CO_2$ e $10\\text{L}$ de $H_2O$.<br/>Volume no tanque = $\\text{Sobra} + \\text{Produto}$ = $5\\text{L (CH4)} + 5\\text{L (CO2)} + 10\\text{L (H2O)} = \\mark{20 \\text{ Litros finais}}$.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você apenas somou os produtos gerados (5+10) e esqueceu do Metano que sobrou vivo!<br/>• <strong>Se marcou C:</strong> Você achou que Lavoisier deixaria sumir metade do volume. Num recipiente fechado o gás preenche tudo!<br/>• <strong>Se marcou D:</strong> Você somou a conta errada, botando os reagentes que já morreram na equação."
  },
  {
    "id": "q4-5-9",
    "text": "<strong>O Paradoxo do Vaso Aberto (A Massa que Some).</strong><br/><br/>Um aluno aquece vigorosamente $\\textbf{122,5 gramas}$ de Clorato de Potássio ($KClO_3$, $MM=122,5 \\text{ g/mol}$) em um vaso de porcelana ABERTO para o ar do laboratório. Ocorre a reação de decomposição térmica: $1 \\text{ KClO}_3 \\rightarrow 1 \\text{ KCl} + 1,5 \\text{ O}_2$. No final, o professor manda ele pesar o vaso na balança de precisão. O vaso, que antes tinha 122,5g de pó, agora pesa apenas $\\textbf{74,5 gramas}$. Como a Lei de Lavoisier de conservação das massas explica esse 'desaparecimento' mágico de 48 gramas?",
    "context": "💡 <strong>Contexto Prático:</strong> Lavoisier diz que nada se perde. Mas ele mandava fazer a conta em panela de pressão FECHADA. Se você deixa a panela aberta e produz um gás... o que o gás faz?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Olhe a equação: $KClO_3$ (pó) $\\rightarrow KCl$ (pó) + $O_2$ (Gás invisível). O que acontece com o gás quando ele é gerado numa tigela sem tampa?",
    "options": [
      {
        "id": "a",
        "text": "A massa foi consumida pelo fogo, quebrando a lei de Lavoisier."
      },
      {
        "id": "b",
        "text": "O calor sublimou o potássio, transformando o metal em energia radiante."
      },
      {
        "id": "c",
        "text": "O pó virou cinza e a cinza é mais leve."
      },
      {
        "id": "d",
        "text": "A massa 'perdida' corresponde aos 48 gramas de gás Oxigênio (O2) que foram produzidos e voaram para fora do vaso aberto.",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> A balança não está quebrada! A estequiometria prova: 1 mol do reagente ($122,5\\text{g}$) forma 1 mol de $KCl$ sólido ($74,5\\text{g}$) e 1,5 mols de gás $O_2$ ($48\\text{g}$). Como a tigela estava aberta, o gás oxigênio escapou flutuando pro teto. A balança marcou SÓ o pó que ficou preso no fundo ($74,5\\text{g}$). Lavoisier vence sempre!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> As Leis Ponderais da Química Clássica NUNCA são quebradas em reações comuns. Se a conta não bateu, o sistema estava aberto.<br/>• <strong>Se marcou B:</strong> Potássio só vira radiação/energia em reator nuclear ou bomba atômica. Num bico de Bunsen na escola ele fica lá firme e forte no sal!"
  },
  {
    "id": "q4-5-10",
    "text": "<strong>PPM no Exame de Sangue (A Matemática dos Micros).</strong><br/><br/>Um toxicologista emite um laudo assustador: o sangue de um paciente contém exatos $\\textbf{10 ppm}$ (Partes por Milhão) de Íons de Cálcio tóxico ($Ca^{2+}$). Sabendo que o laboratório analisou um balde gigante contendo $\\textbf{1 Quilograma (1000 gramas)}$ desse soro/sangue para o teste. Que massa MINÚSCULA de Cálcio é essa que assustou tanto o médico?",
    "context": "💡 <strong>Contexto Prático:</strong> PPM quer dizer que existem 10 partes de veneno espalhadas em 1 MILHÃO de partes de sangue. É uma regra de três simples, mas com muitos zeros.",
    "hint": "⚠️ <strong>Dica rápida:</strong><br/>10g de Cálcio ------ afogados em 1.000.000g de Sangue.<br/>X g de Cálcio ------ afogados em 1.000g de Sangue (seu balde).<br/>Basta cortar os zeros de um lado com os zeros do outro!",
    "options": [
      {
        "id": "a",
        "text": "10 gramas."
      },
      {
        "id": "b",
        "text": "0,01 gramas (Ou 10 miligramas).",
        "correct": true
      },
      {
        "id": "c",
        "text": "100 gramas."
      },
      {
        "id": "d",
        "text": "0,1 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>$10\\text{g} \\rightarrow 1.000.000\\text{g}$<br/>$X \\rightarrow 1.000\\text{g}$<br/>Multiplicando cruzado: $1.000.000 X = 10.000$<br/>$X = 10.000 / 1.000.000 = \\mark{0,01 \\text{ gramas}}$.<br/>Isso equivale a míseros $10 \\text{ miligramas}$ de cálcio circulando no litro todo! E já é o suficiente para ser letal ou gerar pedras gigantes nos rins!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> $10\\text{g}$ seria a resposta se o laboratório tivesse analisado 1 MILHÃO de gramas (1 Tonelada) de sangue. Mas o balde tinha só 1 kilo!<br/>• <strong>Se marcou C ou D:</strong> Erro puro de matemática básica na hora de cortar os 3 zeros do 1000 com os 6 zeros do 1.000.000."
  },
  {
    "id": "q4-5-11",
    "text": "<strong>A Produção de Aspirina (O Ápice da Estequiometria Orgânica).</strong><br/><br/>Na indústria farmacêutica Bayer, a Aspirina ($AAS$, $MM = 180 \\text{ g/mol}$) é feita aquecendo Ácido Salicílico ($AS$, $MM = 138 \\text{ g/mol}$) com excesso de Anidrido. A proporção é feliz: 1 para 1. (1 AS $\\rightarrow$ 1 AAS).<br/>A fábrica carrega o reator com um lote monumental de $\\textbf{1,38 Toneladas}$ de Ácido Salicílico. A reação química tem um $\\textbf{rendimento maravilhoso de 80\\%}$. Qual é o peso da Aspirina que as carretas vão levar para as farmácias?",
    "context": "💡 <strong>Contexto Prático:</strong> Última conta do dia! Aplique o atalho das Toneladas. 138 de reagente fazem 180 de remédio. Se você colocou 1,38 (que é o 138 dividido por 100).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Passo 1: O 138 produz 180. Então 1,38 Toneladas produz exatos 1,80 Toneladas (Teoria linda!).<br/>Passo 2: O rendimento é 80%. Corte 20% fora da promessa. Quanto é 80% do valor de 1,80 Toneladas?",
    "options": [
      {
        "id": "a",
        "text": "1,44 Toneladas.",
        "correct": true
      },
      {
        "id": "b",
        "text": "1,80 Toneladas."
      },
      {
        "id": "c",
        "text": "1,10 Toneladas."
      },
      {
        "id": "d",
        "text": "2,25 Toneladas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> Um problema que junta orgânica, inorgânica e matemática! <br/>1) $138\\text{g}$ fazem $180\\text{g}$. Logo, $1,38 \\text{ Ton}$ fariam $1,80 \\text{ Ton}$ (Proporção direta).<br/>2) A fábrica tira $80\\%$ desse lucro ideal. $0,80 \\times 1,80 = \\mark{1,44 \\text{ Toneladas de Aspirina (1440 Kg)}}$! Podem chamar as carretas para carregar!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou B:</strong> Você só fez o Passo 1 (o teórico a $100\\%$). O engenheiro de produção ia ser mandado embora se esperasse $1,80$ da esteira com esse rendimento.<br/>• <strong>Se marcou D:</strong> Você inverteu e multiplicou os $80\\%$ 'a mais' achando que a fábrica rendia $120\\%$, criando remédio mágico do nada!"
  },
  {
    "id": "q4-5-12",
    "text": "<strong>Proporção Eletrolítica: A Eletrólise da Água (Volumes Múltiplos).</strong><br/><br/>Você faz um experimento de separar a água nos seus gases formadores usando energia elétrica (Eletrólise): $2 \\text{ H}_2\\text{O} \\rightarrow 2 \\text{ H}_2 + 1 \\text{ O}_2$.<br/>Você liga a bateria e deixa o sistema rodar o dia todo. O medidor final do tanque de captura indica que você gerou um $\\textbf{Volume Total de Gases Combinados de 90 Litros}$ no tanque final. Analisando apenas a proporção volumétrica de Gay-Lussac dos gases produzidos, qual foi o volume EXCLUSIVO do gás Hidrogênio capturado nessa brincadeira?",
    "context": "💡 <strong>Contexto Prático:</strong> Não use massas nem contas absurdas! Os gases ocupam o mesmo volume. A água solta $2 \\text{ mols}$ de $H_2$ e $1 \\text{ mol}$ de $O_2$. Ou seja: A CADA 3 BOLHAS DE GÁS QUE SAEM DA ÁGUA, 2 SÃO DE HIDROGÊNIO E 1 É DE OXIGÊNIO.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Pense em frações! O total é 3 partes (2 do H2 e 1 do O2). Logo, o $H_2$ domina DOIS TERÇOS ($2/3$) do tanque. O $O_2$ domina UM TERÇO ($1/3$) do tanque. Quanto é dois terços do total de 90 Litros?",
    "options": [
      {
        "id": "a",
        "text": "30 Litros."
      },
      {
        "id": "b",
        "text": "45 Litros."
      },
      {
        "id": "c",
        "text": "90 Litros."
      },
      {
        "id": "d",
        "text": "60 Litros.",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> A matemática elegante dos Gases! A equação cospe os gases na proporção fixa de $2$ para $1$. O total da mistura é $3$ partes.<br/>Se o tanque final tem $90 \\text{ Litros}$, divida por 3 para achar quanto vale '1 parte': $90 / 3 = 30 \\text{ Litros}$.<br/>Como o Hidrogênio é dono de 2 partes (coeficiente 2), ele ocupa $2 \\times 30 = \\mark{60 \\text{ Litros}}$. E o Oxigênio fica com os $30 \\text{ Litros}$ que sobram.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> 30 Litros é a parte do Gás Oxigênio ($1 \\text{ O}_2$).<br/>• <strong>Se marcou B:</strong> Você dividiu na metade exata, achando que a água era $1 \\text{ H} + 1 \\text{ O}$. Erro violento de balanceamento ($H_2O$!).<br/>• <strong>Se marcou C:</strong> 90 Litros era a mistura total dos dois juntos, não apenas do hidrogênio."
  }
] }
      ]
    },
    {
      id: "termoquimica",
      title: "Termoquímica",
      icon: "flame",
      phases: [
        {
          id: "p5-1",
          title: "Fase 1: Diagnóstico Inicial",
          description: "Entalpia e Lei de Hess.",
          locked: false,
          questions: [
            {
              id: "q5-1",
              text: "Se a variação de entalpia (ΔH) de uma reação é -500 kJ, a reação é:",
              context: "💡 Entenda o Contexto: Sinal negativo significa que o sistema 'perdeu' energia para fora.",
              hint: "Negativo = Perdeu calor = Exotérmica.",
              options: [
                { id: "a", text: "Endotérmica e absorve calor." },
                { id: "b", text: "Exotérmica e libera calor.", correct: true },
                { id: "c", text: "Exotérmica e absorve calor." },
                { id: "d", text: "Endotérmica e libera calor." }
              ],
              explanation: "ΔH negativo indica que a entalpia final é menor que a inicial, ou seja, o sistema liberou energia. Reação <mark>Exotérmica</mark>."
            },
            {
              id: "q5-2",
              text: "Dadas as reações: A → B (ΔH = -100 kJ) e B → C (ΔH = -50 kJ). Qual o ΔH da reação global A → C?",
              context: "💡 Entenda o Contexto: Lei de Hess. O caminho não importa, só o início e o fim. Se você desce 100m e depois desce mais 50m, desceu quanto no total?",
              hint: "Some os valores de ΔH.",
              options: [
                { id: "a", text: "-50 kJ" },
                { id: "b", text: "-150 kJ", correct: true },
                { id: "c", text: "+150 kJ" },
                { id: "d", text: "+50 kJ" }
              ],
              explanation: "Pela Lei de Hess, somamos as equações: (A → B) + (B → C) = A → C. Somamos os ΔH: (-100) + (-50) = <mark>-150 kJ</mark>."
            },
            {
              id: "q5-3",
              text: "A evaporação da água (líquido para vapor) é um processo endotérmico ou exotérmico?",
              context: "💡 Entenda o Contexto: Para a água virar vapor, ela precisa esquentar (receber calor) ou esfriar (perder calor)?",
              hint: "Você precisa fornecer calor para ferver a água.",
              options: [
                { id: "a", text: "Exotérmico (libera calor)." },
                { id: "b", text: "Endotérmico (absorve calor).", correct: true },
                { id: "c", text: "Não envolve troca de calor." },
                { id: "d", text: "Depende da pressão." }
              ],
              explanation: "Para passar do estado líquido para o gasoso, as moléculas precisam ganhar energia para se separarem. Logo, absorvem calor: <mark>Endotérmico</mark>."
            },
            {
              id: "q5-4",
              text: "Qual a entalpia de formação padrão do gás Oxigênio (O₂) nas condições padrão?",
              context: "💡 Entenda o Contexto: Substâncias simples na forma mais estável têm entalpia definida como zero. É o 'nível do mar' da química.",
              hint: "Substância simples no estado padrão.",
              options: [
                { id: "a", text: "Zero", correct: true },
                { id: "b", text: "100 kJ/mol" },
                { id: "c", text: "-100 kJ/mol" },
                { id: "d", text: "Infinito" }
              ],
              explanation: "Por convenção, a entalpia de formação de substâncias simples em seu estado padrão alotrópica (como O₂, N₂, C grafite) é <mark>Zero</mark>."
            },
            {
              id: "q5-5",
              text: "Calcule o ΔH da reação H₂ + Cl₂ → 2HCl, dadas as energias de ligação: H-H (436 kJ/mol), Cl-Cl (242 kJ/mol), H-Cl (431 kJ/mol).",
              context: "💡 Entenda o Contexto: Quebrar ligações gasta energia (positivo). Formar ligações libera energia (negativo). O saldo é o ΔH.",
              hint: "ΔH = Energia Quebrada (Reagentes) - Energia Formada (Produtos).",
              options: [
                { id: "a", text: "-184 kJ", correct: true },
                { id: "b", text: "+184 kJ" },
                { id: "c", text: "-247 kJ" },
                { id: "d", text: "+92 kJ" }
              ],
              explanation: "Quebra (Reagentes): H-H (436) + Cl-Cl (242) = +678 kJ. Formação (Produtos): 2 x H-Cl (2 x 431) = -862 kJ. ΔH = +678 - 862 = <mark>-184 kJ</mark>."
            },
            {
              id: "q5-6",
              text: "A Entropia (S) é uma grandeza termodinâmica que mede:",
              context: "💡 Entenda o Contexto: Um quarto bagunçado tem mais entropia que um arrumado. Gás tem mais entropia que sólido.",
              hint: "Grau de desordem.",
              options: [
                { id: "a", text: "A energia interna do sistema." },
                { id: "b", text: "O grau de desordem ou aleatoriedade do sistema.", correct: true },
                { id: "c", text: "A velocidade da reação." },
                { id: "d", text: "O calor liberado." }
              ],
              explanation: "A entropia está associada ao <mark>grau de desordem</mark> das partículas de um sistema."
            },
            {
              id: "q5-7",
              text: "Para que uma reação química seja espontânea em temperatura e pressão constantes, a variação de Energia Livre de Gibbs (ΔG) deve ser:",
              context: "💡 Entenda o Contexto: Gibbs diz se vai ou não vai. Negativo = Vai sozinho.",
              hint: "ΔG < 0.",
              options: [
                { id: "a", text: "Positiva (ΔG > 0)." },
                { id: "b", text: "Negativa (ΔG < 0).", correct: true },
                { id: "c", text: "Igual a zero (ΔG = 0)." },
                { id: "d", text: "Independente do sinal." }
              ],
              explanation: "Uma reação é espontânea quando <mark>ΔG < 0</mark> (exergônica)."
            },
            {
              id: "q5-8",
              text: "Qual a quantidade de calor necessária para aquecer 100g de água de 20ºC para 30ºC? (Dado: calor específico da água = 1,0 cal/gºC)",
              context: "💡 Entenda o Contexto: Fórmula do 'Que MaCeTe'.",
              hint: "Q = m . c . ΔT",
              options: [
                { id: "a", text: "100 cal" },
                { id: "b", text: "1000 cal", correct: true },
                { id: "c", text: "500 cal" },
                { id: "d", text: "2000 cal" }
              ],
              explanation: "Q = 100g * 1,0 cal/gºC * (30-20)ºC = 100 * 1 * 10 = <mark>1000 cal</mark>."
            },
            {
              id: "q5-9",
              text: "Ao inverter uma equação termoquímica, o que acontece com o valor de ΔH?",
              context: "💡 Entenda o Contexto: Se subir a montanha gasta 100, descer a montanha libera 100.",
              hint: "O sinal inverte.",
              options: [
                { id: "a", text: "Permanece o mesmo." },
                { id: "b", text: "Torna-se zero." },
                { id: "c", text: "Inverte o sinal.", correct: true },
                { id: "d", text: "Duplica o valor." }
              ],
              explanation: "Se a reação direta é exotérmica (ΔH < 0), a inversa é endotérmica (ΔH > 0). O valor numérico é o mesmo, mas o <mark>sinal inverte</mark>."
            },
            {
              id: "q5-10",
              text: "Qual das formas alotrópicas do Carbono é considerada o estado padrão (entalpia de formação zero)?",
              context: "💡 Entenda o Contexto: O que é mais comum e estável na natureza? O grafite do lápis ou o diamante da joia?",
              hint: "Carbono Grafite.",
              options: [
                { id: "a", text: "Diamante" },
                { id: "b", text: "Grafite", correct: true },
                { id: "c", text: "Fulerenos" },
                { id: "d", text: "Grafeno" }
              ],
              explanation: "O <mark>Carbono Grafite</mark> é a forma alotrópica mais estável a 25ºC e 1 atm, portanto sua entalpia de formação é definida como zero."
            },
            {
              id: "q5-11",
              text: "A adição de um catalisador em uma reação química altera:",
              context: "💡 Entenda o Contexto: O catalisador é um atalho. Ele diminui o morro que a reação tem que subir.",
              hint: "Diminui a Energia de Ativação.",
              options: [
                { id: "a", text: "O ΔH da reação." },
                { id: "b", text: "O rendimento da reação." },
                { id: "c", text: "A Energia de Ativação.", correct: true },
                { id: "d", text: "O equilíbrio químico." }
              ],
              explanation: "O catalisador cria um caminho alternativo com <mark>menor Energia de Ativação</mark>, acelerando a reação, mas não altera o ΔH."
            }
          ]
        },
        {
          id: "p5-2", title: "Fase 2: Aprofundamento", description: "Exercícios de fixação.", locked: false, questions: [{
            id: "q1-13",
            text: "Considere a Lei das Proporções Múltiplas de Dalton. O nitrogênio e o oxigênio formam diversos óxidos, como N₂O, NO, NO₂ e N₂O₅. Fixando a massa do nitrogênio em 28g para todos esses compostos, qual será a razão entre as massas de oxigênio que se combinam com o nitrogênio no NO e no NO₂?",
            data: "Massas Molares: N = 14 g/mol, O = 16 g/mol",
            context: "💡 Entenda o Contexto: A Lei de Dalton afirma que quando dois elementos formam mais de um composto, se fixarmos a massa de um, a massa do outro irá variar em uma proporção de números inteiros pequenos.",
            hint: "Para 28g de N (2 mols de N), o NO precisa ter a fórmula ajustada para N₂O₂. O NO₂ precisa ser ajustado para N₂O₄. Compare as massas de Oxigênio.",
            options: [
              { id: "a", text: "1 : 1" },
              { id: "b", text: "1 : 2", correct: true },
              { id: "c", text: "2 : 3" },
              { id: "d", text: "1 : 4" }
            ],
            explanation: "No composto NO, a proporção original é 14g de N para 16g de O. Fixando N em 28g (multiplicando por 2), teremos <mark>32g de O</mark>. No composto NO₂, a proporção é 14g de N para 32g de O. Fixando N em 28g (multiplicando por 2), teremos <mark>64g de O</mark>. A razão entre o oxigênio do NO e do NO₂ é 32:64, ou seja, <mark>1 : 2</mark>."
          },
          {
            id: "q1-14",
            text: "Durante um experimento de espectroscopia, um feixe de elétrons é incidido sobre átomos de hidrogênio gasoso. Observa-se a emissão de luz ultravioleta, visível e infravermelha. De acordo com o modelo de Bohr, a emissão da série de Balmer (luz visível) ocorre quando os elétrons:",
            context: "💡 Entenda o Contexto: O átomo de hidrogênio tem várias camadas (n=1, n=2, n=3...). O elétron que cai para a camada 1 solta muita energia (UV). O que cai para a camada 2 solta energia média (Visível).",
            hint: "Série de Balmer é especificamente o retorno dos elétrons de níveis mais altos (n > 2) para o nível n=2.",
            options: [
              { id: "a", text: "Saltam do nível n=1 para níveis mais elevados." },
              { id: "b", text: "Retornam de níveis superiores (n=3, 4, 5...) exclusivamente para o nível fundamental (n=1)." },
              { id: "c", text: "Retornam de níveis superiores para o nível n=2.", correct: true },
              { id: "d", text: "São completamente ejetados do átomo, tornando-o um íon." }
            ],
            explanation: "No modelo de Bohr, a energia emitida depende do salto do elétron. O retorno de elétrons de níveis superiores para o <mark>nível n=2</mark> libera fótons cuja energia coincide com o espectro da <mark>luz visível</mark> (Série de Balmer). Se caíssem para n=1, a energia seria maior (ultravioleta)."
          },
          {
            id: "q1-15",
            text: "Um determinado ânion X²⁻ tem a mesma distribuição eletrônica que o gás nobre Criptônio (Kr, Z=36). Qual é o número atômico e a identidade do elemento X?",
            context: "💡 Entenda o Contexto: Ânions são átomos que ganharam elétrons. Se o elemento 'X' precisou ganhar 2 elétrons para ficar com 36 (igual ao Criptônio), quantos ele tinha originalmente?",
            hint: "Se X²⁻ tem 36 elétrons, o átomo neutro de X tinha 2 elétrons a menos. Z é o número de prótons (que é igual ao número de elétrons no átomo neutro).",
            options: [
              { id: "a", text: "Z = 38, Estrôncio (Sr)" },
              { id: "b", text: "Z = 34, Selênio (Se)", correct: true },
              { id: "c", text: "Z = 36, Criptônio (Kr)" },
              { id: "d", text: "Z = 32, Germânio (Ge)" }
            ],
            explanation: "Se o ânion X²⁻ é isoeletrônico do Kr, ele possui 36 elétrons. Como ele tem carga -2, isso significa que ele <mark>ganhou 2 elétrons</mark> em relação ao seu estado neutro. Logo, o átomo neutro possui 36 - 2 = 34 elétrons. Como em um átomo neutro elétrons = prótons, seu número atômico é <mark>Z = 34</mark>, que corresponde ao elemento Selênio (Se)."
          }
          ]
        },
        { id: "p5-3", title: "Fase 3: Desafio Intermediário", description: "Aumentando a complexidade.", locked: false, questions: [
  {
    "id": "q5-3-1",
    "text": "<strong>Montando o Quebra-Cabeça: A Lei de Hess.</strong><br/><br/>Você quer descobrir o $\\Delta H$ da combustão incompleta do grafite: $\\text{C(graf)} + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{CO}$. Como é difícil medir isso no laboratório, o livro te dá duas equações de apoio:<br/>I) $\\text{C(graf)} + \\text{O}_2 \\rightarrow \\text{CO}_2 \\quad \\Delta H = -393 \\text{ kJ}$<br/>II) $\\text{CO} + \\frac{1}{2}\\text{O}_2 \\rightarrow \\text{CO}_2 \\quad \\Delta H = -283 \\text{ kJ}$<br/>Para a sua equação alvo, o 'CO' precisa ficar do LADO DOS PRODUTOS (depois da seta). O que você deve fazer com as equações I e II para o quebra-cabeça encaixar perfeitamente e qual o $\\Delta H$ final?",
    "context": "💡 <strong>Contexto Prático:</strong> A Lei de Hess é um jogo de montar. Você tem que manipular as equações de apoio para que, ao serem somadas, virem a equação alvo. Se você virar uma equação ao avesso, o $\\Delta H$ dela inverte o sinal!",
    "hint": "⚠️ <strong>Dica rápida:</strong> A Eq I já tem o C(graf) no lado certo (antes da seta). Mantenha ela (-393).<br/>A Eq II tem o 'CO' antes da seta, mas você quer ele DEPOIS da seta. Inverte a Eq II (o -283 vira +283).<br/>Agora soma tudo: -393 + 283 = ?",
    "options": [
      {
        "id": "a",
        "text": "Somar as duas direto, resultando em -676 kJ."
      },
      {
        "id": "b",
        "text": "Manter a I e Inverter a II. O saldo final será de -110 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Inverter as duas, resultando em +676 kJ."
      },
      {
        "id": "d",
        "text": "Manter a I e Inverter a II. O saldo final será de +110 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Passo 1: Manter a Eq I porque o C(grafite) já está no lugar certo. $\\Delta H = -393$.<br/>Passo 2: Inverter a Eq II para jogar o Monóxido de Carbono (CO) pro lado dos produtos. $\\Delta H$ inverte o sinal e vira $\\mark{+283}$.<br/>Passo 3: Somar a banca: $-393 + 283 = \\mark{-110 \\text{ kJ}}$. A reação é exotérmica e o quebra-cabeça tá montado!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você somou direto sem olhar de que lado os ingredientes estavam. O CO ficaria como reagente se você fizesse isso.<br/>• <strong>Se marcou C:</strong> Se você inverter a primeira, o Grafite vira produto, destruindo a sua meta!<br/>• <strong>Se marcou D:</strong> Você fez o processo lógico correto, mas errou na matemática de números negativos (Se você deve 393 e paga 283, você continua devendo 110)."
  },
  {
    "id": "q5-3-2",
    "text": "<strong>Estequiometria do Fogo: Gás Metano.</strong><br/><br/>A reação de combustão do Gás Metano (o gás de rua) é: $1 \\text{ CH}_4 + 2 \\text{ O}_2 \\rightarrow \\text{CO}_2 + 2 \\text{ H}_2\\text{O} \\quad \\Delta H = -800 \\text{ kJ}$.<br/>Essa equação te avisa que QUEIMAR $1 \\text{ MOL}$ de $CH_4$ ($16 \\text{ g/mol}$) libera $800 \\text{ kJ}$ de calor para a sua panela. Num domingo de macarronada, a sua boca de fogão gastou exatos $\\textbf{32 gramas}$ de gás Metano. Qual foi a quantidade de energia total liberada nesse processo?",
    "context": "💡 <strong>Contexto Prático:</strong> Regra de Três da Termoquímica. A energia é proporcional à quantidade de lenha! Se você dobra o combustível, a energia dobra na mesma proporção.",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>1 mol ($16\\text{g}$) $\\rightarrow$ libera $800 \\text{ kJ}$.<br/>$32\\text{g}$ $\\rightarrow$ liberam $X$.<br/>Como 32 é exatamente o DOBRO de 16, a energia liberada será...",
    "options": [
      {
        "id": "a",
        "text": "- 400 kJ."
      },
      {
        "id": "b",
        "text": "- 800 kJ."
      },
      {
        "id": "c",
        "text": "- 1600 kJ.",
        "correct": true
      },
      {
        "id": "d",
        "text": "- 25600 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Receita base: Queimar $16 \\text{ gramas}$ ($1 \\text{ mol}$) de gás rende $\\mark{800 \\text{ kJ}}$.<br/>O fogão queimou $32 \\text{ gramas}$ (que são exatos $2 \\text{ mols}$). <br/>É só dobrar a energia: $800 \\times 2 = \\mark{1600 \\text{ kJ}}$ liberados (sinal negativo para indicar a liberação). Fogo alto na macarronada!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você cortou a energia pela metade, como se o fogão tivesse queimado apenas $8 \\text{ gramas}$ de gás.<br/>• <strong>Se marcou B:</strong> Você assumiu que $800 \\text{ kJ}$ era a resposta pra tudo, esquecendo que o $800$ é 'por mol', e você usou mais de 1 mol.<br/>• <strong>Se marcou D:</strong> Você multiplicou os gramas (32) direto pelos 800 kJ. Lembre-se, o 800 está atrelado ao Mol (16g), não a 1 grama!"
  },
  {
    "id": "q5-3-3",
    "text": "<strong>Energia de Ligação: Por que a quebra absorve calor?</strong><br/><br/>Toda reação química envolve 'Quebrar' as moléculas velhas dos reagentes e 'Montar' as moléculas novas dos produtos. Na teoria pura, o ato de **QUEBRAR** a ligação entre dois átomos é SEMPRE um processo Endotérmico (Sinal +, absorve calor). Qual é a explicação física de precisarmos GASTAR energia (absorver calor) para quebrar algo?",
    "context": "💡 <strong>Contexto Prático:</strong> Pense em dois ímãs grudados com muita força. Para você separá-los (quebrar a ligação), você precisa FAZER FORÇA com os braços (gastar energia). A natureza funciona igualzinho.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Átomos só se ligaram porque queriam ficar estáveis e confortáveis juntos. Para tirar eles da zona de conforto, você precisa INJETAR energia neles.",
    "options": [
      {
        "id": "a",
        "text": "Porque a quebra de ligação gera faíscas de calor (fogo) no ambiente."
      },
      {
        "id": "b",
        "text": "Porque a ligação química é um estado de menor energia e maior estabilidade. Para separar os átomos atraídos, o sistema precisa 'pagar' um custo energético (absorver calor da rua).",
        "correct": true
      },
      {
        "id": "c",
        "text": "Porque os átomos se partem ao meio, precisando de fótons de luz para se regenerar."
      },
      {
        "id": "d",
        "text": "A afirmação é falsa. Quebrar ligações é sempre exotérmico."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Lei universal da química: $\\mark{\\text{QUEBRAR custa energia (Endotérmico, +).}}$ $\\mark{\\text{FORMAR relaxa e libera energia (Exotérmico, -).}}$ <br/>Eles estavam abraçados e estáveis. Separar exige muita energia de fora (calor do fogo, faísca, etc) para vencer a força magnética que os une.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Se gerasse calor pro ambiente, o processo seria Exotérmico, e o enunciado já jurou pra você que quebrar é Endotérmico!<br/>• <strong>Se marcou C:</strong> Nós quebramos LIGAÇÕES (as 'cordas' entre eles), nós não partimos os ÁTOMOS (o núcleo) ao meio! Isso seria fissão nuclear.<br/>• <strong>Se marcou D:</strong> Cuidado com o senso comum de que 'destruir libera força'. Na química, destruir a ponte exige um marreta pesada (gastar energia)."
  },
  {
    "id": "q5-3-4",
    "text": "<strong>Poder Calorífico: Álcool vs Gasolina.</strong><br/><br/>No posto de combustível, você não compra 'mols' de gasolina, você compra Litros/Quilos! Vamos calcular quem é mais forte no peso.<br/>O Etanol ($C_2H_6O$, $46 \\text{ g/mol}$) tem $\\Delta H = -1380 \\text{ kJ/mol}$.<br/>O Octano/Gasolina ($C_8H_{18}$, $114 \\text{ g/mol}$) tem $\\Delta H = -5472 \\text{ kJ/mol}$.<br/>Dividindo a energia liberada pela massa molar de cada um ($kJ / grama$), a gente acha o **Poder Calorífico**. Quem libera MAIS energia por cada **1 grama** queimado e é, portanto, o combustível mais eficiente em peso?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa cai muito no Enem para biocombustíveis! Não compare a energia do Mol, porque a Gasolina é 'gordona' e o Álcool é 'magrinho'. Compare a energia por Grama (Faça a divisão).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Etanol: $1380 / 46 = 30 \\text{ kJ}$ em cada grama.<br/>Gasolina: $5472 / 114 = ?$ (Dica: $5400 / 100$ já dá um número perto de 50). <br/>Quem bateu a pontuação mais alta por grama?",
    "options": [
      {
        "id": "a",
        "text": "O Etanol, que libera cerca de 30 kJ/g."
      },
      {
        "id": "b",
        "text": "A Gasolina, que libera cerca de 48 kJ/g.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Ambos empatam em 46 kJ/g."
      },
      {
        "id": "d",
        "text": "A Gasolina, porque sua massa é maior e ela atrai mais calor."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Esse é o segredo dos motores! <br/>Poder Calorífico do Etanol = $1380 / 46 = \\mark{30 \\text{ kJ/g}}$.<br/>Poder Calorífico da Gasolina = $5472 / 114 = \\mark{48 \\text{ kJ/g}}$.<br/>A $\\mark{\\text{Gasolina é a campeã}}$! Com apenas 1 graminha dela, seu carro anda muito mais do que com 1 graminha de álcool. Por isso o álcool gasta mais rápido no tanque do seu pai.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você deve ter errado a divisão básica na hora de armar a conta do Octano.<br/>• <strong>Se marcou C:</strong> Eles não empatam. A Gasolina tem longas cadeias de carbono e hidrogênio, excelentes para armazenar energia explosiva.<br/>• <strong>Se marcou D:</strong> A Gasolina ganha, mas não porque a massa é maior (combustíveis com oxigênio na fórmula, igual a Glicose que é enorme, são péssimos em eficiência por grama). Ela ganha porque a divisão matemática de kJ/g foi maior."
  },
  {
    "id": "q5-3-5",
    "text": "<strong>A Mentira do Catalisador e o $\\Delta H$.</strong><br/><br/>Um aluno usa um Catalisador na sua reação. Ele vê a reação acontecer 10 vezes mais rápido, borbulhando intensamente. O Catalisador atua ACHATANDO a lombada do gráfico (abaixando a Energia de Ativação), deixando o caminho mais fácil pros reagentes virarem produtos. Empolgado, o aluno diz: 'Como a reação ficou mega rápida e o gráfico achatou, o $\\Delta H$ de energia final que ela liberou também diminuiu!'. Essa afirmação está correta na Termodinâmica?",
    "context": "💡 <strong>Contexto Prático:</strong> O Elevador! O $\\Delta H$ só se importa com o Térreo (Reagente) e com a Cobertura (Produto). O Catalisador apenas trocou a escada velha pelo elevador moderno. A altura do prédio mudou?",
    "hint": "⚠️ <strong>Dica rápida:</strong> O $\\Delta H = H_{\\text{final}} - H_{\\text{inicial}}$. O catalisador não muda a química do Produto e nem do Reagente. Ele só é um Uber pra você chegar mais rápido.",
    "options": [
      {
        "id": "a",
        "text": "Sim, pois mais velocidade significa mais calor dissipado."
      },
      {
        "id": "b",
        "text": "Não. O catalisador apenas diminui a energia de ativação e acelera a reação. O $\\Delta H$ (saldo final de energia) PERMANECE EXATAMENTE O MESMO.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Sim. O catalisador é consumido no meio da reação, roubando energia do $\\Delta H$."
      },
      {
        "id": "d",
        "text": "Não. O catalisador AUMENTA o $\\Delta H$ em níveis exponenciais."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Questão certa em 10/10 provas de vestibular! $\\mark{\\text{O Catalisador NUNCA altera o } \\Delta H}$. Ele altera a Velocidade, ele achata a Energia de Ativação ($E_a$), mas o salto do trampolim (Reagente) pra água (Produto) continua da mesmíssima altura.<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A ou D:</strong> É um erro cognitivo comum achar que 'reação mais rápida e furiosa' libera mais energia no total. Ela libera a MESMA energia, só que num tempo menor.<br/>• <strong>Se marcou C:</strong> Outra regra sagrada: Catalisador entra no pote e sai do pote VIVO E INTACTO. Ele nunca é consumido!"
  },
  {
    "id": "q5-3-6",
    "text": "<strong>Conta de Energia de Ligação (A Quebra Dupla).</strong><br/><br/>Vamos calcular a Energia de Ligação da Síntese do HCl: $1 \\text{ H-H} + 1 \\text{ Cl-Cl} \\rightarrow 2 \\text{ H-Cl}$.<br/>Tabela de forças: <br/>Ligar/Quebrar H-H = $436 \\text{ kJ/mol}$.<br/>Ligar/Quebrar Cl-Cl = $242 \\text{ kJ/mol}$.<br/>Ligar/Quebrar H-Cl = $431 \\text{ kJ/mol}$.<br/>Lembre-se: Reagentes = Positivo (Gasta pra quebrar). Produtos = Negativo (Lucra quando forma). Faça a contabilidade e descubra o $\\Delta H$ dessa reação.",
    "context": "💡 <strong>Contexto Prático:</strong> Some todo o gasto (os caras da esquerda positivos). Depois some todo o lucro (os caras da direita negativos). CUIDADO: olhe o coeficiente '2' na frente da molécula H-Cl! O Produto formou 2 vezes!",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Gasto: Quebrou 1 (H-H) = $+436$. Quebrou 1 (Cl-Cl) = $+242$. <br/>Lucro: Formou DUAS (H-Cl). Multiplique $-431$ por 2. <br/>Junte o montante gasto com o montante lucrado para fechar o caixa.",
    "options": [
      {
        "id": "a",
        "text": "+ 247 kJ (Endotérmica)."
      },
      {
        "id": "b",
        "text": "- 184 kJ (Exotérmica).",
        "correct": true
      },
      {
        "id": "c",
        "text": "+ 678 kJ (Endotérmica)."
      },
      {
        "id": "d",
        "text": "- 862 kJ (Exotérmica)."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Esquerda (Gasto para Quebrar): $+436 \\text{ (H-H)} + 242 \\text{ (Cl-Cl)} = \\mark{+ 678 \\text{ kJ}}$.<br/>Direita (Lucro na Formação): Tem um '2' na frente! Então formou $2 \\times (-431) = \\mark{- 862 \\text{ kJ}}$.<br/>Saldo Final: $678 - 862 = \\mark{- 184 \\text{ kJ}}$. <br/>(Ficou negativo, reação exotérmica!)<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você esqueceu o '2' e fez $678 - 431 = +247$. Sempre verifique o balanceamento da equação inteira!<br/>• <strong>Se marcou C:</strong> Esse é apenas o gasto que você teve quebrando as coisas do lado esquerdo, e você não terminou o balanço bancário.<br/>• <strong>Se marcou D:</strong> Esse é apenas o lucro do lado direito sem abater os gastos do esquerdo."
  },
  {
    "id": "q5-3-7",
    "text": "<strong>A Pegadinha dos Estados Físicos (Gás vs Líquido).</strong><br/><br/>Você queima Hidrogênio no laboratório. <br/>Equação A: $H_2 + \\frac{1}{2} O_2 \\rightarrow \\text{H}_2\\text{O }\\textbf{(líquida)} \\quad \\Delta H = -286 \\text{ kJ}$.<br/>Equação B: $H_2 + \\frac{1}{2} O_2 \\rightarrow \\text{H}_2\\text{O }\\textbf{(gás)} \\quad \\Delta H = -242 \\text{ kJ}$.<br/>Os reagentes são os mesmos, as proporções são as mesmas, mas a Equação A liberou MUITO MAIS energia de calor (-286) para o ar do que a Equação B (-242). Por que produzir vapor d'água parece 'roubar' parte do calor do $\\Delta H$?",
    "context": "💡 <strong>Contexto Prático:</strong> Água líquida virando vapor d'água exige o que? Exige muito calor (Vaporização Endotérmica)! A natureza cobra esse imposto.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O fogo do hidrogênio libera 286. Mas se o produto final exige se manter como um GÁS bem quente, a própria água vai ter que 'sequestrar' uma parte desse calor para não voltar a ser líquida. Ela rouba o calor antes de jogar pra fora da panela.",
    "options": [
      {
        "id": "a",
        "text": "Porque moléculas gasosas são mais leves, não precisando emitir calor."
      },
      {
        "id": "b",
        "text": "Porque para se manter no estado GASOSO, a água precisa ABSORVER parte do calor da própria reação. Então ela libera menos 'troco' pro ambiente externo.",
        "correct": true
      },
      {
        "id": "c",
        "text": "É uma quebra na lei de Hess e as tabelas devem estar erradas."
      },
      {
        "id": "d",
        "text": "Porque o estado líquido conduz eletricidade, potencializando o fogo."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Uma das regras mais finas da termoquímica: $\\mark{\\text{O Estado Físico altera o } \\Delta H}$!<br/>A água nasceu. Pra ficar gasosa (Vaporização), ela precisa de Energia. Ela pega uma 'mordida' da energia do próprio fogo (-44 kJ) para se sustentar como gás. Logo, a sobra líquida de calor jogada na sua cara é menor (-242 kJ).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> As massas de H2O gasoso e líquido são idênticas. Matéria não engorda ou emagrece mudando de estado.<br/>• <strong>Se marcou C:</strong> As tabelas estão perfeitas. Se você usar a Lei de Hess somando a Equação da água evaporando, você prova isso matematicamente!<br/>• <strong>Se marcou D:</strong> Água pura do laboratório não conduz eletricidade (precisaria de sais para isso), e eletricidade não entra nessa combustão térmica."
  },
  {
    "id": "q5-3-8",
    "text": "<strong>Fórmula Bruta: Entalpia de Formação no PV=nRT do Calor.</strong><br/><br/>Reação: $C_3H_8 + 5 \\text{ O}_2 \\rightarrow 3 \\text{ CO}_2 + 4 \\text{ H}_2\\text{O}$.<br/>O exercício te dá as peças prontas. Você só precisa aplicar $\\Delta H = H_{\\text{final}} - H_{\\text{inicial}}$.<br/>Energia dos Reagentes (Inicial): O Propano ($C_3H_8$) vale $\\textbf{-100 kJ}$. O Oxigênio é substância simples e vale $\\textbf{0}$. Logo, Inicial = $\\textbf{-100}$.<br/>Energia dos Produtos (Final): O $CO_2$ vale $-400$ (e são 3 deles, logo $-1200$). A Água vale $-250$ (e são 4 delas, logo $-1000$). Final = $-1200 + -1000$ = $\\textbf{-2200}$.<br/>Aplicando $\\Delta H = \\text{Final} - \\text{Inicial}$, qual o saldo final?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a conta do sinal de Menos com Menos. $\\Delta H = (-2200) - (-100)$. Lembre que o 'menos' da fórmula encosta no 'menos' do número do Propano.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Opostos se repelem e iguais se somam! Menos com Menos dá Mais. A conta vira: $-2200 + 100$. Você deve 2200 pro banco e paga 100.",
    "options": [
      {
        "id": "a",
        "text": "- 2300 kJ."
      },
      {
        "id": "b",
        "text": "- 2100 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "+ 2100 kJ."
      },
      {
        "id": "d",
        "text": "+ 2300 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Fórmula: $\\Delta H = H_{\\text{final}} - H_{\\text{inicial}}$<br/>$\\Delta H = (-2200) - (-100)$<br/>O Menos com Menos vira Mais: $\\Delta H = -2200 + 100$<br/>$\\Delta H = \\mark{- 2100 \\text{ kJ}}$. Combustão violenta e exotérmica, perfeita!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você esqueceu que o Propano já tinha sinal negativo, e fez $-2200 - 100$, cavando sua dívida mais fundo no banco.<br/>• <strong>Se marcou C:</strong> Você inverteu a fórmula inteira fazendo Inicial - Final.<br/>• <strong>Se marcou D:</strong> Você inverteu a fórmula e ainda por cima somou os números, desastre duplo algébrico!"
  },
  {
    "id": "q5-3-9",
    "text": "<strong>Calorímetro Simples (Medindo o valor do Amendoim).</strong><br/><br/>Para descobrir quantas calorias o amendoim tem, o aluno bota fogo num amendoim embaixo de um 'Calorímetro' (uma panela de cobre contendo $\\textbf{200 gramas de água}$). O fogo do amendoim esquenta a água. O termômetro da água sobe de $\\textbf{20 ºC}$ para $\\textbf{40 ºC}$. Sabendo que o calor da água é $1 \\text{ cal/gºC}$ e usando o Que MaCeTe ($Q = m \\cdot c \\cdot \\Delta T$), quanta energia esse ÚNICO amendoim tinha guardada dentro dele?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a vida real da nutrição. A energia que o alimento tinha foi $100\\%$ transferida para a água do calorímetro. Se a água engordou 10 quilos térmicos, o amendoim tinha 10 quilos térmicos.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Massa = 200g. 'c' = 1. A Variação de Temperatura ($\\Delta T$) = $40 - 20 = 20 ºC$.<br/>Multiplique os três: $200 \\times 1 \\times 20$.",
    "options": [
      {
        "id": "a",
        "text": "400 calorias."
      },
      {
        "id": "b",
        "text": "8000 calorias."
      },
      {
        "id": "c",
        "text": "4000 calorias.",
        "correct": true
      },
      {
        "id": "d",
        "text": "800 calorias."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Usando a Conservação de Energia (O que a água ganhou foi o que o amendoim perdeu):<br/>$Q = 200 \\cdot 1 \\cdot (40 - 20)$<br/>$Q = 200 \\cdot 20$<br/>$Q = \\mark{4000 \\text{ calorias}}$ (ou $4 \\text{ kcal}$). Esse único grão de amendoim guarda uma 'bomba' de 4 quilocalorias dentro do corpo dele!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você multiplicou os $20\\text{ºC}$ apenas pela primeira dezena da massa e esqueceu dos zeros finais.<br/>• <strong>Se marcou B:</strong> Você multiplicou a massa pela Temperatura Final da panela ($40\\text{ºC}$) ao invés de usar a Diferença (os $20\\text{ºC}$ de salto).<br/>• <strong>Se marcou D:</strong> Você multiplicou tudo certo mas engoliu um zero no caminho mental."
  },
  {
    "id": "q5-3-10",
    "text": "<strong>Entalpia de Neutralização Contínua.</strong><br/><br/>A reação de Neutralização Forte (Ácido forte matando Base forte) tem um segredo da natureza: Ela $\\textbf{SEMPRE}$ libera exatamente $\\textbf{-57 kJ}$ para cada $\\textbf{1 mol de Água}$ formada. Não importa de quem seja a culpa. Sabendo disso, o que acontece com a energia liberada num balde se a reação formar exatos $\\textbf{3 mols}$ de Água líquida pura?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a 'constante da neutralização'. Se 1 molécula de água salva o mundo soltando 57 kJ... se você salvar o mundo 3 vezes, o que acontece?",
    "hint": "⚠️ <strong>Dica rápida:</strong> A matemática aqui é reta: $1 \\text{ mol de } H_2O$ = $-57 \\text{ kJ}$.<br/>$3 \\text{ mols de } H_2O$ = $3 \\times -57$.",
    "options": [
      {
        "id": "a",
        "text": "Continua sendo -57 kJ, pois é uma constante universal de temperatura."
      },
      {
        "id": "b",
        "text": "-171 kJ, o calor liberado triplica proporcionalmente à quantidade de água.",
        "correct": true
      },
      {
        "id": "c",
        "text": "-19 kJ, pois o calor divide pelo volume de líquido."
      },
      {
        "id": "d",
        "text": "+171 kJ, pois formar água pura é endotérmico."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Na Termoquímica o Calor é uma Grandeza Extensiva (ele depende e obedece da quantidade de massa!). <br/>Se formar 1 pingo de água libera $57 \\text{ kJ}$, formar 3 pingos exige e libera 3 vezes mais fogo pro tanque: $3 \\times -57 = \\mark{- 171 \\text{ kJ}}$. A panela vai ferver e muito cuidado com a mão!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> As unidades e temperaturas das moléculas podem ser constantes, mas o CALOR TOTAL ($\\Delta H$) acumula com o peso do lote todo.<br/>• <strong>Se marcou C:</strong> Você inverteu a estequiometria e dividiu o calor. Reação forte não fraqueja com maior volume de reagentes.<br/>• <strong>Se marcou D:</strong> Neutralização de ácido de bateria é extremamente agressiva e Exotérmica (Esquenta!). Sinal de mais (+) seria congelar a água."
  },
  {
    "id": "q5-3-11",
    "text": "<strong>Múltiplas Equações na Lei de Hess (Passo a Passo).</strong><br/><br/>Seu objetivo: $A \\rightarrow C$.<br/>Você tem duas armas:<br/>Eq I) $A \\rightarrow B \\quad \\Delta H = +20 \\text{ kJ}$<br/>Eq II) $C \\rightarrow B \\quad \\Delta H = -30 \\text{ kJ}$<br/>Se você olhar, a Eq I tem o 'A' certinho na esquerda. Mas a Eq II tem o 'C' na esquerda, e o nosso Alvo quer o 'C' na DIREITA (Produtos). Aplique as duas regras sagradas de Hess, corte o 'B' e encontre o valor final do seu Alvo.",
    "context": "💡 <strong>Contexto Prático:</strong> Você quer matar o B (pra ele sumir) e colocar o A e o C na posição certa. Na Eq II, você tem que dar um 'Cavalo de Pau' (virar de trás pra frente) pro C ir pra onde deve e o B ir pra esquerda (onde ele vai ser cortado e aniquilado pelo B da direita da Eq I).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>1. Mantenha a Eq I inteira: $+20$<br/>2. INVERTA a Eq II. A equação vira $B \\rightarrow C$ e o sinal inverte (Vira $+30$).<br/>3. A equação I tem B na direita. A equação II tem B na esquerda. Corta os dois! Sobra $A \\rightarrow C$.<br/>4. Soma a conta: $+20$ com $+30$ = ?",
    "options": [
      {
        "id": "a",
        "text": "- 10 kJ."
      },
      {
        "id": "b",
        "text": "+ 50 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "+ 10 kJ."
      },
      {
        "id": "d",
        "text": "- 50 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Lei de Hess é uma delícia quando pega o ritmo!<br/>Eq I: Fica normal $\\rightarrow$ $+20 \\text{ kJ}$.<br/>Eq II: Inverte para acertar o gol $\\rightarrow$ O $-30$ vira $+30 \\text{ kJ}$.<br/>Soma total matemática: $20 + 30 = \\mark{+ 50 \\text{ kJ}}$. O processo mágico é Endotérmico!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você somou a equação sem inverter NINGUÉM ($+20 - 30$). Se fizesse isso, a sua meta final continuaria com o 'C' atolado do lado errado (nos reagentes).<br/>• <strong>Se marcou C:</strong> Você inverteu quem não devia (a Eq I em vez da II).<br/>• <strong>Se marcou D:</strong> Erro puro de sinais matemáticos."
  },
  {
    "id": "q5-3-12",
    "text": "<strong>Estabilidade e $\\Delta H_f$: Quem é o Rei de Roma?</strong><br/><br/>A termoquímica avisa: 'Quanto MAIS negativo for o $\\Delta H_f$ (Entalpia de Formação) de uma molécula, MAIS energia ela jogou fora quando nasceu, logo ela tem pouca energia acumulada e é incrivelmente ESTÁVEL e dura na queda'.<br/>Compare três gases:<br/>Gás X: $\\Delta H_f = - 110 \\text{ kJ/mol}$.<br/>Gás Y: $\\Delta H_f = + 22 \\text{ kJ/mol}$.<br/>Gás Z: $\\Delta H_f = - 390 \\text{ kJ/mol}$.<br/>Baseado puramente na regra termodinâmica da preguiça, qual desses três gases é o mais ESTÁVEL e resistente do universo?",
    "context": "💡 <strong>Contexto Prático:</strong> Na natureza, os bilionários de energia (os que têm $\\Delta H$ positivo ou pouco negativo) são inquietos, instáveis e explodem fácil. Os mendigos de energia (que jogaram TUDO fora pro ambiente e têm muito $\\Delta H$ negativo) são as rochas estáveis e intocáveis do planeta.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O mais 'negativo' de todos é quem perdeu mais energia. O menor número da lista (mais no fundo do buraco do gráfico) é o mais estável.",
    "options": [
      {
        "id": "a",
        "text": "O Gás Y (+22), pois estabilidade é igual à carga positiva forte."
      },
      {
        "id": "b",
        "text": "O Gás X (-110)."
      },
      {
        "id": "c",
        "text": "O Gás Z (-390), porque liberou mais energia ao ser formado, atingindo um patamar de energia interna baixíssimo e muito relaxado.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Nenhum deles é estável, a estabilidade ocorre apenas em sólidos."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Essa regra salva vidas! $\\mark{\\text{Menor Entalpia = Maior Estabilidade}}$. O Gás Z é o nosso Gás Carbônico real! Ele perdeu estrondosos $-390 \\text{ kJ}$ de energia quando o carvão queimou. Ele caiu pro fundo do poço da preguiça termodinâmica. Pra você tirar o $CO_2$ de lá e destruir ele, você tem que injetar $+390 \\text{ kJ}$ de força de volta! É uma molécula blindada pelo cansaço!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> O Gás Y (que é endotérmico na formação) tem um acúmulo de energia interna absurdo. Ele é uma bomba-relógio louca pra explodir e voltar a ficar pobre de novo (Instabilidade pura).<br/>• <strong>Se marcou B:</strong> O X é estável, mas o número $-110$ perde feio pro fosso do $-390$.<br/>• <strong>Se marcou D:</strong> Gases como Nitrogênio (N2) ou Dióxido de Carbono (CO2) são extremamente estáveis mesmo em estado gasoso flutuando na sua frente agora."
  }
] },
        { id: "p5-4", title: "Fase 4: Desafio Avançado", description: "Problemas complexos.", locked: false, questions: [
  {
    "id": "q5-4-1",
    "text": "<strong>Lei de Hess Nível Boss (Multiplicando e Invertendo).</strong><br/><br/>Você quer calcular a entalpia da síntese do Metano: $\\text{C} + 2 \\text{ H}_2 \\rightarrow \\text{CH}_4$.<br/>Você tem três equações de apoio:<br/>I) $\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2 \\quad \\Delta H = -390 \\text{ kJ}$<br/>II) $\\text{H}_2 + \\frac{1}{2} \\text{O}_2 \\rightarrow \\text{H}_2\\text{O} \\quad \\Delta H = -280 \\text{ kJ}$<br/>III) $\\text{CH}_4 + 2 \\text{ O}_2 \\rightarrow \\text{CO}_2 + 2 \\text{ H}_2\\text{O} \\quad \\Delta H = -890 \\text{ kJ}$<br/>Para montar o quebra-cabeça, o 'C' já está certo. Mas você precisa de DOIS $H_2$ nos reagentes, e o $CH_4$ nos produtos. Qual o $\\Delta H$ final dessa brincadeira?",
    "context": "💡 <strong>Contexto Prático:</strong> O ENEM ama colocar 3 equações. A regra é focar em QUEM você quer. Você quer $2 \\text{ H}_2$ antes da seta? Multiplique a Eq II inteira (inclusive o $\\Delta H$) por 2. Você quer o $CH_4$ depois da seta? Inverta a Eq III (e o sinal do $\\Delta H$).",
    "hint": "⚠️ <strong>Dica rápida:</strong><br/>Eq I: Fica igual (-390).<br/>Eq II: Multiplica por 2 (-560).<br/>Eq III: Inverte o lado (+890).<br/>Soma tudo: $-390 - 560 + 890 = ?$",
    "options": [
      {
        "id": "a",
        "text": "- 1560 kJ."
      },
      {
        "id": "b",
        "text": "- 60 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "+ 60 kJ."
      },
      {
        "id": "d",
        "text": "- 1000 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> É um jogo de Lego químico!<br/>Mantém a I: $\\Delta H = -390$<br/>Dobra a II para ter $2H_2$: $\\Delta H = 2 \\times (-280) = -560$<br/>Inverte a III para o Metano virar produto: $\\Delta H = +890$<br/>Somando as dívidas e lucros: $(-390) + (-560) + 890 = -950 + 890 = \\mark{-60 \\text{ kJ}}$. A formação do Metano é exotérmica em 60 kJ!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você somou todas sem inverter o sinal da Equação III, criando um buraco negro de energia.<br/>• <strong>Se marcou C:</strong> Você inverteu os sinais matemáticos na hora de somar, ficando no 'lucro' (+).<br/>• <strong>Se marcou D:</strong> Você esqueceu de multiplicar a Equação II por 2. Hess exige que, se você mexe na equação, tem que mexer no $\\Delta H$ na mesma hora."
  },
  {
    "id": "q5-4-2",
    "text": "<strong>Rendimento e Fogo (O Fogão que Vaza).</strong><br/><br/>Queimar $1 \\text{ mol}$ de Etanol ($46 \\text{ g/mol}$) libera $\\textbf{1300 kJ}$ de calor. Você está num acampamento e quer ferver uma panela de água. Você queima exatos $\\textbf{460 gramas}$ de Álcool (que dão $10 \\text{ mols}$). A teoria diz que você deveria receber $13.000 \\text{ kJ}$ de fogo. Porém, o vento sopra forte e o fogareiro tem um $\\textbf{rendimento de apenas 40\\%}$ (ele perde $60\\%$ do calor pro ar). Qual é a energia REAL que vai bater no fundo da sua panela?",
    "context": "💡 <strong>Contexto Prático:</strong> A física é linda no papel, mas no mundo real o vento rouba seu calor! O 'Rendimento' em termodinâmica significa a porcentagem da energia gerada que é realmente USADA para o seu objetivo (esquentar a panela).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Passo 1: O calor total gerado pela queima de 10 mols é $13.000 \\text{ kJ}$.<br/>Passo 2: Só 40% disso não fugiu com o vento. Calcule 40% de 13.000.",
    "options": [
      {
        "id": "a",
        "text": "13.000 kJ."
      },
      {
        "id": "b",
        "text": "7.800 kJ."
      },
      {
        "id": "c",
        "text": "5.200 kJ.",
        "correct": true
      },
      {
        "id": "d",
        "text": "1.300 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Gasto: $460\\text{g} = 10 \\text{ mols}$.<br/>Calor Total do Fogo: $10 \\times 1300 = 13.000 \\text{ kJ}$.<br/>Aproveitamento: O vento levou $60\\%$, a panela só ficou com $40\\%$.<br/>$0,40 \\times 13.000 = \\mark{5.200 \\text{ kJ}}$. Você gastou álcool à beça pra esquentar muito pouco!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você ignorou o vento e a eficiência de $40\\%$ da máquina térmica.<br/>• <strong>Se marcou B:</strong> Esse foi o calor PERDIDO para a atmosfera (os $60\\%$). A questão quer a energia real que esquentou a panela.<br/>• <strong>Se marcou D:</strong> Você calculou para apenas 1 mol ($46\\text{g}$) e não para os $460\\text{g}$ despejados no fogareiro."
  },
  {
    "id": "q5-4-3",
    "text": "<strong>Energia de Ligação Brutal (Síntese da Amônia).</strong><br/><br/>A indústria Haber-Bosch salva o mundo fazendo: $\\text{N}_2 + 3 \\text{ H}_2 \\rightarrow 2 \\text{ NH}_3$.<br/>Energias de Ligação:<br/>$N\\equiv N$ (Tripla) = gasta $945 \\text{ kJ}$ pra quebrar.<br/>$H-H$ (Simples) = gasta $436 \\text{ kJ}$ pra quebrar.<br/>$N-H$ (Simples) = libera $-390 \\text{ kJ}$ ao formar.<br/>CUIDADO: A molécula de $NH_3$ tem TRÊS ligações $N-H$ dentro dela, e a equação formou DUAS moléculas dessas inteiras ($2 \\times 3 = 6$ braços no total). Qual é o $\\Delta H$ global?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa cai muito! Desenhe as moléculas na mente. Reagentes quebram (sinal +). Produtos formam (sinal -). Multiplique o valor pelo número de ligações individuais de cada molécula.",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Gasto (Quebra): $+945$ (do $N_2$) + $3 \\times 436$ (dos $3 \\text{ H}_2$). Isso dá $945 + 1308 = +2253$.<br/>Lucro (Formação): A molécula $NH_3$ tem 3 braços. Como são DUAS moléculas, são 6 braços! $6 \\times (-390) = -2340$.<br/>Saldo final = $2253 - 2340$.",
    "options": [
      {
        "id": "a",
        "text": "+ 87 kJ."
      },
      {
        "id": "b",
        "text": "- 87 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "- 390 kJ."
      },
      {
        "id": "d",
        "text": "+ 1083 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Custos de Quebra (+): $945 \\text{ (uma tripla)} + 1308 \\text{ (três simples)} = +2253 \\text{ kJ}$.<br/>Lucros de Formação (-): A molécula $NH_3$ é um 'tripé' com 3 ligações $N-H$. Como a estequiometria tem um '2' na frente ($2 \\text{ NH}_3$), formam-se 6 perninhas! $6 \\times -390 = -2340 \\text{ kJ}$.<br/>Saldo = $+2253 - 2340 = \\mark{-87 \\text{ kJ}}$. A reação é Exotérmica!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você inverteu a lógica. Você lucrou mais na formação do que gastou na quebra, então o saldo tem que ser negativo (-), a energia sobrou!<br/>• <strong>Se marcou C:</strong> Esse é o valor de uma única ligação N-H se formando.<br/>• <strong>Se marcou D:</strong> Você multiplicou a formação apenas por 2, esquecendo que CADA $NH_3$ tem três pontes $N-H$ na sua estrutura 3D (3x2=6)."
  },
  {
    "id": "q5-4-4",
    "text": "<strong>Achando a Entalpia de Formação Escondida.</strong><br/><br/>Você tem a equação da queima do Metano: $1 \\text{ CH}_4 + 2 \\text{ O}_2 \\rightarrow 1 \\text{ CO}_2 + 2 \\text{ H}_2\\text{O}$. A energia total liberada é $\\Delta H = -800 \\text{ kJ}$.<br/>Você tem a tabela de Entalpias de Formação: O $CO_2$ vale $-400 \\text{ kJ}$, e a $H_2O$ vale $-250 \\text{ kJ}$. O $O_2$ vale $0$ (Substância simples).<br/>O vestibular te dá o $\\Delta H$ final (-800) mas esconde o $H$ inicial do $CH_4$ (o X). Usando $\\Delta H = H_{\\text{final}} - H_{\\text{inicial}}$, descubra o valor da entalpia de formação do Gás Metano ($X$).",
    "context": "💡 <strong>Contexto Prático:</strong> É pura álgebra. A fórmula é $\\Delta H = (H_P) - (H_R)$. Você já tem a resposta do final (-800), você quer descobrir quem era a peça que estava na esquerda.",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Final (Produtos): $1(-400) + 2(-250) = -400 - 500 = -900$.<br/>Inicial (Reagentes): $1(X) + 0 = X$.<br/>Equação: $-800 = (-900) - (X)$. Isole o X!",
    "options": [
      {
        "id": "a",
        "text": "+ 100 kJ."
      },
      {
        "id": "b",
        "text": "- 100 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "- 1700 kJ."
      },
      {
        "id": "d",
        "text": "+ 900 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Montando a balança: $\\Delta H = H_{\\text{Produtos}} - H_{\\text{Reagentes}}$.<br/>$-800 = [(-400) + (-500)] - [X + 0]$<br/>$-800 = -900 - X$<br/>Passa o X pra esquerda e o 800 pra direita (inverte os sinais):<br/>$X = -900 + 800$<br/>$X = \\mark{-100 \\text{ kJ}}$. A entalpia de formação do Metano é de -100 kJ/mol!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você engoliu um sinal negativo de álgebra. O $-X$ exige cuidado ao mudar de lado da igualdade!<br/>• <strong>Se marcou C:</strong> Você somou $-800$ com $-900$, jogando a álgebra pela janela e aumentando a dívida do carbono.<br/>• <strong>Se marcou D:</strong> Esse é apenas o valor total dos produtos (-900), mas você não abateu o Delta H (-800) dele."
  },
  {
    "id": "q5-4-5",
    "text": "<strong>Poder Calorífico Específico (Qual combustível carregar?).</strong><br/><br/>A NASA quer mandar um foguete pra Lua e precisa do combustível mais EFICIENTE EM MASSA (libera muita energia e pesa muito pouco).<br/>Gás Hidrogênio ($H_2$, $2 \\text{ g/mol}$) tem $\\Delta H = -286 \\text{ kJ/mol}$.<br/>Gás Metano ($CH_4$, $16 \\text{ g/mol}$) tem $\\Delta H = -800 \\text{ kJ/mol}$.<br/>Carvão ($C$, $12 \\text{ g/mol}$) tem $\\Delta H = -396 \\text{ kJ/mol}$.<br/>Dividindo a energia pela massa de cada um para achar a força de $\\textbf{1 ÚNICO GRAMA}$, qual deles deve ser escolhido pela NASA?",
    "context": "💡 <strong>Contexto Prático:</strong> Metano libera 800 kJ por MOL! Parece gigante! Mas um mol de metano pesa um absurdo (16g) perto do hidrogênio (2g). Num foguete, cada grama de peso importa.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Divida a Energia pela Massa de cada um.<br/>$H_2$: $286 / 2 = ?$ <br/>Metano: $800 / 16 = ?$ <br/>Carvão: $396 / 12 = ?$<br/>Quem deu o maior número por grama?",
    "options": [
      {
        "id": "a",
        "text": "O Metano, pois 800 kJ é o maior número de energia de longe."
      },
      {
        "id": "b",
        "text": "O Carvão, pois é sólido."
      },
      {
        "id": "c",
        "text": "O Hidrogênio. Apenas 1 grama dele produz incríveis 143 kJ de explosão, ganhando de todos os outros.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Eles empatam, pois no espaço não há gravidade para interferir na massa."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> Essa é a 'Densidade de Energia'.<br/>$H_2$: $286 \\text{ kJ} / 2\\text{g} = \\mark{143 \\text{ kJ por grama}}$. (CAMPEÃO DISPARADO!)<br/>$CH_4$: $800 \\text{ kJ} / 16\\text{g} = 50 \\text{ kJ por grama}$.<br/>$C$: $396 \\text{ kJ} / 12\\text{g} = 33 \\text{ kJ por grama}$.<br/>É por isso que os foguetes usam um tanque gigantesco de Gás Hidrogênio líquido. É o combustível mais limpo e mais brutal do universo em questão de peso!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você só olhou para o 'mol', esquecendo que mol não é uma unidade de massa igualitária. Carregar 1 mol de Metano deixa a nave 8 vezes mais pesada que carregar 1 mol de Hidrogênio.<br/>• <strong>Se marcou B:</strong> Sólido é o pior formato pra queimar num motor a jato.<br/>• <strong>Se marcou D:</strong> Foguetes sofrem com a gravidade PARA SAIR da Terra, o peso na decolagem define o sucesso da missão."
  },
  {
    "id": "q5-4-6",
    "text": "<strong>Gráfico Assustador: A Energia de Ativação da REAÇÃO INVERSA.</strong><br/><br/>O gráfico mostra: Reagentes ($100 \\text{ kJ}$) $\\rightarrow$ Pico da montanha ($150 \\text{ kJ}$) $\\rightarrow$ Produtos ($40 \\text{ kJ}$). O aluno sabe que o $\\Delta H$ da ida é $-60 \\text{ kJ}$ (Exotérmica). A Energia de Ativação ($E_a$) da ida é o salto do Reagente ($100$) pro Pico ($150$), que vale $+50 \\text{ kJ}$.<br/>Porém, o vestibular pergunta: Qual é a Energia de Ativação da **REAÇÃO INVERSA** (O caminho de volta dos Produtos virando Reagentes)?",
    "context": "💡 <strong>Contexto Prático:</strong> Imagine o gráfico como um parque de diversões. Na ida, você sobe do nível 100 até o 150 (Subiu 50). Na volta, você está caído lá no nível 40 (Produto), e quer subir de volta até o pico (150).",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Produto está lá no fundo valendo 40. O obstáculo que ele tem que pular (o pico) não mudou, continua valendo 150. Quanto ele tem que escalar para ir do 40 até o 150?",
    "options": [
      {
        "id": "a",
        "text": "50 kJ (A energia de ativação é sempre igual na ida e na volta)."
      },
      {
        "id": "b",
        "text": "110 kJ. Ele precisa sair do fundo (40) e escalar a montanha inteira até o pico (150).",
        "correct": true
      },
      {
        "id": "c",
        "text": "150 kJ (O topo do gráfico)."
      },
      {
        "id": "d",
        "text": "- 60 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Energia de ativação inversa é o maior pega-ratão da história!<br/>A reação de VOLTA começa no Produto ($40 \\text{ kJ}$).<br/>O Pico não sai do lugar ($150 \\text{ kJ}$).<br/>Energia para o Produto escalar a montanha de volta = $150 - 40 = \\mark{110 \\text{ kJ}}$. <br/>É por isso que reações muito exotérmicas na ida são quase IMPOSSÍVEIS de dar ré, pois a 'lombada' de volta fica gigantesca!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Elas só são iguais se a reação for 100% plana ($\\Delta H = 0$), o que é impossível em combustões.<br/>• <strong>Se marcou C:</strong> 150 é o valor ABOLUTO do complexo ativado, não é o quanto você GASTOU para chegar lá.<br/>• <strong>Se marcou D:</strong> -60 é o $\\Delta H$ (A diferença entre o começo e o fim). Energia de Ativação olha para o 'Teto' do gráfico, não para o chão."
  },
  {
    "id": "q5-4-7",
    "text": "<strong>Neutralização com Reagente em Excesso e Calor.</strong><br/><br/>O calor constante da neutralização Forte avisa: Formar $1 \\text{ mol de Água}$ libera $\\textbf{-58 kJ}$ de fogo. <br/>A equação é: $1 \\text{ HCl} + 1 \\text{ NaOH} \\rightarrow 1 \\text{ NaCl} + 1 \\text{ H}_2\\text{O}$.<br/>No tanque, você joga $\\textbf{2 mols de Ácido}$ e apenas $\\textbf{1 mol de Base}$. A reação acaba. Qual a quantidade exata de calor que vai aquecer a água desse tanque?",
    "context": "💡 <strong>Contexto Prático:</strong> A termoquímica abraça a estequiometria. O fogo gerado depende SÓ DA QUANTIDADE DE ÁGUA QUE NASCEU. Se tem alguém sobrando e não reagindo, ele não gera fogo, gera só peso inútil.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Você tem 2 Ácidos e 1 Base. A base é o limitante. Ela vai acabar! Logo, só $1 \\text{ mol}$ de Base reage com $1 \\text{ mol}$ de Ácido. Quantos mols de Água ($H_2O$) vão nascer dessa brincadeira?",
    "options": [
      {
        "id": "a",
        "text": "- 116 kJ, pois você somou os 2 ácidos."
      },
      {
        "id": "b",
        "text": "- 174 kJ, a soma de tudo."
      },
      {
        "id": "c",
        "text": "Zero, pois as quantidades não batiam e a reação travou."
      },
      {
        "id": "d",
        "text": "- 58 kJ. Como a Base (1 mol) era o limitante, formou-se apenas 1 mol de água. Logo, o calor liberado segue essa 1 molécula.",
        "correct": true
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra D):</strong> A Química pune o desperdício! <br/>Reagiram: $1 \\text{ mol}$ de Ácido + $1 \\text{ mol}$ de Base. Formaram SÓ $1 \\text{ mol}$ de $H_2O$. O outro 1 mol de Ácido ficou boiando de excesso sem explodir.<br/>Se formou só 1 mol de água, a energia gerada foi estritamente de $\\mark{- 58 \\text{ kJ}}$. O ácido extra não produziu 1 grau sequer a mais de calor!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você ignorou o Reagente Limitante e multiplicou a energia de 1 mol pelo número cego '2' do ácido em excesso.<br/>• <strong>Se marcou B:</strong> Você somou a base com o ácido ($1+2=3$) e multiplicou a energia pelo total de líquido jogado.<br/>• <strong>Se marcou C:</strong> A reação nunca trava totalmente, ela funciona até o reagente mais escasso acabar."
  },
  {
    "id": "q5-4-8",
    "text": "<strong>Calorimetria Dupla: Quanto eu queimo pra aquecer?</strong><br/><br/>Um aluno quer aquecer $2000 \\text{ gramas}$ ($2 \\text{ Litros}$) de água da torneira ($20 \\text{ ºC}$) para ferver o macarrão ($70 \\text{ ºC}$). Sabendo que o calor específico da água é $1 \\text{ cal/gºC}$, ele usa a fórmula $Q = m \\cdot c \\cdot \\Delta T$ e descobre que a água precisa de exatos $\\textbf{100.000 calorias}$ ($100 \\text{ kcal}$) para ferver. Se o Gás do fogão dele tem um Poder Calorífico de $\\textbf{10 kcal/grama}$ liberados, quantos GRAMAS DE GÁS ele vai gastar nessa boca de fogão?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é linda! Juntou Termofísica com Estequiometria. Você já sabe o alvo (precisa de 100 kcal). Você sabe o quanto a 'lenha' fornece (10 kcal pra cada grama). É só dividir o Alvo pela Força da lenha.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O seu gás rende $10 \\text{ kcal}$ pra cada 1 graminha queimada. Você tem que chegar em $100 \\text{ kcal}$ totais pra sua água. $10 \\times X = 100$. Qual é o peso do gás?",
    "options": [
      {
        "id": "a",
        "text": "1000 gramas (1 Quilo de gás)."
      },
      {
        "id": "b",
        "text": "10 gramas de gás.",
        "correct": true
      },
      {
        "id": "c",
        "text": "2000 gramas, igual a água."
      },
      {
        "id": "d",
        "text": "1 grama de gás."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Passo 1: O calor que a panela quer é $100.000 \\text{ cal}$ (ou $100 \\text{ kcal}$).<br/>Passo 2: O botijão diz: 'A cada 1 grama que eu queimo, te dou $10 \\text{ kcal}$'.<br/>Passo 3: Regra de três: <br/>$1\\text{g}$ ------ $10 \\text{ kcal}$<br/>$X$ ------ $100 \\text{ kcal}$<br/>$X = 100 / 10 = \\mark{10 \\text{ gramas de Gás}}$. A química do fogo é tão forte que você faz o jantar inteiro queimando apenas um soprinho do botijão de 13 quilos!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você misturou $100.000 \\text{ cal}$ do alvo com $10 \\text{ kcal}$ da queima de gás, esquecendo de cortar os três zeros do 'Kilo' da caloria.<br/>• <strong>Se marcou C:</strong> A massa de água não diz a massa de fogo necessária. Elas são variáveis independentes ligadas pelo calor.<br/>• <strong>Se marcou D:</strong> Você inverteu a divisão ($10 / 100$) em vez de dividir o maior pelo menor."
  },
  {
    "id": "q5-4-9",
    "text": "<strong>Lei de Hess nas Mudanças de Estado.</strong><br/><br/>A água evapora, o gelo derrete... tudo pode ser somado!<br/>Eq I: Água (Sólida) $\\rightarrow$ Água (Líquida) $\\quad \\Delta H = + 6 \\text{ kJ}$ (Derreter).<br/>Eq II: Água (Líquida) $\\rightarrow$ Água (Gás) $\\quad \\Delta H = + 44 \\text{ kJ}$ (Evaporar).<br/>Qual será a energia termoquímica consumida caso um cientista cause a SUBLIMAÇÃO brutal de exatos $\\textbf{2 mols}$ de gelo (passagem DIRETA de Sólido para Gás, $H_2O_{(s)} \\rightarrow H_2O_{(g)}$)?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é uma Hess rápida! Se o elevador sobe do térreo pro 1º andar (gasta 6), e do 1º pro 2º andar (gasta 44), a viagem direta do térreo pro 2º andar gasta a SOMA. Detalhe: Ele pediu pra DOIS mols (o dobro de tudo!).",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>Passo 1: Some as equações I e II pra achar o gasto direto. $6 + 44 = 50 \\text{ kJ}$. (Isso é para 1 mol).<br/>Passo 2: Ele pediu pra sublimar 2 mols. Multiplique por 2!",
    "options": [
      {
        "id": "a",
        "text": "+ 50 kJ."
      },
      {
        "id": "b",
        "text": "- 100 kJ."
      },
      {
        "id": "c",
        "text": "+ 100 kJ.",
        "correct": true
      },
      {
        "id": "d",
        "text": "+ 88 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Pela Lei de Hess, Somando Eq 1 e 2: <br/>Água sólida $\\rightarrow$ Água gás. $\\Delta H = 6 + 44 = + 50 \\text{ kJ/mol}$ (A sublimação gasta $50 \\text{ kJ}$).<br/>Como a pegadinha pediu o preço para $\\textbf{2 mols}$, dobramos o $\\Delta H$: $50 \\times 2 = \\mark{+ 100 \\text{ kJ}}$. (Fortemente Endotérmico!).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você achou a energia de sublimação correta para 1 mol e esqueceu de ler a pegadinha final que exigia 2 blocos de gelo.<br/>• <strong>Se marcou B:</strong> Erro no sinal. Sublimação quebra todas as correntes da molécula e a joga no ar (estado gasoso), isso é um gasto brutal de energia (Positivo / Endotérmico).<br/>• <strong>Se marcou D:</strong> Você multiplicou apenas o calor de evaporação e esqueceu de somar a força de quebrar o estado sólido."
  },
  {
    "id": "q5-4-10",
    "text": "<strong>Termodinâmica da Dieta (Engordando em kCals).</strong><br/><br/>O metabolismo humano obedece à Termoquímica: a energia não some. Uma pessoa come $\\textbf{500 kcal}$ numa torta e sai para correr. Ela soa e queima exatas $\\textbf{300 kcal}$ de energia em esforço exotérmico e calor pro ar. O saldo que 'sobrou' positivo vai ficar guardado como gordura no corpo dela. Sabendo que cada 1 Quilograma (1000g) de gordura estocada equivale a incríveis $\\textbf{8000 kcal}$ trancados, por quantos dias SEGUIDOS ela teria que repetir essa exata rotina para conseguir engordar 1 Quilo inteiro?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa conta humilha os projetos de dieta! Descubra o Saldo Positivo (Comeu - Gastou). Todo dia sobra isso na barriga da pessoa. Quantos dias essa merrequinha vai demorar para somar 8000 na conta bancária térmica do corpo?",
    "hint": "⚠️ <strong>Dica rápida:</strong> O saldo é: $500 \\text{ (entrou)} - 300 \\text{ (saiu)} = + 200 \\text{ kcal/dia}$.<br/>O corpo dela salva 200 na poupança por dia. O alvo é juntar 8000 na poupança de calorias. $8000 / 200 = ?$",
    "options": [
      {
        "id": "a",
        "text": "16 dias."
      },
      {
        "id": "b",
        "text": "26 dias."
      },
      {
        "id": "c",
        "text": "40 dias.",
        "correct": true
      },
      {
        "id": "d",
        "text": "8 dias."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Balanço Calórico (1ª Lei da Termodinâmica): Entraram $500$ (Endo) e saíram $300$ (Exo no movimento). Sobraram $+200 \\text{ kcal}$ de entalpia guardada na barriga todo dia.<br/>A matemática final: $8000 \\text{ kcal total} / 200 \\text{ kcal guardada por dia} = \\mark{40 \\text{ dias}}$. <br/>Demora mais de um mês comendo torta com pouca corrida pra subir 1 mero quilo na balança (a biologia é fantástica no uso de energia!).<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você dividiu 8000 pelos 500 que ela comeu (dando 16), ignorando totalmente que a pessoa correu na rua pra gastar energia.<br/>• <strong>Se marcou B:</strong> Você dividiu 8000 por 300 (a energia queimada no exercício).<br/>• <strong>Se marcou D:</strong> Você se embananou nas dezenas dividindo 8000 por 1000g achando que era conta de massa."
  },
  {
    "id": "q5-4-11",
    "text": "<strong>Estequiometria com Fogo Fracionado (Decimal).</strong><br/><br/>O Octano é a gasolina real: $1 \\text{ C}_8\\text{H}_{18} + 12,5 \\text{ O}_2 \\rightarrow 8 \\text{ CO}_2 + 9 \\text{ H}_2\\text{O} \\quad \\Delta H = -5000 \\text{ kJ/mol}$.<br/>O $\\Delta H$ te avisa que queimar $1 \\text{ mol}$ ($114\\text{g}$) joga $5000 \\text{ kJ}$ de fogo violento no pistão do carro. No momento da ignição, um bico injetor com defeito borrifou apenas $\\textbf{0,1 mol}$ de gasolina no cilindro do carro. Quanta energia será liberada nessa pequena faísca?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é de matar a prova rápido! Se $1 \\text{ mol} = 5000$, quanto vale $0,1 \\text{ mol}$? Cuidado com o posicionamento da vírgula!",
    "hint": "⚠️ <strong>Dica rápida:</strong> O número $0,1$ é a mesma coisa que dividir por 10. Se ele colocou $1/10$ da gasolina esperada, a energia também cai em $1/10$. Qual é a décima parte de 5000?",
    "options": [
      {
        "id": "a",
        "text": "- 5000 kJ."
      },
      {
        "id": "b",
        "text": "- 500 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "- 50 kJ."
      },
      {
        "id": "d",
        "text": "- 2500 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>$1,0 \\text{ mol}$ ----- $-5000 \\text{ kJ}$<br/>$0,1 \\text{ mol}$ ----- $X$<br/>$X = 0,1 \\times (-5000) = \\mark{-500 \\text{ kJ}}$. <br/>O fogo será 10 vezes menor que o normal, mas ainda é energia suficiente pra empurrar o bloco do motor numa pancada (Exotérmica)!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você desconsiderou o número decimal $0,1$ e aplicou a constante de 1 mol cravado.<br/>• <strong>Se marcou C:</strong> Você cortou DOIS zeros em vez de um ($0,01 \\text{ mol}$).<br/>• <strong>Se marcou D:</strong> Você cortou pela metade ($0,5 \\text{ mol}$). Fique ligado na conversão de frações pro seu cérebro não pular etapas!"
  },
  {
    "id": "q5-4-12",
    "text": "<strong>Alotropia e a Preguiça Termodinâmica (Oxigênio e Ozônio).</strong><br/><br/>A Química tem uma pegadinha com isômeros e alótropos! O Oxigênio que você respira ($O_2$) e o Ozônio que te protege do sol ($O_3$) são irmãos de tabela. O gráfico diz que para transformar o Oxigênio comum em Ozônio na alta atmosfera, os raios UV fazem isso: $3 \\text{ O}_2 \\rightarrow 2 \\text{ O}_3 \\quad \\Delta H = +284 \\text{ kJ}$.<br/>Com base nesse sinal positivo gigantesco (Reação Endotérmica brutal), o que a Termodinâmica afirma sobre a estabilidade desses dois gases no universo?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a regra final do módulo: Quanto mais dinheiro (energia) a molécula tiver, mais doida, explosiva e INSTÁVEL ela é. O Gás Oxigênio precisou GANHAR 284 kJ (ganhar uma bolada de energia) para conseguir virar Ozônio.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Se o Oxigênio teve que engolir um raio e ganhar $+284 \\text{ kJ}$ de energia interna pra se disfarçar de Ozônio, qual dos dois tem a Entalpia MAIS ALTA? Quem tem entalpia alta é mais rico e mais INSTÁVEL.",
    "options": [
      {
        "id": "a",
        "text": "O Ozônio tem menor energia interna e é mais estável."
      },
      {
        "id": "b",
        "text": "O Oxigênio tem menor energia interna e é muito mais estável, sendo o 'padrão zero' da natureza.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Eles são irmãos, logo possuem a mesma estabilidade termodinâmica de zero."
      },
      {
        "id": "d",
        "text": "O Ozônio é mais estável porque o calor (+) blindou o núcleo contra a radiação do Sol."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do seu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> É por isso que o $O_2$ é o cara que vale $\\Delta H_{f} = 0$!<br/>O $O_2$ é um cara paupérrimo e preguiçoso (Energia Baixa = Altíssima Estabilidade, é o que bomba no ar em 21%). Para virar Ozônio, ele absorve $+284 \\text{ kJ}$ de energia do sol, ficando 'rico, gordo e louco' de energia na forma de $O_3$. Como ele tá cheio de energia, o Ozônio é altamente $\\mark{\\text{INSTÁVEL}}$ e agressivo!<br/><br/><strong>🚨 Por que você pode ter errado:</strong><br/>• <strong>Se marcou A:</strong> Você inverteu a lógica. Quem é produto numa reação Endotérmica (+) terminou o processo com MAIS energia do que quando começou.<br/>• <strong>Se marcou C:</strong> Alótropos nunca empatam em estabilidade, a natureza sempre escolhe um como favorito (o que gasta menos esforço pra existir, o O2 ou o Grafite).<br/>• <strong>Se marcou D:</strong> Você tentou encaixar a aula de geografia do ensino fundamental (Ozônio bloqueia UV) com as contas de energia química de ligações! Uma coisa é física óptica, outra é a estabilidade molecular."
  }
] },
        { id: "p5-5", title: "Fase 5: Domínio Total", description: "Prova final do módulo.", locked: false, questions: [
  {
    "id": "q5-5-1",
    "text": "<strong>Calorimetria com Rendimento (A Chaleira Real).</strong><br/><br/>Um estudante usa um fogareiro a álcool para aquecer $10.000 \\text{ gramas}$ ($10 \\text{ L}$) de água de $20 \\text{ ºC}$ para $80 \\text{ ºC}$ ($c = 4 \\text{ J/gºC}$). Pela fórmula $Q = m \\cdot c \\cdot \\Delta T$, a água precisa receber exatos $2.400.000 \\text{ Joules}$ ($2400 \\text{ kJ}$) para esquentar. O Etanol ($46 \\text{ g/mol}$) libera $\\textbf{1200 kJ}$ por mol queimado. Se o fogareiro fosse perfeito, bastariam $2 \\text{ mols}$ ($92\\text{g}$) de álcool para gerar os $2400 \\text{ kJ}$. Mas o fogareiro tem $\\textbf{rendimento de apenas 50\\%}$! Quantos GRAMAS de Etanol ele vai ter que queimar na realidade?",
    "context": "💡 <strong>Contexto Prático (ENEM):</strong> Na vida real, metade do fogo vai para o ar e não para a panela. Se o fogão perde metade da força ($50\\%$), tu tens que gastar o DOBRO de combustível para a água conseguir receber o que precisa.",
    "hint": "⚠️ <strong>Dica rápida:</strong> A água precisa de $2400 \\text{ kJ}$ efetivos. Como o fogão joga metade fora, tu tens que gerar $4800 \\text{ kJ}$ de fogo total. Se 1 mol ($46\\text{g}$) gera $1200 \\text{ kJ}$, quantos mols tu precisas para gerar $4800 \\text{ kJ}$? Multiplica esse número de mols por 46!",
    "options": [
      {
        "id": "a",
        "text": "92 gramas."
      },
      {
        "id": "b",
        "text": "184 gramas.",
        "correct": true
      },
      {
        "id": "c",
        "text": "46 gramas."
      },
      {
        "id": "d",
        "text": "240 gramas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1. Calor necessário: A água quer $2400 \\text{ kJ}$.<br/>2. Rendimento do Fogão: Como ele só aproveita $50\\%$, o fogo total gerado tem que ser de $4800 \\text{ kJ}$ ($2400 \\times 2$).<br/>3. Estequiometria: $1 \\text{ mol}$ ($46\\text{g}$) gera $1200 \\text{ kJ}$. Para chegar a $4800 \\text{ kJ}$, precisamos de $4 \\text{ mols}$ ($4800 / 1200 = 4$).<br/>4. Massa: $4 \\text{ mols} \\times 46 \\text{ g/mol} = \\mark{184 \\text{ gramas de Etanol}}$.<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> $92\\text{g}$ (2 mols) seria a resposta para um fogão mágico de $100\\%$ de eficiência!<br/>• <strong>Se marcaste C:</strong> Calculaste para apenas 1 mol, esquecendo a demanda gigante de energia da chaleira de 10 Litros.<br/>• <strong>Se marcaste D:</strong> Tu tentaste usar o valor da energia ($2400$) e cortaste os zeros, sem aplicar a massa molar."
  },
  {
    "id": "q5-5-2",
    "text": "<strong>Lei de Hess Tripla (O Combustível do Futuro).</strong><br/><br/>Calcula o $\\Delta H$ de síntese do Etano: $2 \\text{ C} + 3 \\text{ H}_2 \\rightarrow \\text{C}_2\\text{H}_6$.<br/>Dados os calores de combustão:<br/>I) $\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2 \\quad \\Delta H = -394 \\text{ kJ}$<br/>II) $\\text{H}_2 + \\frac{1}{2} \\text{O}_2 \\rightarrow \\text{H}_2\\text{O} \\quad \\Delta H = -286 \\text{ kJ}$<br/>III) $\\text{C}_2\\text{H}_6 + \\frac{7}{2} \\text{O}_2 \\rightarrow 2 \\text{ CO}_2 + 3 \\text{ H}_2\\text{O} \\quad \\Delta H = -1560 \\text{ kJ}$<br/>Aplica a Lei de Hess. Tens de dobrar a (I), triplicar a (II) e inverter a (III). Qual o $\\Delta H$ final?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é a matriz completa do ENEM. O truque é focar apenas nos ingredientes da equação alvo. Ignora os Oxigénios ($O_2$) e as Águas ($H_2O$), eles vão anular-se sozinhos no final se fizeres o resto certo!",
    "hint": "⚠️ <strong>Dica rápida:</strong><br/>(I) Vezes 2: $2 \\times (-394) = -788$<br/>(II) Vezes 3: $3 \\times (-286) = -858$<br/>(III) Invertida: O $-1560$ vira $+1560$<br/>Soma de tudo: $-788 - 858 + 1560 = ?$",
    "options": [
      {
        "id": "a",
        "text": "- 86 kJ.",
        "correct": true
      },
      {
        "id": "b",
        "text": "+ 86 kJ."
      },
      {
        "id": "c",
        "text": "- 3206 kJ."
      },
      {
        "id": "d",
        "text": "- 1560 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> O jogo de xadrez da Química!<br/>Dívidas (Reagentes que mantivemos e multiplicámos): $-788$ do Carbono e $-858$ do Hidrogénio. Dívida total = $-1646 \\text{ kJ}$.<br/>Lucro (Produto que invertemos o sinal): $+1560 \\text{ kJ}$.<br/>Balanço final: $-1646 + 1560 = \\mark{- 86 \\text{ kJ}}$. A reação é levemente exotérmica!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste B:</strong> Erraste na aritmética básica. O número negativo ($-1646$) era maior que o positivo ($+1560$), logo o sinal final tinha que ser negativo.<br/>• <strong>Se marcaste C:</strong> Tu somaste todas as equações a frio, esquecendo de inverter o sinal da Equação III quando a passaste para o lado dos produtos.<br/>• <strong>Se marcaste D:</strong> Tu apenas copiaste o valor da equação III ignorando o resto do processo."
  },
  {
    "id": "q5-5-3",
    "text": "<strong>Energia de Ligação: Combustão do Metano.</strong><br/><br/>O fogo no fogão ($CH_4 + 2 \\text{ O}_2 \\rightarrow \\text{CO}_2 + 2 \\text{ H}_2\\text{O}$) envolve quebrar e formar ligações. <br/>Tabela (kJ/mol): $C-H = 410$ | $O=O = 500$ | $C=O = 800$ | $H-O = 460$.<br/><strong>Atenção à geometria:</strong><br/>- Quebras (+): $4$ ligações $C-H$ no Metano e $2$ ligações $O=O$ nos Oxigénios.<br/>- Formações (-): $2$ ligações $C=O$ no $CO_2$ e $4$ ligações $H-O$ (são 2 por água, e tens 2 águas).<br/>Qual o balanço final ($\\Delta H$) desta combustão?",
    "context": "💡 <strong>Contexto Prático:</strong> Tens de imaginar os braços das moléculas! A Água ($H_2O$) é um 'V' com dois braços H-O. Se a receita forma 2 Águas, formaste 4 braços H-O no total. Cuidado com o cálculo!",
    "hint": "⚠️ <strong>Dica rápida:</strong><br/>Gasto (+): $(4 \\times 410) + (2 \\times 500) = 1640 + 1000 = +2640$<br/>Lucro (-): $(2 \\times 800) + (4 \\times 460) = 1600 + 1840 = -3440$<br/>Saldo = $+2640 - 3440 = ?$",
    "options": [
      {
        "id": "a",
        "text": "+ 800 kJ."
      },
      {
        "id": "b",
        "text": "- 800 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "- 460 kJ."
      },
      {
        "id": "d",
        "text": "+ 6080 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Energia Gasta (Endo +): $4 \\times 410 \\text{ (CH4)} + 2 \\times 500 \\text{ (O2)} = +2640 \\text{ kJ}$.<br/>Energia Libertada (Exo -): $2 \\times 800 \\text{ (CO2)} + 4 \\times 460 \\text{ (H2O)} = -3440 \\text{ kJ}$.<br/>$\\Delta H = 2640 - 3440 = \\mark{- 800 \\text{ kJ}}$. Toda a combustão tem que dar um sinal negativo!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> Trocaste a regra! Formar ligações (lado direito) é sempre Negativo, e Quebrar (lado esquerdo) é sempre Positivo.<br/>• <strong>Se marcaste C:</strong> Calculaste a formação da água como se fosse apenas 1 molécula de água (2 braços) em vez das 2 estipuladas pela equação (4 braços).<br/>• <strong>Se marcaste D:</strong> Tu somaste tudo como se fosse positivo, o que significaria que formar moléculas novas custa energia em vez de a libertar."
  },
  {
    "id": "q5-5-4",
    "text": "<strong>Entalpia de Formação com Limitante (Explosão H2 e O2).</strong><br/><br/>Reação: $2 \\text{ H}_2 + 1 \\text{ O}_2 \\rightarrow 2 \\text{ H}_2\\text{O} \\quad \\Delta H = -572 \\text{ kJ}$.<br/>O $\\Delta H$ avisa que libertas $-572 \\text{ kJ}$ sempre que consomes $\\textbf{2 mols de } H_2$ exatos. No reator, o engenheiro injetou $\\textbf{2 mols de } H_2$ e $\\textbf{5 mols de } O_2$. A reação de explosão ocorreu. Qual a energia total que o reator libertou?",
    "context": "💡 <strong>Contexto Prático:</strong> A pegadinha é o Excesso! O calor depende apenas da parte que EXPLODIU de facto. O que sobrou de excesso fica a olhar sem produzir $1 \\text{ Joule}$ de calor.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O $H_2$ exige a sua metade de $O_2$. Então 2 mols de $H_2$ exigem apenas 1 mol de $O_2$. O $H_2$ acabou, ele é o LIMITANTE. O excesso de $O_2$ (4 mols) fica inútil. Faz o cálculo térmico baseado apenas no que reagiu perfeitamente!",
    "options": [
      {
        "id": "a",
        "text": "- 2860 kJ (Multiplicando pelos 5 mols de Oxigénio)."
      },
      {
        "id": "b",
        "text": "- 1144 kJ."
      },
      {
        "id": "c",
        "text": "- 572 kJ.",
        "correct": true
      },
      {
        "id": "d",
        "text": "Zero, pois as quantidades não são estequiométricas."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>Limitante = $H_2$ ($2 \\text{ mols}$ injectados vs $2 \\text{ mols}$ da receita). Ele está na quantidade exata da receita original!<br/>A reação consome os $2 \\text{ mols}$ de $H_2$, consome $1 \\text{ mol}$ de $O_2$ e liberta exatamente o calor da receita padrão: $\\mark{- 572 \\text{ kJ}}$.<br/>Os outros $4 \\text{ mols}$ de $O_2$ ficam a sobrar no ar, mas não apagam nem aumentam o fogo!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> Caíste na rasteira do Reagente em Excesso. Multiplicaste a energia pela quantidade do gás que estava a sobrar ($O_2$).<br/>• <strong>Se marcaste B:</strong> Viste que tinhas $2 \\text{ mols}$ de $H_2$ e multiplicaste o $\\Delta H$ por 2. Mas o $\\Delta H$ original de $-572$ JÁ ERA o valor para $2 \\text{ mols}$ (lê a equação!).<br/>• <strong>Se marcaste D:</strong> Reações químicas ocorrem até o reagente escasso acabar, não precisam de proporções perfeitas desde o início."
  },
  {
    "id": "q5-5-5",
    "text": "<strong>Química Ambiental: Gasolina vs Álcool (A Pegada de Carbono).</strong><br/><br/>Um bom combustível liberta MUITO CALOR por CADA MOL DE $CO_2$ emitido (Gera energia mas polui pouco).<br/>O Etanol ($C_2H_6O$) liberta $\\textbf{1300 kJ}$ de calor, mas emite $\\textbf{2 mols de } CO_2$ na atmosfera por queima.<br/>A Gasolina/Octano ($C_8H_{18}$) liberta $\\textbf{5000 kJ}$ de calor, mas emite $\\textbf{8 mols de } CO_2$ na atmosfera.<br/>Dividindo o Calor gerado pelos Mols de $CO_2$ poluentes libertados de cada um, qual é o combustível 'mais limpo' em termos de eficiência ambiental (Mais $kJ / mol_{CO_2}$)?",
    "context": "💡 <strong>Contexto Prático:</strong> O ENEM adora esta relação! A Gasolina liberta muita energia, mas será que vale a pena o tanto de fumo negro que ela deita pelo tubo de escape comparado com o Etanol?",
    "hint": "⚠️ <strong>Dica rápida:</strong><br/>Etanol: $1300 \\text{ kJ} / 2 \\text{ mols de } CO_2 = 650 \\text{ kJ}$ gerados por cada $CO_2$ libertado.<br/>Gasolina: $5000 \\text{ kJ} / 8 \\text{ mols de } CO_2 = ?$ (Faz $5000 / 8$). Qual dos dois te dá mais energia por cada fumo que emite?",
    "options": [
      {
        "id": "a",
        "text": "A Gasolina é mais limpa e eficiente (1000 kJ/CO2)."
      },
      {
        "id": "b",
        "text": "O Etanol é mais limpo. Ele gera 650 kJ por cada mol de CO2, enquanto a Gasolina gera apenas 625 kJ por mol de CO2.",
        "correct": true
      },
      {
        "id": "c",
        "text": "Empatam, ambos são hidrocarbonetos."
      },
      {
        "id": "d",
        "text": "A Gasolina, pois ela tem Octanagem."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Etanol: $1300 / 2 = \\mark{650 \\text{ kJ por cada } CO_2}$.<br/>Gasolina: $5000 / 8 = \\mark{625 \\text{ kJ por cada } CO_2}$.<br/>O Etanol vence a guerra ambiental! Ele rende mais energia pela mesma quantidade de poluição gerada. Além de que o $CO_2$ dele foi sequestrado da atmosfera recentemente pela cana-de-açúcar, fechando o ciclo!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> Erraste na divisão de $5000$ por $8$. A matemática não engana.<br/>• <strong>Se marcaste C:</strong> Etanol nem sequer é um hidrocarboneto (ele tem Oxigénio na fórmula = função Álcool), e as eficiências são diferentes.<br/>• <strong>Se marcaste D:</strong> Octanagem é a resistência à compressão no motor, não tem a ver diretamente com o cálculo estequiométrico de pegada de carbono."
  },
  {
    "id": "q5-5-6",
    "text": "<strong>Calor de Neutralização Misto ($C \\times V$ e Termoquímica).</strong><br/><br/>O calor de neutralização é constante: $\\text{H}^+ + \\text{OH}^- \\rightarrow \\text{H}_2\\text{O} \\quad \\Delta H = -58 \\text{ kJ/mol}$.<br/>No laboratório, tu misturas $\\textbf{100 mL}$ de $HCl$ a $\\textbf{1 mol/L}$ com $\\textbf{100 mL}$ de $NaOH$ a $\\textbf{1 mol/L}$. Não há excessos! Sabendo que o número de mols é a Molaridade vezes o Volume em Litros ($n = M \\times V$), qual a energia térmica EXATA libertada neste frasco?",
    "context": "💡 <strong>Contexto Prático:</strong> Descobre primeiro quantos MOLS de ácido tens na mão. Tens apenas 100 mL (que é 0,1 Litros). O calor liberado depende da quantidade de água formada.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O volume é $0,1 \\text{ L}$. A concentração é $1 \\text{ mol/L}$.<br/>Mols de Ácido = $1 \\times 0,1 = 0,1 \\text{ mol}$. Como tudo é de $1$ para $1$, vai formar exatos $0,1 \\text{ mol de Água}$.<br/>Multiplica esse $0,1$ pelo calor total ($-58$).",
    "options": [
      {
        "id": "a",
        "text": "- 58 kJ."
      },
      {
        "id": "b",
        "text": "- 5800 kJ."
      },
      {
        "id": "c",
        "text": "- 5,8 kJ.",
        "correct": true
      },
      {
        "id": "d",
        "text": "+ 58 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra C):</strong> <br/>1. Achar os mols (fórmula $n = M \\cdot V$): $n = 1 \\text{ mol/L} \\times 0,1 \\text{ Litros} = 0,1 \\text{ mol de reagente}$.<br/>2. Água formada: Como é $1$ para $1$, formou-se $0,1 \\text{ mol de } H_2O$.<br/>3. Termoquímica: $1 \\text{ mol}$ dá $-58 \\text{ kJ}$. Então $0,1 \\text{ mol}$ vai dar $\\mark{- 5,8 \\text{ kJ}}$.<br/>O frasco ficou levemente quente na tua mão!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> $-58$ é o calor libertado se tu usasses a garrafa inteira de $1 \\text{ Litro}$. Mas tu só usaste um copinho de $100 \\text{ mL}$.<br/>• <strong>Se marcaste B:</strong> Esqueceste de passar $100 \\text{ mL}$ para Litros e multiplicaste $100 \\times 58$.<br/>• <strong>Se marcaste D:</strong> Neutralização ácido-base forte liberta calor (Esquenta), logo o sinal deve ser sempre negativo (Exotérmico)."
  },
  {
    "id": "q5-5-7",
    "text": "<strong>Lei de Hess com Estados Físicos (Calor de Vaporização).</strong><br/><br/>No Enem, pedem o $\\Delta H$ de Vaporização da Água: $\\text{H}_2\\text{O (líquida)} \\rightarrow \\text{H}_2\\text{O (vapor)}$.<br/>O exercício dá as duas formações:<br/>I) $\\text{H}_2 + \\frac{1}{2} \\text{O}_2 \\rightarrow \\text{H}_2\\text{O (líquida)} \\quad \\Delta H = -286 \\text{ kJ}$<br/>II) $\\text{H}_2 + \\frac{1}{2} \\text{O}_2 \\rightarrow \\text{H}_2\\text{O (vapor)} \\quad \\Delta H = -242 \\text{ kJ}$<br/>Aplica a Lei de Hess! Tu queres a Água Líquida na ESQUERDA (reagentes) e a Água Vapor na DIREITA (produtos). O que fazes e qual o $\\Delta H$ final?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é belíssima. A Eq II já tem a água VAPOR na direita (produtos). Perfeito. Mas a Eq I tem a água LÍQUIDA também na direita, e tu precisas dela na esquerda! O que deves fazer com a Eq I?",
    "hint": "⚠️ <strong>Dica rápida:</strong> Inverte a Equação I. A água líquida vai para a esquerda, e o $\\Delta H$ passa de $-286$ para $+286$. Mantém a Equação II igual ($-242$).<br/>Faz o saldo: $+286 - 242 = ?$",
    "options": [
      {
        "id": "a",
        "text": "- 528 kJ."
      },
      {
        "id": "b",
        "text": "+ 44 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "- 44 kJ."
      },
      {
        "id": "d",
        "text": "+ 528 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Invertendo a Eq I: $\\text{H}_2\\text{O (liq)} \\rightarrow \\text{H}_2 + \\frac{1}{2} \\text{O}_2 \\quad \\Delta H = \\mark{+286}$.<br/>Mantendo a Eq II: $\\text{H}_2 + \\frac{1}{2} \\text{O}_2 \\rightarrow \\text{H}_2\\text{O (vap)} \\quad \\Delta H = \\mark{-242}$.<br/>Os gases base anulam-se. Sobra: $\\text{H}_2\\text{O (liq)} \\rightarrow \\text{H}_2\\text{O (vap)}$.<br/>Soma de energias: $+286 - 242 = \\mark{+ 44 \\text{ kJ/mol}}$. <br/>O sinal positivo prova a Física: Para a água líquida evaporar, ela precisa $\\mark{\\text{ABSORVER}}$ calor!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> Somaste as duas diretas, sem inverter, criando uma equação onde se formam as duas águas juntas com uma explosão térmica gigante.<br/>• <strong>Se marcaste C:</strong> Erraste na matemática ou invertes-te a equação errada (Vapor condensando em líquido daria $-44$)."
  },
  {
    "id": "q5-5-8",
    "text": "<strong>Energia de Ativação Inversa com Catalisador (O Triplo Combo).</strong><br/><br/>Uma reação lenta tem: Energia dos Reagentes = $20 \\text{ kJ}$, Pico do Complexo Ativado = $100 \\text{ kJ}$, e Energia dos Produtos = $50 \\text{ kJ}$.<br/>Um Catalisador é adicionado e $\\textbf{reduz o Pico para 80 kJ}$.<br/>A pergunta macabra: Qual é o valor da Energia de Ativação da REAÇÃO INVERSA no sistema CATALISADO?",
    "context": "💡 <strong>Contexto Prático:</strong> Tu precisas de olhar para as novas peças do puzzle. O Produto não mudou de lugar ($50 \\text{ kJ}$). O Pico NOVO é $80 \\text{ kJ}$. A Reação Inversa faz-te escalar do Produto até ao Pico. Qual a altura desta nova rampa?",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>A reação Inversa parte do fundo dos Produtos ($50 \\text{ kJ}$) e sobe até ao novo topo do gráfico, que agora está nos $80 \\text{ kJ}$ graças ao catalisador. Subir do 50 até ao 80 dá quanto de esforço?",
    "options": [
      {
        "id": "a",
        "text": "30 kJ.",
        "correct": true
      },
      {
        "id": "b",
        "text": "50 kJ."
      },
      {
        "id": "c",
        "text": "80 kJ."
      },
      {
        "id": "d",
        "text": "60 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> O nível Ninja de gráficos termoquímicos!<br/>- Ponto de Partida (Inversa) = Produtos ($50 \\text{ kJ}$).<br/>- Ponto de Chegada (Catálisado) = Novo Pico ($80 \\text{ kJ}$).<br/>- Esforço de Subida ($E_a$ inversa) = $80 - 50 = \\mark{30 \\text{ kJ}}$.<br/>O Catalisador ajudou tanto a ida como a volta da reação!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste B:</strong> Esse era o esforço inverso ANTES do catalisador atuar ($100 - 50$).<br/>• <strong>Se marcaste C:</strong> Esse é o novo valor máximo da montanha ($80$), não o esforço de subida.<br/>• <strong>Se marcaste D:</strong> Este é o Esforço da IDA no sistema catalisado (Subir do Reagente 20 até ao Pico 80)."
  },
  {
    "id": "q5-5-9",
    "text": "<strong>Termodinâmica da Dieta: Os Mols de Carboidrato.</strong><br/><br/>Tu comeste $\\textbf{180 gramas}$ de Glicose ($C_6H_{12}O_6$, $MM = 180 \\text{ g/mol}$). Ao digerir essa molécula gigante, a respiração celular ($\\text{Glicose} + 6 \\text{ O}_2 \\rightarrow 6 \\text{ CO}_2 + 6 \\text{ H}_2\\text{O}$) gera energia. Sabendo que o calor de combustão de 1 mol de Glicose é $\\textbf{- 2800 kJ}$, e tu decides 'gastar' essa energia toda andando. Se caminhar gasta $\\textbf{200 kJ por quilómetro}$, quantos Quilómetros exatos terás de andar para queimar a glicose daquele prato?",
    "context": "💡 <strong>Contexto Prático:</strong> Essa é direta: Vê quantos Mols tu comeste. Descobre a Energia total adquirida. Divide a Energia pelo que o teu corpo gasta por km para ver a distância da maratona.",
    "hint": "⚠️ <strong>Dica rápida:</strong> Tens $180\\text{g}$ de Glicose, e ela pesa $180 \\text{ g/mol}$. Portanto, comeste exatamente 1 MOL. Se 1 mol dá $2800 \\text{ kJ}$... tu tens $2800 \\text{ kJ}$ no bucho. $2800 \\text{ kJ} / 200 \\text{ kJ por km} = ?$",
    "options": [
      {
        "id": "a",
        "text": "1,4 km."
      },
      {
        "id": "b",
        "text": "14 km.",
        "correct": true
      },
      {
        "id": "c",
        "text": "28 km."
      },
      {
        "id": "d",
        "text": "280 km."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>1. Estequiometria: $180\\text{g} = 1 \\text{ mol}$.<br/>2. Termoquímica: $1 \\text{ mol}$ fornece $\\mark{2800 \\text{ kJ}}$ de energia corporal (Endotérmico pra dentro de ti).<br/>3. Física do exercício: $2800 \\text{ kJ totais} / 200 \\text{ kJ por km} = \\mark{14 \\text{ km de caminhada}}$.<br/>É por isso que 1 simples prato de massa de 180g te obriga a atravessar a cidade a pé para não engordar!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A ou D:</strong> Erraste na divisão da escola primária por causa dos zeros! Corta os dois zeros do $2800$ com os dois zeros do $200$, sobram $28/2$.<br/>• <strong>Se marcaste C:</strong> Calculaste como se tivesses comido 2 mols ($360\\text{g}$) de açúcar."
  },
  {
    "id": "q5-5-10",
    "text": "<strong>Estequiometria + Termoquímica + Gases do PV=nRT.</strong><br/><br/>A queima do Monóxido de Carbono ($1 \\text{ CO} + \\frac{1}{2} \\text{ O}_2 \\rightarrow 1 \\text{ CO}_2$) liberta $\\Delta H = \\textbf{- 280 kJ/mol}$.<br/>Num experimento fechado e mortal, a queima do $CO$ do motor libertou um total de $\\textbf{1400 kJ}$ de calor para a oficina. A temperatura estava a $\\textbf{300 K}$ e a pressão de $\\textbf{1 atm}$. Usando $R = 0,082$, qual foi o VOLUME em Litros de Gás $CO$ altamente venenoso que reagiu no ambiente?",
    "context": "💡 <strong>Contexto Prático:</strong> A questão não te dá a massa, dá-te a energia final! Usa a energia para descobrir quantos MOLS reagiram. ($1 \\text{ mol}$ dá $280$. Quantos mols deram $1400$?). Depois atira esses mols para o PV=nRT.",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>1) $1400 / 280 = 5 \\text{ mols}$ de $CO$ queimados.<br/>2) Aplica Clapeyron: $1 \\times V = 5 \\times 0,082 \\times 300$. <br/>(Dica: $5 \\times 300 = 1500$. E $1500 \\times 0,082 = ?$)",
    "options": [
      {
        "id": "a",
        "text": "112 Litros (CNTP decoreba)."
      },
      {
        "id": "b",
        "text": "123 Litros.",
        "correct": true
      },
      {
        "id": "c",
        "text": "24,6 Litros."
      },
      {
        "id": "d",
        "text": "140 Litros."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> <br/>Passo 1 (Termoquímica): Se $1 \\text{ mol}$ queima $280\\text{kJ}$, e o fogo foi de $1400\\text{kJ}$, a regra de três acusa que tu queimaste $5 \\text{ mols}$ de $CO$.<br/>Passo 2 (Física dos Gases): $P \\cdot V = n \\cdot R \\cdot T$<br/>$1 \\cdot V = 5 \\cdot 0,082 \\cdot 300$<br/>$V = \\mark{123 \\text{ Litros}}$. A oficina inteira estava lotada de gás tóxico!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> Achaste os 5 mols mas multiplicaste pelos $22,4\\text{L}$ das CNTP, esquecendo que o motor estava quente a 300K!<br/>• <strong>Se marcaste C:</strong> Calculaste o volume para apenas 1 mol do gás, mas tu tinhas 5 mols gerando calor.<br/>• <strong>Se marcaste D:</strong> Tu dividiste errado a energia inicial e geraste os mols incorretos."
  },
  {
    "id": "q5-5-11",
    "text": "<strong>A Entalpia de Ligação dos Anéis de Carbono.</strong><br/><br/>A molécula de Benzeno ($C_6H_6$) tem um anel hexagonal mágico. As suas ligações Carbono-Carbono não são simples nem duplas, são 'ressonantes' (um híbrido) e possuem energia de ligação de $\\textbf{500 kJ/mol}$ cada (e são 6 destas ligações C-C no anel). Também tem 6 ligações C-H de $\\textbf{410 kJ/mol}$ cada. Se um cientista quiser desintegrar o anel do benzeno ATOMIZANDO a molécula (separar TODOS os carbonos e hidrogénios em átomos isolados no ar), qual o $\\Delta H$ brutal de quebra desse sistema?",
    "context": "💡 <strong>Contexto Prático:</strong> Atomizar significa QUEBRAR TUDO. Não há formação de produtos. É só gasto, gasto e gasto. Soma todas as forças de quebra da molécula.",
    "hint": "⚠️ <strong>Dica rápida:</strong> O Benzeno tem $6$ cordas entre Carbonos ($6 \\times 500$) e $6$ cordas entre C-H ($6 \\times 410$). Qual a soma de todos esses valores para estilhaçar a molécula inteira?",
    "options": [
      {
        "id": "a",
        "text": "+ 5460 kJ.",
        "correct": true
      },
      {
        "id": "b",
        "text": "- 5460 kJ."
      },
      {
        "id": "c",
        "text": "+ 910 kJ."
      },
      {
        "id": "d",
        "text": "+ 3000 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra A):</strong> Atomização é um processo estritamente de $\\mark{\\text{RUPTURA (Endotérmico, Sinal Positivo)}}$.<br/>Quebrar os 6 laços C-C do anel: $6 \\times 500 = 3000 \\text{ kJ}$.<br/>Quebrar os 6 braços C-H: $6 \\times 410 = 2460 \\text{ kJ}$.<br/>Gasto Total da demolição = $3000 + 2460 = \\mark{+ 5460 \\text{ kJ}}$. Uma molécula incrivelmente robusta e difícil de destruir!<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste B:</strong> O sinal Negativo é para quando FORMAS novas ligações. Destruir e separar átomos exige um choque térmico monstruoso (Endotérmico).<br/>• <strong>Se marcaste C:</strong> Apenas somaste o valor unitário das duas pontes (500+410), ignorando que a molécula possui a forma de um hexágono com 6 lados e 6 hastes de H."
  },
  {
    "id": "q5-5-12",
    "text": "<strong>A Equação Suprema (Termoquímica com Densidade e Rendimento).</strong><br/><br/>Para fechar a prova do ENEM: Tu tens $\\textbf{1 Litro (1000 mL)}$ de Etanol combustível líquido puro ($C_2H_6O$, $MM = 46 \\text{ g/mol}$). A densidade do líquido é $\\textbf{0,8 g/mL}$.<br/>A queima teórica de 1 mol de Etanol liberta $\\textbf{-1300 kJ}$. <br/>Mas, o motor do teu carro tem um rendimento de queima de apenas $\\textbf{50\\%}$.<br/>Qual será a energia TOTAL EXATA que chegará às engrenagens do teu carro ao queimares esta garrafa de 1 Litro?",
    "context": "💡 <strong>Contexto Prático:</strong> Este é o teu TCC escolar! <br/>1) Transforma Volume em Massa ($m = d \\times V$).<br/>2) Transforma Massa em Mols ($n = m / MM$).<br/>3) Transforma Mols em Energia teórica ($n \\times 1300$).<br/>4) Abate os 50% de ineficiência do motor.",
    "hint": "⚠️ <strong>Dica rápida:</strong> <br/>1. $1000 \\text{ mL} \\times 0,8 = 800\\text{g}$ de álcool na garrafa.<br/>2. $800\\text{g} / 46 = 17,39 \\text{ mols}$. (Usa aprox 17,4).<br/>3. $17,4 \\text{ mols} \\times 1300 \\text{ kJ} = 22.620 \\text{ kJ}$ de fogo teórico.<br/>4. O motor só aproveita metade. Quanto dá a divisão?",
    "options": [
      {
        "id": "a",
        "text": "13.000 kJ."
      },
      {
        "id": "b",
        "text": "11.310 kJ.",
        "correct": true
      },
      {
        "id": "c",
        "text": "22.620 kJ."
      },
      {
        "id": "d",
        "text": "28.260 kJ."
      }
    ],
    "explanation": "<strong>🎯 Feedback do Melo (Análise do teu Erro):</strong><br/><br/><strong>A Resposta Certa (Letra B):</strong> Parabéns se acertaste esta, és mestre em Química!<br/>Passo 1 (Densidade): $1000 \\text{ mL} \\times 0,8 = 800\\text{g}$. A garrafa pesa 800g!<br/>Passo 2 (Mols): $800 / 46 \\approx 17,4 \\text{ mols}$.<br/>Passo 3 (Termoquímica bruta): $17,4 \\times 1300 = 22.620 \\text{ kJ}$.<br/>Passo 4 (O carro real): Ele só traciona 50% disso. $0,50 \\times 22.620 = \\mark{11.310 \\text{ kJ}}$ convertidos em rotação para o pneu! (O resto perdeu-se aquecendo o capô do carro e o radiador).<br/><br/><strong>🚨 Por que podes ter errado:</strong><br/>• <strong>Se marcaste A:</strong> Assumiste na pressa que 1000 mL = 1000g. E depois ignoraste os cálculos finos de mol e a densidade específica (álcool é mais leve que água).<br/>• <strong>Se marcaste C:</strong> Esqueceste da rasteira final do engenheiro: O motor perde metade da força (Rendimento $50\\%$), tu marcaste o $100\\%$ bruto!"
  }
] }
      ]
    }
  ]
};
