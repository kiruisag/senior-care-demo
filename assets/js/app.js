import '../css/input.css'
import Alpine from 'alpinejs'
import {
  createIcons,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronDown,
  Ear,
  HandHeart,
  HeartHandshake,
  House,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
  X
} from 'lucide'

window.Alpine = Alpine

const base = document.body.dataset.base || '.'
const current = document.body.dataset.page || 'home'

function headerMarkup() {
  const nav = [
    ['home', 'Home', 'index.html'],
    ['about', 'About Us', 'pages/about.html'],
    ['services', 'Our Services', 'pages/services.html'],
    ['our-home', 'Our Home', 'pages/our-home.html'],
    ['team', 'Our Care Team', 'pages/care-team.html'],
    ['gallery', 'Gallery', 'pages/gallery.html'],
    ['contact', 'Contact', 'pages/contact.html']
  ]
  return `
    <div class="bg-forest py-2 text-center text-xs font-medium text-white sm:text-sm">
      <p>Discover a place where compassionate care meets the comfort of home.</p>
    </div>
    <header x-data="{ open:false, scrolled:false }" x-init="window.addEventListener('scroll', () => scrolled = window.scrollY > 20)" :class="scrolled ? 'shadow-md' : ''" class="sticky top-0 z-40 border-b border-beige/60 bg-ivory/95 backdrop-blur">
      <div class="section-shell flex h-20 items-center justify-between">
        <a href="${base}/index.html" class="flex items-center gap-3" aria-label="[CLIENT BUSINESS NAME] home">
          <span class="flex h-11 w-11 items-center justify-center rounded-full border border-gold text-forest"><i data-lucide="house" class="h-5 w-5"></i></span>
          <span class="max-w-32 font-serif text-lg font-bold leading-tight text-forest sm:max-w-none sm:text-xl">[CLIENT BUSINESS NAME]</span>
        </a>
        <nav class="hidden items-center gap-5 xl:flex" aria-label="Primary navigation">
          ${nav.slice(0, 3).map(([id,label,href]) => `<a class="nav-link ${current===id?'active':''}" href="${base}/${href}">${label}</a>`).join('')}
          <div class="relative" x-data="{drop:false}" @keydown.escape.window="drop=false">
            <button class="nav-link flex items-center gap-1" @click="drop=!drop" :aria-expanded="drop" aria-haspopup="true">Our Living <i data-lucide="chevron-down" class="h-4 w-4"></i></button>
            <div x-cloak x-show="drop" @click.outside="drop=false" x-transition class="absolute left-1/2 top-full w-64 -translate-x-1/2 border border-beige bg-white p-2 shadow-lg">
              <a class="block px-4 py-3 text-sm font-semibold hover:bg-palegold" href="${base}/pages/adult-family-home.html">Adult Family Home</a>
              <a class="block px-4 py-3 text-sm font-semibold hover:bg-palegold" href="${base}/pages/assisted-living.html">Assisted Living</a>
              ${nav.slice(3).map(([id,label,href]) => `<a class="block px-4 py-3 text-sm font-semibold hover:bg-palegold ${current===id?'text-forest':''}" href="${base}/${href}">${label}</a>`).join('')}
            </div>
          </div>
          <a class="nav-link ${current==='faqs'?'active':''}" href="${base}/pages/faqs.html">FAQs</a>
          <a class="btn-primary !px-5" href="${base}/pages/request-tour.html">Request a Tour</a>
        </nav>
        <button @click="open=!open" class="flex h-12 w-12 items-center justify-center border border-forest text-forest xl:hidden" :aria-expanded="open" aria-label="Toggle navigation">
          <i x-show="!open" data-lucide="menu" class="h-6 w-6"></i><i x-show="open" x-cloak data-lucide="x" class="h-6 w-6"></i>
        </button>
      </div>
      <div x-cloak x-show="open" x-transition class="absolute left-0 right-0 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-beige bg-ivory px-5 py-5 shadow-lg xl:hidden">
        <nav class="section-shell !px-0" aria-label="Mobile navigation">
          ${[...nav.slice(0,3), ['adult','Adult Family Home','pages/adult-family-home.html'], ['assisted','Assisted Living','pages/assisted-living.html'], ...nav.slice(3), ['faqs','FAQs','pages/faqs.html']].map(([id,label,href]) => `<a class="block border-b border-beige py-4 font-bold ${current===id?'text-forest':'text-charcoal'}" href="${base}/${href}">${label}</a>`).join('')}
          <a class="btn-primary mt-5 w-full" href="${base}/pages/request-tour.html">Request a Tour</a>
        </nav>
      </div>
    </header>`
}

function footerMarkup() {
  return `
    <footer class="bg-charcoal text-white">
      <div class="section-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="${base}/index.html" class="flex items-center gap-3"><span class="flex h-10 w-10 items-center justify-center rounded-full border border-gold"><i data-lucide="house" class="h-5 w-5"></i></span><span class="font-serif text-xl font-bold">[CLIENT BUSINESS NAME]</span></a>
          <p class="mt-5 max-w-xs text-sm leading-7 text-white/70">A demonstration of compassionate residential living, where comfort, dignity and personal connection guide every day.</p>
        </div>
        <div><h2 class="font-serif text-xl">Explore</h2><div class="mt-5 grid gap-3 text-sm text-white/75"><a href="${base}/pages/about.html" class="hover:text-gold">About Us</a><a href="${base}/pages/our-home.html" class="hover:text-gold">Our Home</a><a href="${base}/pages/care-team.html" class="hover:text-gold">Our Care Team</a><a href="${base}/pages/gallery.html" class="hover:text-gold">Gallery</a><a href="${base}/pages/faqs.html" class="hover:text-gold">FAQs</a></div></div>
        <div><h2 class="font-serif text-xl">Care Options</h2><div class="mt-5 grid gap-3 text-sm text-white/75"><a href="${base}/pages/adult-family-home.html" class="hover:text-gold">Adult Family Home</a><a href="${base}/pages/assisted-living.html" class="hover:text-gold">Assisted Living</a><a href="${base}/pages/request-tour.html" class="hover:text-gold">Request a Tour</a></div></div>
        <div><h2 class="font-serif text-xl">Contact</h2><div class="mt-5 grid gap-3 text-sm text-white/75"><p>[BUSINESS ADDRESS]<br>[CITY], Washington</p><a href="tel:[BUSINESSPHONE]">[BUSINESS PHONE]</a><a href="mailto:[BUSINESSEMAIL]">[BUSINESS EMAIL]</a><p>[BUSINESS HOURS]</p></div></div>
      </div>
      <div class="border-t border-white/10"><div class="section-shell flex flex-col gap-3 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between"><p>&copy; ${new Date().getFullYear()} [CLIENT BUSINESS NAME]. Demonstration website.</p><div class="flex gap-5"><a href="${base}/pages/privacy-policy.html" class="hover:text-gold">Privacy Policy</a><a href="${base}/pages/accessibility.html" class="hover:text-gold">Accessibility</a></div></div></div>
    </footer>
    <button id="back-to-top" class="fixed bottom-5 right-5 z-30 hidden h-12 w-12 items-center justify-center rounded-full bg-gold text-charcoal shadow-lg" aria-label="Back to top"><i data-lucide="arrow-up" class="h-5 w-5"></i></button>`
}

document.body.insertAdjacentHTML('afterbegin', headerMarkup())
document.body.insertAdjacentHTML('beforeend', footerMarkup())

function faqComponent() {
  return {
    open: 0,
    toggle(index) { this.open = this.open === index ? -1 : index }
  }
}
window.faqComponent = faqComponent

Alpine.start()
createIcons({
  icons: {
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    Check,
    ChevronDown,
    Ear,
    HandHeart,
    HeartHandshake,
    House,
    Menu,
    MessageCircle,
    ShieldCheck,
    Sparkles,
    Users,
    X
  }
})

const backToTop = document.querySelector('#back-to-top')
window.addEventListener('scroll', () => {
  if (!backToTop) return
  backToTop.classList.toggle('hidden', window.scrollY < 600)
  backToTop.classList.toggle('flex', window.scrollY >= 600)
})
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
