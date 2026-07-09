'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efeito de scroll no header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll para links internos
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header 
        className={`fixed top-0 w-full bg-white z-50 transition-all duration-300 ${
          scrolled ? 'shadow-lg py-2' : 'shadow-sm py-4'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <a href="#" className="text-2xl font-bold text-[#8B3A3A] hover:opacity-80 transition-opacity">
            Kibão
          </a>
          
          {/* Menu Desktop */}
          <nav className="hidden md:flex gap-8">
            {['sobre', 'cardapio', 'contato'].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={(e) => scrollToSection(e, item)}
                className="text-sm font-semibold text-[#2C2C2C] hover:text-[#8B3A3A] transition-colors"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </nav>

          {/* Botão Reservar + Menu Mobile */}
          <div className="flex items-center gap-4">
            <button 
              className="bg-[#8B3A3A] text-white px-6 py-2 rounded text-sm font-semibold hover:bg-[#6B2C2C] transition-colors"
              aria-label="Fazer reserva"
            >
              Reservar
            </button>
            
            {/* Menu Mobile Toggle */}
            <button
              className="md:hidden text-[#2C2C2C]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menu Mobile Dropdown */}
        {isMenuOpen && (
          <nav className="md:hidden bg-white border-t py-4">
            <div className="flex flex-col gap-4 px-4">
              {['sobre', 'cardapio', 'contato'].map((item) => (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={(e) => scrollToSection(e, item)}
                  className="text-sm font-semibold text-[#2C2C2C] hover:text-[#8B3A3A] transition-colors"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 bg-gradient-to-b from-[#8B3A3A] to-[#6B2C2C] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in">Kibão</h1>
          <p className="text-xl md:text-3xl mb-3 text-[#D4A574] font-medium">Culinária Árabe Autêntica</p>
          <p className="text-lg md:text-xl mb-10 text-gray-200">O melhor kibe de Minas Gerais em Lavras</p>
          <button 
            onClick={(e) => scrollToSection(e, 'cardapio')}
            className="bg-[#D4A574] text-[#8B3A3A] px-10 py-4 rounded-lg font-semibold hover:bg-[#C49564] transition-all transform hover:scale-105 shadow-lg"
          >
            Conheça Nosso Cardápio
          </button>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#8B3A3A] mb-12 text-center">Bem-vindo ao Kibão</h2>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-lg text-[#2C2C2C] leading-relaxed">
                O <strong className="text-[#8B3A3A]">Kibão</strong> é um restaurante especializado em culinária árabe autêntica, 
                localizado no coração de Lavras, MG. Oferecemos receitas tradicionais libanesas preparadas com 
                ingredientes de primeira qualidade.
              </p>
              <p className="text-lg text-[#2C2C2C] leading-relaxed">
                Nosso destaque é o <span className="font-bold text-[#8B3A3A]">Kibe Cru</span>, considerado o melhor de 
                Minas Gerais, acompanhado de esfihas artesanais macias e suculentas.
              </p>
              
              {/* Stats */}
              <div className="flex gap-12 pt-6">
                <div>
                  <p className="text-4xl font-bold text-[#8B3A3A]">+10</p>
                  <p className="text-sm text-[#6B6B6B] font-medium">Anos de Tradição</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-[#8B3A3A]">100%</p>
                  <p className="text-sm text-[#6B6B6B] font-medium">Autêntico</p>
                </div>
              </div>
            </div>
            
            {/* Imagem Placeholder - Substitua pelo seu componente de imagem */}
            <div className="bg-gradient-to-br from-[#8B3A3A] to-[#6B2C2C] rounded-2xl h-80 flex items-center justify-center text-white shadow-xl">
              <div className="text-center">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTigtfm4BYdzhRnGCiuIhusghBBAGYEmuPZcwraoGYd0daH_AnsiHU-yNIt&s=10"
                 alt="Ambiente do Kibão" className="rounded-xl h-80 w-200 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cardápio */}
      <section id="cardapio" className="py-24 bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#8B3A3A] mb-16 text-center">Nossas Especialidades</h2>
          
          {/* Cards Principais */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
  {[
    {
      img: 'https://falasteenifoodie.com/wp-content/uploads/2022/11/Fried-Lebanese-Kibbeh-Recipe.jpeg',
      title: 'Kibe Cru',
      desc: 'Carne selecionada com hortelã, cebola e especiarias árabes. O melhor de Minas Gerais.',
      tag: 'Receita tradicional libanesa'
    },
    {
      img: 'https://th.bing.com/th/id/OIP.U5nhEwxxh7WBTeP7Ra5JfAHaE8?w=259&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
      title: 'Esfihas',
      desc: 'Feitas à mão com carne ou queijo, massa leve e fofinha. Acompanhadas de homus caseiro.',
      tag: 'Massa artesanal'
    },
    {
      img: 'https://th.bing.com/th/id/OIP.9tty-Y8SyGybltgFAMqjDwHaEL?w=295&h=180&c=7&r=0&o=7&pid=1.7&rm=3',
      title: 'Kibão Especial',
      desc: 'Kibe gigante recheado com bacon e queijo. Nossa criação exclusiva e irresistível.',
      tag: 'Criação própria'
    }
  ].map((item, idx) => (
    <div 
      key={idx}
      className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all transform hover:-translate-y-2 group"
    >
      <div className="h-48 rounded-xl mb-6 overflow-hidden">
        <img 
          src={item.img} 
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <h3 className="text-2xl font-bold text-[#8B3A3A] mb-4">{item.title}</h3>
      <p className="text-[#2C2C2C] mb-4 leading-relaxed">{item.desc}</p>
      <p className="text-[#6B6B6B] text-sm font-medium">{item.tag}</p>
    </div>
  ))}
</div>

          {/* Mais Opções */}
          <div className="bg-white rounded-2xl shadow-lg p-10">
            <h3 className="text-3xl font-bold text-[#8B3A3A] mb-8 text-center">Também Oferecemos</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: 'Pratos Árabes',
                  items: 'Homus, coalhada seca, pastas árabes, kafta, abobrinha recheada, berinjela assada'
                },
                {
                  title: 'Sanduíches Sírios',
                  items: 'Pão sírio com blend de kafta, kibe ou homus, acompanhados de salada síria'
                },
                {
                  title: 'Bebidas',
                  items: 'Chopp Colorado, Stella, vinhos selecionados, drinks especiais, Sucos e Refrigerantes'
                },
                {
                  title: 'Combos e Porções',
                  items: 'Porções TOP para almoço, happy hour e jantar. Combos para compartilhar'
                }
              ].map((category, idx) => (
                <div key={idx} className="space-y-3">
                  <h4 className="font-bold text-[#8B3A3A] text-lg">{category.title}</h4>
                  <p className="text-[#6B6B6B] text-sm leading-relaxed">{category.items}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ambiente */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#8B3A3A] mb-16 text-center">Nosso Ambiente</h2>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              {[
                { icon: '🏠', title: 'Salão Decorado', desc: 'Ambiente elegante e acolhedor' },
                { icon: '🌳', title: 'Deck ao Ar Livre', desc: 'Perfeito para dias ensolarados' },
                { icon: '🪟', title: 'Varanda com Blindex', desc: 'Vista privilegiada e proteção' },
                { icon: '👨‍👩‍👧‍👦', title: 'Ideal para Famílias', desc: 'Espaço acolhedor para todos' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-5 items-start group">
                  <div className="text-4xl group-hover:scale-110 transition-transform">{item.icon}</div>
                  <div>
                    <p className="font-bold text-[#8B3A3A] text-lg">{item.title}</p>
                    <p className="text-[#6B6B6B]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Imagem Placeholder */}
            <div className="bg-gradient-to-br from-[#8B3A3A] to-[#6B2C2C] rounded-2xl h-96 flex items-center justify-center text-white shadow-xl">
              <div className="text-center">
                 <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyzclR_6F9aOFSpOOOgOE66hY8ZA2BQI8rzovKtwUhPvgqsxB-rEWjuDA&s=10"
                 alt="Ambiente do Kibão" className="rounded-xl h-80 w-200 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-24 bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#8B3A3A] mb-16 text-center">Nos Visite</h2>
          
          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: '📍',
                title: 'Endereço',
                lines: [
                  { text: 'Avenida João Modesto, 445', bold: true },
                  { text: 'Centro, Lavras - MG' },
                  { text: 'CEP: 37200-062' }
                ]
              },
              {
                icon: '📱',
                title: 'Contato',
                lines: [
                  { text: '(35) 9 8898-1523', bold: true },
                  { text: 'Ligações e WhatsApp' },
                  { text: 'Reservas abertas', small: true }
                ]
              },
              {
                icon: '🕐',
                title: 'Horário',
                lines: [
                  { text: 'Seg-Qui:', bold: true, suffix: '18h - 21h30' },
                  { text: 'Sex-Sáb:', bold: true, suffix: '18h - 22h' },
                  { text: 'Fechado aos domingos', small: true }
                ]
              }
            ].map((card, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl shadow-lg p-10 text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-6">{card.icon}</div>
                <h3 className="text-xl font-bold text-[#8B3A3A] mb-4">{card.title}</h3>
                {card.lines.map((line, lineIdx) => (
                  <p 
                    key={lineIdx}
                    className={`text-[#2C2C2C] ${line.bold ? 'font-semibold' : ''} ${line.small ? 'text-sm mt-2 text-[#6B6B6B]' : 'mb-2'}`}
                  >
                    {line.text} {line.suffix && <span className="font-normal">{line.suffix}</span>}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-[#8B3A3A] to-[#6B2C2C] text-white rounded-2xl p-12 text-center shadow-xl">
            <h3 className="text-3xl font-bold mb-6">Pronto para uma Experiência Inesquecível?</h3>
            <p className="text-xl mb-8 text-gray-100">
              Faça sua reserva agora e desfrute da melhor culinária árabe de Lavras.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="bg-[#D4A574] text-[#8B3A3A] px-10 py-4 rounded-lg font-semibold hover:bg-[#C49564] transition-all transform hover:scale-105 shadow-lg">
                Reservar Mesa
              </button>
              <a
                
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#8B3A3A] px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg inline-block"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            <div>
              <p className="text-2xl font-bold text-[#D4A574] mb-3">Kibão</p>
              <p className="text-[#B0B0B0] text-sm leading-relaxed">
                Autêntica culinária árabe em Lavras, MG
              </p>
            </div>
            <div>
              <h4 className="font-bold text-[#D4A574] mb-5">Menu</h4>
              <ul className="space-y-3 text-[#B0B0B0] text-sm">
                {['Sobre', 'Cardápio', 'Contato'].map((item) => (
                  <li key={item}>
                    <a 
                      href={`#${item.toLowerCase()}`}
                      className="hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#D4A574] mb-5">Contato</h4>
              <p className="text-[#B0B0B0] text-sm mb-2">(35) 9 8898-1523</p>
              <p className="text-[#B0B0B0] text-sm">Avenida João Modesto, 445</p>
            </div>
            <div>
              <h4 className="font-bold text-[#D4A574] mb-5">Horário</h4>
              <p className="text-[#B0B0B0] text-sm mb-2">Seg-Qui: 18h - 21h30</p>
              <p className="text-[#B0B0B0] text-sm mb-2">Sex-Sáb: 18h - 22h</p>
              <p className="text-[#B0B0B0] text-sm">Fechado aos domingos</p>
            </div>
          </div>
          <div className="border-t border-[#3C3C3C] pt-10 text-center">
            <p className="text-[#B0B0B0] text-sm">
              © Senac Minas - Lukas177585@gmail.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}