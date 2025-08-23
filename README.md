# MTP Portfolio Template – Creative Space

O **MTP Portfolio Template – Creative Space** é um template para sites de portfólio pessoal, desenvolvido em **React + TypeScript** e **Ant Design**. O foco está em componentização, escalabilidade e acessibilidade.  
Nesta fase não há back-end: os dados são consumidos de arquivos **JSON** servidos como estáticos (simulando uma API).  
O projeto é responsivo (desktop e mobile), utiliza **React Router** para navegação, **Framer Motion** para animações e **Cypress** para testes E2E.


https://github.com/user-attachments/assets/ab965b7f-f060-4661-b84d-530e3d65e8e0


https://github.com/user-attachments/assets/28245f3f-88a4-4f1c-8762-8d20438ca269


## Stack
- **Core:** React 18, TypeScript, Vite  
- **UI:** Ant Design (+ CSS Modules ou Styled Components)  
- **Roteamento:** React Router  
- **Estado/serviços:** Hooks e serviços locais (sem state global nesta fase)  
- **Animações:** Framer Motion  
- **HTTP (mock):** Axios para ler JSON estático em `/data/*.json`  

## Como rodar localmente
```bash
pnpm install
pnpm run dev --host
```

## Identidade Visual & Racional de Design
A identidade visual pode ser personalizada por quem for utilizar o template.  
Por padrão, o projeto inclui um conjunto de tokens de cor e diretrizes de design que podem servir como ponto de partida:

### Perfil (exemplo)
- Identidade: TP — ousadia, criatividade
- Tom: forte, sofisticado e inovador  

### Cores (tokens)
- Blue `#1E3A8A` (principal) · Light Blue `#60A5FA` (destaque)  
- Black `#1D1D1D` (fundo/contraste) · Gray `#6C757D` (apoio) · White `#FFFFFF`  


Para customizar, altere os tokens definidos em `src/App.css` ou adicione novos conforme necessário.



