try {
  if (localStorage.getItem('luis-portfolio-theme') === 'light') {
    document.documentElement.dataset.theme = 'light';
    document.querySelector('meta[name="theme-color"]').content = '#f4f3ec';
  }
} catch {
  // Use the site's default when storage is unavailable.
}
