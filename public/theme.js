try {
  document.documentElement.dataset.theme = sessionStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
} catch {
  // The default theme is already set in the HTML.
}
