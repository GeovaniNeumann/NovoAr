// Dados de contato da empresa. Ajuste aqui e o site inteiro é atualizado.
// Troque WHATSAPP_NUMBER pelo número real (formato internacional, só dígitos).
export const WHATSAPP_NUMBER = '554135561220'

export const wpp = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const tel = (phone: string) => `tel:+55${phone.replace(/\D/g, '')}`

export const COMPANY = {
  name: 'NovoAr Ar Condicionado',
  phones: ['(41) 3556-1220', '(41) 3081-0098'],
  email: 'contato@novoar.net.br',
  address: 'Rua Harry Feeken, 581, Boneca do Iguaçu',
  city: 'São José dos Pinhais, PR, 83040-210',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Novoar+Ar+Condicionado+Automotivo+Rua+Harry+Feeken+581+Sao+Jose+dos+Pinhais',
  mapsEmbed:
    'https://www.google.com/maps?q=Novoar+Ar+Condicionado+Automotivo+Rua+Harry+Feeken+581+Sao+Jose+dos+Pinhais&output=embed',
}

export const NAV = [
  { label: 'Início', to: '/' },
  { label: 'Serviços', to: '/#servicos' },
  { label: 'Sobre', to: '/#sobre' },
  { label: 'Oficina móvel', to: '/#oficina-movel' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contato', to: '/#contato' },
]
