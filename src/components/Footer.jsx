const Footer = () => {
  return (
    <footer id="contact" className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-12 mt-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Imaya Varsha</h3>
            <p className="text-pink-100 mb-2">Researcher | Maternal Health & Community Development Leader</p>
            <p className="text-pink-100">Coder | Artist</p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/passion-projects" className="text-pink-100 hover:text-white transition-colors">Passion Projects</a></li>
              <li><a href="/internship" className="text-pink-100 hover:text-white transition-colors">Internships</a></li>
              <li><a href="/community-service" className="text-pink-100 hover:text-white transition-colors">Community Service</a></li>
              <li><a href="/photo-gallery" className="text-pink-100 hover:text-white transition-colors">Photo Gallery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <p className="text-pink-100 mb-2">Email: imaya.varsha@example.com</p>
            <p className="text-pink-100 mb-2">LinkedIn: linkedin.com/in/imayavarsha</p>
            <p className="text-pink-100">Instagram: @s_screations101</p>
          </div>
        </div>
        
        <div className="border-t border-pink-400 pt-8 text-center">
          <p className="text-pink-100">&copy; 2024 Imaya Varsha. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
