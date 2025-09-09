# Funcionalidades
- Interface web para entrada de dados (altura do pai).
- Previsão automática da altura do(a) filho(a).
- API REST (`/prever`) para integração com outras aplicações.
- Duas páginas HTML (`index.html` e `cll.html`) com design personalizado.
- Front-end com HTML, CSS e JavaScript.
  
# Tecnologias Utilizadas
- Python 3
- Flask – servidor web
- scikit-learn – criação e uso do modelo de Machine Learning
- joblib – serialização do modelo
- NumPy – manipulação de dados numéricos
- HTML5, CSS3, JavaScript – interface
- Bootstrap (opcional)
  
# Estrutura do Projeto
- `app.py` – Script principal da aplicação Flask
- `Comando.txt` – Instruções adicionais do autor
- `modelo_altura.joblib` – Modelo de Machine Learning treinado
- `interrface/` – Templates HTML (`index.html`, `cll.html`)
- `static/` – Recursos estáticos (`style.css`, `spinner.js`, imagens)
  
# Como Executar Localmente
1. Clone o repositório: `git clone https://github.com/seu-usuario/projeto_altura.git`
2. Crie e ative um ambiente virtual.
3. Instale as dependências: `pip install flask scikit-learn joblib numpy`
4. Execute a aplicação: `python app.py`
5. Acesse no navegador: `http://127.0.0.1:5000`
   
# Endpoints Disponíveis
- **GET /** – Página inicial com formulário de entrada.
- **GET /cll** – Página secundária.
- **POST /prever** – Recebe `altura_pai` e retorna JSON com a previsão.
  
# Observações
- O modelo já está salvo em `modelo_altura.joblib` e pronto para uso.
- `Comando.txt` pode conter instruções complementares para execução ou implantação.
- O app está configurado para rodar em `host=0.0.0.0`, podendo ser acessado em rede local.

# Licença
Este projeto está sob a licença MIT – consulte o arquivo LICENSE para mais detalhes.
