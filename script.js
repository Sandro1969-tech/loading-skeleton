// Dados simulando uma API
const users = [
  {
    id: 1,
    name: "Maria Silva",
    avatar: "https://i.pravatar.cc/60?img=1",
    bio: "Desenvolvedora Full Stack apaixonada por criar experiências incríveis para usuários."
  },
  {
    id: 2,
    name: "João Santos",
    avatar: "https://i.pravatar.cc/60?img=3",
    bio: "UI/UX Designer focado em criar interfaces bonitas e funcionais."
  },
  {
    id: 3,
    name: "Ana Costa",
    avatar: "https://i.pravatar.cc/60?img=5",
    bio: "Tech Lead com 10 anos de experiência em projetos de alta escala."
  }
]

const loadBtn = document.querySelector('.load-btn')
const loadingText = document.querySelector('.loading-text')
const cardscontainer = document.querySelector('.cards-container')

// Função para criar card real
function createUser(user) {
  return `
    <div class="card">
      <img class="avatar" src="${user.avatar}" alt="${user.name}">
      <div class="content">
        <h3>${user.name}</h3>
        <p>${user.bio}</p>
      </div>
    </div>
  `
}

// Função para criar skeleton
function createSkeleton() {
  return `
    <div class="card">
      <div class="skeleton skeleton-card"></div>
      <div class="skeleton-content">
        <div class="skeleton skeleton-title"></div>
        <div class="skeleton skeleton-text"></div>
        <div class="skeleton skeleton-text short"></div>
      </div>
    </div>
  `
}

// Função principal de carregamento
function loadData() {
  loadBtn.disabled = true
  loadBtn.textContent = 'Carregando...'
  loadingText.classList.remove('hidden')

  // Mostra skeletons antes de carregar os dados reais
  cardscontainer.innerHTML = Array(users.length).fill(createSkeleton()).join('')

  setTimeout(() => {
    // Substitui skeletons pelos dados reais
    cardscontainer.innerHTML = users.map(createUser).join('')

    loadingText.classList.add('hidden')
    loadBtn.disabled = false
    loadBtn.textContent = 'Recarregar'
  }, 2000)
}

loadBtn.addEventListener('click', loadData)