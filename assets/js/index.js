document.addEventListener('DOMContentLoaded', function () {

  // Burger Menu
  // -----------
  const menuBtn = document.querySelector('.js-menu-btn')
  const mobileMenu = document.querySelector('#mobile-menu')

  const openMenu = () => {
    // check if mobile menu is empty ul is empty
    if (mobileMenu.querySelectorAll('li').length === 1) {
      const ulElem = mobileMenu.querySelector('ul')
      const menu = document.querySelector('#menu')
      const menuItems = menu.querySelectorAll('li')
      // copy all <li> elements in the first <ul> element
      // copy the elements and insert them into the ul inside the mobile menu
      menuItems.forEach(item => {
        ulElem.appendChild(item.cloneNode(true))
      })
    }

    mobileMenu.classList.remove('hidden')
    menuBtn.classList.add('tham-active')

    // add event listener in next tick, otherwise it picks up the current click event
    setTimeout(() => {
      document.addEventListener('click', menuClickHandler)
      window.addEventListener('scroll', menuScrollHandler)
    }, 0)
  }

  const closeMenu = () => {
    document.removeEventListener('click', menuClickHandler)
    document.removeEventListener('scroll', menuScrollHandler)
    scrollCount = 0
    mobileMenu.classList.add('hidden')
    menuBtn.classList.remove('tham-active')
  }

  const menuClickHandler = (event) => {
    if (event.target.closest('#mobile-menu') === null) closeMenu()
  }

  let scrollCount = 0
  const menuScrollHandler = (event) => {
    scrollCount += 1
    if (scrollCount > 2) closeMenu()
  }

  menuBtn.addEventListener('click', () => {
    if (mobileMenu.classList.contains('hidden')) {
      openMenu()
    } else {
      closeMenu()
    }
  })

  // Shrinking Header
  // ----------------
  const header = document.querySelector('header')

  let lastScrollY = 0
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY
    if (currentScrollY > lastScrollY) {
      header.classList.add('header-shrink')
    } else {
      header.classList.remove('header-shrink')
    }
    lastScrollY = currentScrollY
  })

  // Contact
  // -------
  // Every `.eml` placeholder becomes a visible email link. The footer has one
  // on every page; its address is also used for the calls to action below.
  const emls = document.querySelectorAll('.eml')
  const mail = `${emls[0].getAttribute('data-x')}@${emls[0].getAttribute('data-y')}`

  emls.forEach(elem => {
    const addr = `${elem.getAttribute('data-x')}@${elem.getAttribute('data-y')}`
    const link = document.createElement('a')
    link.setAttribute('href', `mailto:${addr}`)
    link.textContent = addr
    if (!elem.closest('footer')) link.className = 'underline'
    elem.parentElement.replaceChild(link, elem)
  })

  // Contact calls to action
  // -----------------------
  // Turn every `.js-contact-btn` box and inline `.js-mail` element into an
  // email link. The address is assembled here (not in the markup) to keep it
  // away from harvesters. The subject comes from `data-subject`, or else from
  // the page title.
  const topic = document.title.replace(/^Causable( Training)?(\s*-\s*)?/, '').trim()
  const prefix = document.documentElement.lang === 'de' ? 'Anfrage' : 'Enquiry'
  const defaultSubject = topic ? `${prefix}: ${topic}` : prefix

  document.querySelectorAll('.js-contact-btn, .js-mail').forEach(el => {
    const subject = el.getAttribute('data-subject') || defaultSubject
    const a = document.createElement('a')
    a.className = el.className
    if (el.tagName === 'DIV') a.style.display = 'block'
    a.setAttribute('href', `mailto:${mail}?subject=${encodeURIComponent(subject)}`)
    while (el.firstChild) a.appendChild(el.firstChild)
    el.parentElement.replaceChild(a, el)
  })
})


