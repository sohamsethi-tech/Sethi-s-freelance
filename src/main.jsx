const { createRoot } = ReactDOM;
import App from './App.jsx'

try {
  const rootElement = document.getElementById('root')
  if (rootElement) {
    const root = createRoot(rootElement)
    root.render(React.createElement(App))
  } else {
    document.body.innerHTML = '<h1>Error: Root element not found</h1>'
  }
} catch (error) {
  document.body.innerHTML = '<h1>Error: ' + error.message + '</h1>'
}
