# 📚 Language Teaching App

Um web app React moderno e completo para gerenciar aulas de idiomas, turmas, alunos, horários e preços de forma fácil e profissional.

![Status](https://img.shields.io/badge/status-active-brightgreen)
![React](https://img.shields.io/badge/React-18+-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Sobre o Projeto

Language Teaching App é uma solução completa para professores particulares de idiomas que desejam organizar e gerenciar suas aulas, turmas e alunos de forma eficiente. Com uma interface intuitiva e moderna, você pode:

- Organizar múltiplas turmas por idioma
- Gerenciar alunos e seus pacotes de aulas
- Definir cronogramas de aulas
- Configurar preços e pacotes
- Visualizar informações estatísticas

## ✨ Funcionalidades

### 📖 Gerenciamento de Turmas
- Criar turmas separadas por idioma
- Cada turma com nome único e cor de identificação
- Visualizar estatísticas de cada turma
- Deletar turmas quando necessário

### 👥 Controle de Alunos
- Adicionar alunos por turma
- Registrar nome e email de cada aluno
- Associar alunos a pacotes específicos
- Acompanhar status de cada aluno
- Remover alunos facilmente

### 📅 Cronograma de Aulas
- Definir horários de aulas para cada turma
- Suporte para múltiplas aulas por semana
- Customizar horários de início e fim
- Visualizar todos os horários de forma organizada
- Remover horários quando necessário

### 💰 Gestão de Preços
- Configurar preços por turma
- Suporte para diferentes tipos de pacotes:
  - Aula avulsa
  - Pacote Mensal
  - Pacote Trimestral
  - Pacote Anual
- Opção de oferecer aula experimental (trial)
- Atualizar preços facilmente

### 📊 Dashboard
- Visão geral com estatísticas
- Número de alunos por turma
- Quantidade de aulas semanais
- Preço de cada aula
- Interface organizada em abas

## 🌐 Idiomas Suportados

- 🇭🇹 Crioulo Haitiano
- 🇫🇷 Francês
- 🇬🇧 Inglês
- 🇪🇸 Espanhol
- 🇧🇷 Português
- 🇮🇹 Italiano

## 🚀 Como Começar

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/jeanzinho509/language-teaching.git
cd language-teaching
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Inicie o aplicativo**
```bash
npm start
# ou
yarn start
```

4. **Abra no navegador**
```
http://localhost:3000
```

## 📁 Estrutura do Projeto

```
language-teaching/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   └── LanguageTeachingApp.jsx
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── .gitignore
└── README.md
```

## 🎨 Interface e Design

- **Framework**: React 18+
- **Estilos**: CSS inline (sem dependências externas)
- **Ícones**: Lucide React
- **Design**: Moderno, responsivo e user-friendly
- **Tema**: Light mode com suporte para temas futuros

## 💡 Como Usar o App

### 1. Criar uma Nova Turma
- Clique no botão **+** na sidebar "Turmas"
- Preencha o nome da turma e selecione o idioma
- Clique em "Criar turma"

### 2. Adicionar Horários de Aula
- Selecione a turma na sidebar
- Vá para a aba **"Horários"**
- Clique em "+ Adicionar Horário"
- Escolha o dia da semana e horários
- Clique em "Salvar"

### 3. Registrar Alunos
- Selecione a turma
- Vá para a aba **"Alunos"**
- Clique em "+ Adicionar Aluno"
- Preencha nome, email e pacote
- Clique em "Salvar"

### 4. Configurar Preços
- Selecione a turma
- Vá para a aba **"Preços"**
- Clique em "Editar Preços"
- Defina o tipo de aula, preço e ofertas de trial
- Clique em "Salvar"

## <img width="1169" height="568" alt="image" src="https://github.com/user-attachments/assets/2fdd4785-4ae3-4bcf-94e7-37b8489a97fb" />


### Dashboard Principal
Visualize todas suas turmas em um painel intuitivo com acesso rápido a informações importantes.

### Gerenciamento de Alunos
Controle completo sobre alunos, pacotes e status de cada um.

### Cronograma de Aulas
Organize seus horários de forma clara e fácil de entender.

### Configuração de Preços
Defina preços e pacotes específicos para cada turma.

## 🔧 Tecnologias Utilizadas

- **React** - Biblioteca JavaScript para construir interfaces
- **JavaScript ES6+** - Linguagem de programação
- **CSS3** - Estilização
- **Lucide React** - Ícones vetoriais

## 📚 Dependências

```json
{
  "react": "^18.0.0",
  "react-dom": "^18.0.0",
  "lucide-react": "^latest"
}
```

## 🔄 Recursos Futuros

- 📊 Relatórios e análises de faturamento
- 💳 Integração com sistemas de pagamento
- 📧 Notificações por email para alunos
- 📱 Versão mobile com React Native
- 🔔 Lembretes de aulas
- 📈 Gráficos de receita e desempenho
- 🌙 Modo escuro
- 🗓️ Calendário visual interativo
- 📝 Registro de frequência de alunos
- 🎓 Certificados e progressão de alunos

## 🛠️ Personalizações

### Alterar Idiomas Suportados
Edite a lista de idiomas no arquivo `LanguageTeachingApp.jsx`:
```javascript
const languages = ['Crioulo Haitiano', 'Francês', 'Inglês', 'Espanhol', 'Português', 'Italiano'];
```

### Customizar Cores
As cores são definidas nas propriedades `color` de cada turma. Você pode alterá-las no array de cores:
```javascript
color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'][classes.length % 6]
```

### Modificar Pacotes de Aulas
Encontre as opções de pacotes no formulário de alunos:
```javascript
<option>Aula avulsa</option>
<option>Pacote Mensal</option>
<option>Pacote Trimestral</option>
<option>Pacote Anual</option>
```

## 📖 Documentação Adicional

- [Guia de Instalação](./docs/INSTALLATION.md)
- [Guia de Uso](./docs/USAGE.md)
- [FAQ](./docs/FAQ.md)

## 🤝 Contribuindo

Contribuições são bem-vindas! Se você encontrar bugs ou tiver sugestões de melhorias:

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 🐛 Reportar Problemas

Se encontrar algum bug, por favor abra uma [Issue](https://github.com/jeanzinho509/language-teaching/issues) descrevendo:
- O problema em detalhes
- Passos para reproduzir
- Comportamento esperado vs. comportamento atual
- Screenshots (se aplicável)

## 📄 Licença

Este projeto está licenciado sob a MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Jean Zinho**
- GitHub: [@jeanzinho509](https://github.com/jeanzinho509)
- Email: [jean.dev.com@gmail.com](jean.dev.com@gmail.com)

## 🙏 Agradecimentos

- Inspiração em aplicações educacionais modernas
- Comunidade React por ferramentas e bibliotecas incríveis
- Você, por usar este app!

## 📞 Suporte

Se tiver dúvidas ou precisar de ajuda:
1. Consulte a [FAQ](./docs/FAQ.md)
2. Verifique [Issues abertas](https://github.com/jeanzinho509/language-teaching/issues)
3. Abra uma nova Issue com sua pergunta

---

**Feito com ❤️ para professores de idiomas**

⭐ Se gostou do projeto, deixe uma estrela no GitHub!
