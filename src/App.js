import './App.css';

function Titulo() {
  return(
  <h1>Meu Perfil em React</h1>
  );
}

function Texto(){
  return(
  <p>Meu nome é Nícolas, estou cursando Desenvolvimento de 
    Sistemas na escola <strong>Cedup</strong> na cidade de Guaramirim.
    <br/>
 <br/>
 <strong>Quero Aprender as seguintes áreas:</strong>
    
    <br/>
    Design Digital e Experiência do Usuário;<br/>
    Marketing Digital e Estratégia Online;<br/>
    
    Segurança da Informação.
</p>
  );
}

const metas = [
  'Dominar uma Stack: Especializar-se em uma linguagem/framework (ex: React e Node.js).',
  'Construir um Portfólio: Desenvolver e publicar pelo menos 3 projetos reais no GitHub.',
  'Praticar Resolução de Problemas: Resolver desafios diários em plataformas como LeetCode ou HackerRank.'
];

function Lista() {
  const itensLista = metas.map((meta, index) =>
    <li key={index}>{meta}</li>
  );

  return (
    <div>
      <h2>Minhas Metas em Tecnologia</h2>
      <ul>{itensLista}</ul>
    </div>
  );
}

function App() {
  return (
    <div>
      <Titulo/>
      <Texto/>
      <Lista/>
    </div>
  );
}

export default App;
