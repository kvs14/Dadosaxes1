// DADOS DO TESTE. Edite pelo Editor do site (index.html#editor) e baixe um novo data.js,
// ou altere este arquivo à mão. Eixos em v: [eco, soc, aut, nac, reg, rad], de -100 a 100.
// Perguntas: a = eixo, s = +1/-1 (para onde concordar empurra), tipo = "c" (cenário) ou "a" (afirmação).
window.DATA = {
  questions: [
    { t: "O governo tem estatais deficitárias que drenam o orçamento. A melhor saída é privatizá-las.", a: "eco", s: 1, tipo: "c" },
    { t: "O salário mínimo e os direitos trabalhistas devem ser protegidos pelo Estado, mesmo que o crescimento seja menor.", a: "eco", s: -1, tipo: "a" },
    { t: "O PIB cai e o governo precisa escolher entre cortar impostos das empresas ou ampliar programas sociais. O corte de impostos é o caminho certo.", a: "eco", s: 1, tipo: "c" },
    { t: "Setores estratégicos, como energia e transporte, devem ficar nas mãos do Estado.", a: "eco", s: -1, tipo: "a" },
    { t: "Um projeto no Congresso quer garantir plena igualdade de direitos a casais homoafetivos. Você apoia.", a: "soc", s: -1, tipo: "c" },
    { t: "A religião deve ter papel central nas leis e na educação do país.", a: "soc", s: 1, tipo: "a" },
    { t: "Uma lei cria cotas e proteções específicas para minorias. Ela é necessária.", a: "soc", s: -1, tipo: "c" },
    { t: "A família tradicional e os costumes do passado precisam ser defendidos pelo governo.", a: "soc", s: 1, tipo: "a" },
    { t: "O Congresso trava as reformas do governo. O presidente deve poder governar por decreto.", a: "aut", s: 1, tipo: "c" },
    { t: "A imprensa publica denúncias pesadas contra o governo. Ela deve ser protegida, mesmo que haja exageros.", a: "aut", s: -1, tipo: "c" },
    { t: "Em tempos de crise, é aceitável suspender direitos e partidos para manter a ordem.", a: "aut", s: 1, tipo: "a" },
    { t: "Ninguém deve ser preso ou perder direitos políticos sem processo justo, nem em estado de exceção.", a: "aut", s: -1, tipo: "a" },
    { t: "Um acordo internacional traria ganhos econômicos, mas limitaria a soberania do país. Você é contra.", a: "nac", s: 1, tipo: "c" },
    { t: "A imigração deve ser rigidamente controlada para proteger a identidade nacional.", a: "nac", s: 1, tipo: "a" },
    { t: "O país é convidado a integrar um bloco de cooperação internacional. Participar vale mais do que preservar a autonomia total.", a: "nac", s: -1, tipo: "c" },
    { t: "A pátria é só um acidente de nascimento; o que importa é a humanidade em comum.", a: "nac", s: -1, tipo: "a" },
    { t: "Um governador quer criar suas próprias leis e impostos, ignorando regras federais. Os estados devem ter esse poder.", a: "reg", s: 1, tipo: "c" },
    { t: "O governo federal deve ter a palavra final nas grandes questões, acima dos estados.", a: "reg", s: -1, tipo: "a" },
    { t: "A identidade e o orgulho do meu estado vêm antes da identidade nacional.", a: "reg", s: 1, tipo: "a" },
    { t: "Um estado rico quer reter seus impostos em vez de dividi-los com os mais pobres. Isso é inaceitável.", a: "reg", s: -1, tipo: "c" },
    { t: "Seu candidato está atrás nas pesquisas. Usar bots e medidas irregulares de campanha para virar o jogo é aceitável.", a: "rad", s: 1, tipo: "c" },
    { t: "Mudanças devem acontecer só por vias institucionais e eleitorais, mesmo que demorem.", a: "rad", s: -1, tipo: "a" },
    { t: "O governo está corrompido e as eleições estão fraudadas. Um golpe seria justificado.", a: "rad", s: 1, tipo: "c" },
    { t: "Um adversário político propõe uma coalizão. Dialogar e ceder é melhor do que vencer a qualquer custo.", a: "rad", s: -1, tipo: "c" }
  ],
  ideologies: [
    // Bloco Mitadista
    { id: "mitadismo-classico", name: "Mitadismo clássico", bloc: "Bloco Mitadista", spectrum: "Direita", color: "#b91c1c", logo: "", v: [60, 60, 50, 50, -20, 30], desc: "Surgido do pensamento mitadista de 37, em oposição ao Crabismo e ao establishment. Principal pensador: o próprio Mitadas." },
    { id: "clubismo", name: "Clubismo", bloc: "Bloco Mitadista", spectrum: "Centro-Direita a Direita", color: "#dc2626", logo: "", v: [40, 30, 30, 40, 0, 10], desc: "Idealizado por Clube Atlético: ideias missionárias, funcionamento de bots e patriotismo moderado." },
    { id: "cabrobismo", name: "Cabrobismo", bloc: "Bloco Mitadista", spectrum: "Direita", color: "#991b1b", logo: "", v: [50, 60, 60, 70, -10, 50], desc: "Surgiu no golpe de 79 e se consolidou na ditadura de Cabrobó e na vitória de 90. Usa medidas irregulares de campanha, com nacionalismo judaico e oposição ao Jãoismo e ao Batatismo." },
    { id: "antonismo", name: "Antonismo", bloc: "Bloco Mitadista", spectrum: "Centro-Direita a Direita", color: "#ef4444", logo: "", v: [50, 50, 40, 40, 0, 20], desc: "Idealizado por Antônio, vertente mitadista de pouco êxito político. Liderou o PRTB por décadas junto a outras figuras." },
    { id: "spencismo", name: "Spencismo", bloc: "Bloco Mitadista", spectrum: "Extrema-Direita", color: "#7f1d1d", logo: "", v: [30, 95, 90, 80, 10, 85], desc: "Baseado nas ideias de Latrell Spencer como prefeito de São Paulo: antissemitismo e discurso violento contra minorias. Aprofundado depois no Coronelismo." },
    { id: "mitadismo-ideia", name: "Mitadismo como ideia", bloc: "Bloco Mitadista", spectrum: "Centro-Direita a Direita", color: "#f87171", logo: "", v: [55, 45, 25, 40, 20, 5], desc: "Vertente mais moderada e popular, com Vinícius Rosendo, Luiz Felipe e Calvin Coolidge. Forte em São Paulo e única do quadrante vermelho ainda existente após o Coronelismo de 76." },
    { id: "coronelismo", name: "Coronelismo", bloc: "Bloco Mitadista", spectrum: "Extrema-Direita e Terceira Posição", color: "#450a0a", logo: "", v: [-10, 100, 100, 90, 20, 100], desc: "Evolução do Spencismo, ainda mais extremista, com caráter suicida e masoquista." },
    // Bloco Bittencourtista
    { id: "bittencourtismo", name: "Bittencourtismo clássico", bloc: "Bloco Bittencourtista", spectrum: "Centro-Direita a Direita", color: "#1d4ed8", logo: "", v: [55, 45, 30, 40, 50, 10], desc: "Corrente central do PDC e base das vertentes do bloco. Referência: Thiago Bittencourt." },
    { id: "liberalismo-catarinense", name: "Liberalismo Catarinense", bloc: "Bloco Bittencourtista", spectrum: "Centro-Direita a Direita", color: "#3b82f6", logo: "", v: [80, 25, 10, 30, 70, 0], desc: "Princípios liberais com interesses regionais de Santa Catarina, defendendo mais autonomia e valorização das instituições políticas e econômicas." },
    { id: "nacionalismo-catarinense", name: "Nacionalismo Catarinense", bloc: "Bloco Bittencourtista", spectrum: "Direita", color: "#2563eb", logo: "", v: [40, 65, 40, 65, 85, 15], desc: "Nacionalismo regional que põe identidade, cultura e interesses catarinenses no centro. Eixo da democracia cristã que controla o estado há décadas." },
    { id: "cenarismo", name: "Cenarismo", bloc: "Bloco Bittencourtista", spectrum: "Centro-Direita a Direita", color: "#0ea5e9", logo: "", v: [70, 35, 25, 50, 40, 10], desc: "Liberal de direita, ligado a modelos políticos próprios e à identidade catarinense e brasileira. Liderado por Miguel Cenários e Miguel Cenários Júnior." },
    { id: "militarismo-bulbassista", name: "Militarismo Bulbassista", bloc: "Bloco Bittencourtista", spectrum: "Extrema-Direita e Terceira Posição", color: "#1e3a8a", logo: "", v: [10, 75, 95, 75, 0, 70], desc: "Militarista e autoritário, valoriza hierarquia, disciplina e força militar. Inspirado em Bulbassio e não restrito a Santa Catarina." },
    { id: "neo-cenarismo", name: "Neo-Cenarismo", bloc: "Bloco Bittencourtista", spectrum: "Centro-Direita", color: "#38bdf8", logo: "", v: [60, 40, 25, 45, 30, 10], desc: "Reinterpretação do Cenarismo para as novas demandas do movimento. Próximo do Luiz Antonismo e do Batatismo, com membros como o ex-governador de MG, PM." },
    { id: "pan-germanismo", name: "Pan-Germanismo Catarinense", bloc: "Bloco Bittencourtista", spectrum: "Extrema Ultra-Direita", color: "#172554", logo: "", v: [20, 95, 85, 90, 80, 90], desc: "Nacionalismo de inspiração germânica que valoriza a herança alemã na identidade catarinense. Liderado por Pedro Huckenbouch." },
    // Bloco Kavecista
    { id: "kavecismo", name: "Kavecismo clássico", bloc: "Bloco Kavecista", spectrum: "Centro a Centro-Esquerda", color: "#16a34a", logo: "", v: [-10, 0, 0, 0, 0, 0], desc: "Corrente central do bloco e base de suas vertentes. Referência: Kauan Varela." },
    { id: "kavecismo-esquerda", name: "Kavecismo de Esquerda", bloc: "Bloco Kavecista", spectrum: "Centro-Esquerda a Esquerda", color: "#22c55e", logo: "", v: [-55, -35, 0, -10, -10, 15], desc: "Kavecismo adaptado à esquerda, criado por Ben e usado por Brasil Eleições por um período." },
    { id: "batatismo", name: "Batatismo", bloc: "Bloco Kavecista", spectrum: "Centro-Direita a Direita", color: "#ca8a04", logo: "", v: [45, 45, 35, 45, 10, 15], desc: "Ligado ao pensamento de Batata, com relações com o Luiz Antonismo, o Cenarismo e o Neocenarismo." },
    { id: "benismo", name: "Benismo", bloc: "Bloco Kavecista", spectrum: "Centro-Esquerda a Esquerda Trabalhista", color: "#15803d", logo: "", v: [-70, -25, 10, 10, -10, 20], desc: "Interpretação própria de Ben, próxima das bases trabalhistas e do bloco de esquerda." },
    { id: "kavecismo-independente", name: "Kavecismo Independente", bloc: "Bloco Kavecista", spectrum: "Terceira Via e Centro-Direita", color: "#84cc16", logo: "", v: [20, 10, -10, 10, 0, -5], desc: "Defende os princípios kavecistas com autonomia das lideranças. Influência do reformismo do PRB e de membros como JohnRJ." },
    { id: "jaoismo", name: "Jãoismo", bloc: "Bloco Kavecista", spectrum: "Extrema-Esquerda a Terceira Posição", color: "#e11d48", logo: "", v: [-95, -70, 60, -20, -20, 85], desc: "Corrente radical da esquerda kavecista, do pensamento de Jão do 3, com grande influência na política brasileira." },
    { id: "guanabarismo", name: "Guanabarismo", bloc: "Bloco Kavecista", spectrum: "Centro-Direita", color: "#0d9488", logo: "", v: [40, 15, 10, 20, 75, 5], desc: "Adapta o kavecismo à identidade da Guanabara. Representantes: Breno Zucklyn, Paes Filho e lideranças do PGL." }
  ]
};
