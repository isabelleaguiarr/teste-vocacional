const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const resultEl = document.getElementById('result');

let currentStep = 0;
let userName = '';
let userAge = 0;
let scores = {
  "Exatas":0,
  "Humanas":0,
  "Artes":0,
  "Saúde":0,
  "Esportes":0,
  "Moda":0,
  "Gastronomia":0,
  "Tecnologia":0,
  "Ciências Sociais":0,
  "Administração":0,
  "Música":0
};

// Perguntas detalhadas com estilo fofo e interativo
const questions = [
  { text: "Oi! 🐥 Qual é o seu nome?", type: "name" },
  { text: "Quantos anos você tem? 🎂", type: "age" },
  { text: "Você gosta mais de números e lógica ou criatividade e arte? ✨🧮", type:"Exatas/Artes" },
  { text: "Prefere trabalhar com pessoas ou sozinho? 🤝", type:"Humanas/Exatas" },
  { text: "Curte ajudar na saúde das pessoas? ❤️", type:"Saúde" },
  { text: "Gosta de tecnologia e programação? 💻", type:"Tecnologia" },
  { text: "Ama arte, música ou teatro? 🎨🎵🎭", type:"Artes/Música" },
  { text: "Curte moda, design e estilo? 👗👠", type:"Moda/Artes" },
  { text: "Gosta de cozinhar ou explorar gastronomia? 🍳🍰", type:"Gastronomia" },
  { text: "Se interessa por administração, negócios ou finanças? 📊💼", type:"Administração/Exatas" },
  { text: "Ama atividades físicas, esportes ou aventuras? ⚽🏄‍♂️", type:"Esportes" },
  { text: "Se interessa por sociologia, psicologia ou ajudar comunidades? 🌍", type:"Ciências Sociais/Humanas" },
  { text: "Prefere planejar, organizar ou criar soluções inovadoras? 🧠", type:"Exatas/Administração/Tecnologia" },
  { text: "Gosta de ensinar ou compartilhar conhecimento? 📚", type:"Humanas" },
  { text: "Você gosta de trabalhar com animais? 🐶🐱", type:"Saúde/Esportes" },
  { text: "Prefere ambientes calmos ou dinâmicos? ☀️⚡", type:"Humanas/Exatas" },
  { text: "Você gosta de escrever, desenhar ou compor? ✍️🎨🎼", type:"Artes/Música" },
  { text: "Ama resolver problemas complexos? 🕵️‍♂️", type:"Exatas/Tecnologia" },
  { text: "Prefere atividades criativas ou analíticas? 🧠✨", type:"Artes/Exatas" },
  { text: "Gosta de moda sustentável ou tendências? ♻️👗", type:"Moda" },
  { text: "Se interessa por pesquisa científica? 🔬", type:"Exatas/Tecnologia" },
  { text: "Você gosta de organizar eventos ou projetos? 🎉📋", type:"Administração/Humanas" },
  { text: "Ama música, canto ou tocar instrumentos? 🎶", type:"Música/Artes" },
  { text: "Prefere escrever artigos, livros ou blogs? ✍️", type:"Humanas" },
  { text: "Gosta de ensinar esportes ou treinar equipes? 🏀🏋️‍♂️", type:"Esportes/Humanas" },
  { text: "Se interessa por nutrição e alimentação saudável? 🥗", type:"Saúde/Gastronomia" },
  { text: "Ama videogames, programação ou tecnologia inovadora? 🎮💻", type:"Tecnologia/Exatas" },
  { text: "Gosta de lidar com dinheiro e investimentos? 💰", type:"Administração/Exatas" },
  { text: "Se interessa por trabalho social ou direitos humanos? 🌱", type:"Ciências Sociais/Humanas" },
  { text: "Você gosta de performance, teatro ou dança? 🎭💃", type:"Artes/Música" },
  { text: "Ama criar receitas ou explorar sabores diferentes? 🍳🍫", type:"Gastronomia" },
];

// Carreiras detalhadas
const careers = {
  "Exatas": {
    description:"Áreas de exatas envolvem matemática, engenharia, estatística e análise de dados.",
    salary:"R$3.500 - R$15.000",
    jobs:["Engenheiro","Analista de Sistemas","Programador","Cientista de Dados","Matemático","Estatístico","Arquiteto"],
    sectors:["TI","Engenharia","Pesquisa"]
  },
  "Humanas": {
    description:"Áreas de humanas envolvem comunicação, ensino, gestão e atividades sociais.",
    salary:"R$2.500 - R$12.000",
    jobs:["Professor","Psicólogo","Administrador","Publicitário","Assistente Social","Advogado","Jornalista"],
    sectors:["Educação","RH","Marketing"]
  },
  "Artes": {
    description:"Áreas de artes envolvem criatividade, design, música, teatro e expressão cultural.",
    salary:"R$2.000 - R$10.000",
    jobs:["Designer","Artista","Ilustrador","Músico","Ator","Escritor","Coreógrafo"],
    sectors:["Design","Entretenimento","Moda","Cultura"]
  },
  "Saúde": {
    description:"Áreas de saúde envolvem cuidados médicos, enfermagem, fisioterapia e bem-estar.",
    salary:"R$3.000 - R$20.000",
    jobs:["Médico","Enfermeiro","Fisioterapeuta","Nutricionista","Dentista","Farmacêutico","Veterinário"],
    sectors:["Hospitais","Clínicas","Saúde Pública"]
  },
  "Esportes": {
    description:"Áreas de esportes envolvem atividades físicas, treinamento e educação esportiva.",
    salary:"R$2.000 - R$12.000",
    jobs:["Professor de Educação Física","Treinador","Personal Trainer","Atleta Profissional"],
    sectors:["Academias","Clubes","Escolas"]
  },
  "Moda": {
    description:"Áreas de moda envolvem criação, estilo e tendências.",
    salary:"R$2.000 - R$15.000",
    jobs:["Estilista","Modelista","Consultor de Moda","Influencer"],
    sectors:["Moda","Varejo","Marketing"]
  },
  "Gastronomia": {
    description:"Áreas de gastronomia envolvem culinária, cozinha e gestão de alimentos.",
    salary:"R$1.500 - R$12.000",
    jobs:["Chef de Cozinha","Cozinheiro","Confeiteiro","Sommelier"],
    sectors:["Restaurantes","Hotéis","Buffets"]
  },
  "Tecnologia": {
    description:"Áreas de tecnologia envolvem inovação, programação e desenvolvimento digital.",
    salary:"R$3.000 - R$20.000",
    jobs:["Programador","Analista de Sistemas","Cientista de Dados","Desenvolvedor Web","Engenheiro de Software"],
    sectors:["TI","Startups","Pesquisa"]
  },
  "Ciências Sociais": {
    description:"Áreas de ciências sociais envolvem estudo da sociedade, políticas e cultura.",
    salary:"R$2.500 - R$12.000",
    jobs:["Sociólogo","Antropólogo","Assistente Social","Psicólogo","Pesquisador Social"],
    sectors:["ONGs","Universidades","Governos"]
  },
  "Administração": {
    description:"Áreas de administração envolvem gestão, negócios e finanças.",
    salary:"R$2.500 - R$15.000",
    jobs:["Administrador","Gerente","Analista Financeiro","Consultor de Negócios"],
    sectors:["Empresas","Startups","Organizações"]
  },
  "Música": {
    description:"Áreas de música envolvem composição, performance e produção sonora.",
    salary:"R$2.000 - R$12.000",
    jobs:["Músico","Compositor","Produtor Musical","Cantor","Instrumentista"],
    sectors:["Entretenimento","Ensino","Produção Musical"]
  }
};

// Função para adicionar mensagem
function addMessage(text, sender){
  const msg = document.createElement('div');
  msg.classList.add('message', sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Próxima pergunta
function nextStep(){
  if(currentStep >= questions.length){
    showResult();
    return;
  }
  const q = questions[currentStep];
  addMessage(q.text,"bot");
}

// Lógica do envio da resposta
function handleAnswer(){
  const text = userInput.value.trim().toLowerCase();
  if(!text) return;
  addMessage(userInput.value,"user");

  const q = questions[currentStep];

  // Nome e idade
  if(q.type==="name"){
    userName = userInput.value;
    addMessage(`Oi, ${userName}! Que nome fofo! 😄`,"bot");
  } else if(q.type==="age"){
    userAge = userInput.value;
    addMessage(`Uau, ${userAge} anos! Vamos descobrir sua carreira dos sonhos! 🎉`,"bot");
  } else {
    // Analisa palavras-chave na resposta
    if(text.includes("exatas") || text.includes("matemática") || text.includes("ciência") || text.includes("números")) scores.Exatas++;
    if(text.includes("humanas") || text.includes("ensinar") || text.includes("comunicação") || text.includes("sociedade")) scores.Humanas++;
    if(text.includes("arte") || text.includes("música") || text.includes("teatro") || text.includes("criar")) scores.Artes++;
    if(text.includes("saúde") || text.includes("medicina") || text.includes("enfermagem") || text.includes("nutrição")) scores.Saúde++;
    if(text.includes("esporte") || text.includes("futebol") || text.includes("treinador") || text.includes("academia")) scores.Esportes++;
    if(text.includes("moda") || text.includes("roupa") || text.includes("estilo")) scores.Moda++;
    if(text.includes("gastronomia") || text.includes("cozinhar") || text.includes("culinária")) scores.Gastronomia++;
    if(text.includes("tecnologia") || text.includes("programação") || text.includes("computador")) scores.Tecnologia++;
    if(text.includes("ciências sociais") || text.includes("sociedade") || text.includes("política")) scores["Ciências Sociais"]++;
    if(text.includes("administração") || text.includes("negócios") || text.includes("empresa")) scores.Administração++;
    if(text.includes("música") || text.includes("cantar") || text.includes("instrumento")) scores.Música++;
  }

  userInput.value = "";
  currentStep++;
  setTimeout(nextStep, 700);
}

// Exibe resultado final
function showResult(){
  let maxScore = 0;
  let finalCareer = '';
  for(let key in scores){
    if(scores[key] > maxScore){
      maxScore = scores[key];
      finalCareer = key;
    }
  }

  const career = careers[finalCareer] || {
    description:"Hmm, não conseguimos definir exatamente, mas continue explorando suas paixões! 🌟",
    salary:"N/A",
    jobs:["Explore suas opções!"],
    sectors:["Diversos"]
  };

  addMessage(`🎉 ${userName}, seu perfil combina mais com: ${finalCareer}! 🤩`,"bot");
  resultEl.innerHTML = `
    <p>${career.description}</p>
    <p><strong>Salário médio:</strong> ${career.salary}</p>
    <p><strong>Profissões possíveis:</strong> ${career.jobs.join(', ')}</p>
    <p><strong>Setores de atuação:</strong> ${career.sectors.join(', ')}</p>
    <button onclick="restartTest()">Reiniciar Teste</button>
  `;
}

// Reiniciar teste
function restartTest(){
  currentStep = 0;
  scores = { "Exatas":0,"Humanas":0,"Artes":0,"Saúde":0,"Esportes":0,"Moda":0,"Gastronomia":0,"Tecnologia":0,"Ciências Sociais":0,"Administração":0,"Música":0 };
  userName = '';
  userAge = 0;
  chatBox.innerHTML = '';
  resultEl.innerHTML = '';
  nextStep();
}

// Inicializa teste
nextStep();
sendBtn.addEventListener('click', handleAnswer);
userInput.addEventListener('keypress',(e)=>{
  if(e.key==="Enter") handleAnswer();
});
