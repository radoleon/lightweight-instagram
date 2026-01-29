function handleRedirects() {
  const path = location.pathname

  if (path === '/' && !location.search.includes('variant=following')) {
    location.replace('/?variant=following')
    return
  }

  if (path.startsWith('/reels/') || path.endsWith('/reels/') || path === '/explore') {
    location.replace('/?variant=following')
    return
  }
}

function removeElement(object) {
  let target
  
  if (object.single) {
    target = document.querySelector(object.selector)
  }
  else {
    const queried = document.querySelectorAll(object.selector)
    
    if (queried.length !== object.originalCount) {
      return
    }

    target = Array.from(queried).at(object.position)
  }

  for (let i = 0; i < object.parentLevel; i++) {
    target = target?.parentElement
  }

  target && target.remove()
}

function blockNavigationElements() {
  const elements = [
    {
      selector: 'a[href="/reels/"]:not(main[role="main"] a)',
      parentLevel: 3,
      single: true,
    },
    {
      selector: 'a[href="/explore/"]:not(main[role="main"] a)',
      parentLevel: 3,
      single: true,
    },
    {
      selector: 'a[href="#"]:not(main[role="main"] a)',
      parentLevel: 2,
      single: false,
      position: -1,
      originalCount: 5
    }
  ]

  elements.forEach(e => removeElement(e))
}

function blockHomePageElements() {
  const elements = [
    {
      selector: 'main[role="main"] nav:has(a[href^="https://about.instagram.com/"])',
      parentLevel: 4,
      single: true,
    },
    {
      selector: 'main[role="main"] div[role="tablist"]:not(:has(a[role="link"]))',
      parentLevel: 5,
      single: true,
    }
  ]
  
  elements.forEach(e => removeElement(e))
}

function blockProfilePageElements() {
  const elements = [
    {
      selector: 'main[role="main"]:has(a[href$="/saved/"]) header div[role="button"]',
      parentLevel: 0,
      single: false,
      position: 0,
      originalCount: 3
    },
    {
      selector: 'main[role="main"]:has(a[href$="/reels/"]) div[role="tablist"] a[href$="/reels/"]',
      parentLevel: 1,
      single: true,
    }
  ]

  elements.forEach(e => removeElement(e))
}

function blockDirectsPageElements() {
  const elements = [
    {
      selector: 'main[role="main"] div[role="navigation"] div[role="presentation"]:has(img)',
      parentLevel: 2,
      single: true,
    }
  ]

  elements.forEach(e => removeElement(e))
}

function changeStoryArrowsSpacing() {
  const elements = document.querySelectorAll('div[data-pagelet="story_tray"] button')

  elements.forEach(e => {
    const style = getComputedStyle(e)

    if (!Number.isNaN(parseFloat(style.left)) && parseFloat(style.left) === 0) {
      e.style.left = '-50px'
    }

    if (!Number.isNaN(parseFloat(style.right)) && parseFloat(style.right) === 0) {
      e.style.right = '-50px'
    }
  })
}

function blockElements() {
  const path = location.pathname

  if (path === '/') {
    blockHomePageElements()
    changeStoryArrowsSpacing()
  }
  else if (path.startsWith('/direct/')) {
    blockDirectsPageElements()
  }
  else {
    blockProfilePageElements()
  }

  blockNavigationElements()
}

function init() {
  handleRedirects()
  blockElements()
  
  document.documentElement.style.setProperty('overflow-y', 'auto', 'important');
  
  const elements = document.querySelectorAll('body > div:first-of-type > div')
  elements.forEach(e => e.style.opacity = '1')
}

init()

const observer = new MutationObserver(() => {
  handleRedirects();
  blockElements()
})

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: false
});
