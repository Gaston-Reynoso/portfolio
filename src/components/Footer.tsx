import "./Footer.css"

function Footer() {
  return (
    <footer className="footer">
      <p className="container">Gastón Reynoso · {new Date().getFullYear()}</p>
    </footer>
  )
}

export default Footer
