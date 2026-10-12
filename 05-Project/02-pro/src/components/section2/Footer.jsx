const Footer = () => {
  return (
    <footer className="w-full bg-black text-white px-10 md:px-20 py-16 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <i className="fi fi-rs-webhook text-3xl"></i>
            <h2 className="text-3xl font-serif">DrawKart</h2>
          </div>

          <p className="mt-5 text-gray-400 leading-7">
            AI-powered solutions to help your business
            grow faster and work smarter.
          </p>

          <div className="flex gap-5 mt-6 text-xl cursor-pointer">
            <i className="fi fi-brands-instagram hover:text-gray-400 cursor-pointer"></i>
            <i className="fi fi-brands-linkedin hover:text-gray-400 cursor-pointer"></i>
            <i className="fi fi-brands-facebook hover:text-gray-400 cursor-pointer"></i>
            <i className="fi fi-brands-xing hover:text-gray-400 cursor-pointer"></i>
          </div>
        </div>

        {/* Platform */}
        <div>
          <h3 className="font-semibold text-lg mb-5">Platform</h3>
          <ul className="space-y-3 text-gray-400 cursor-pointer">
            <li>AI Sales</li>
            <li>Automation</li>
            <li>Analytics</li>
            <li>Integrations</li>
          </ul>
        </div>

        {/* Solutions */}
        <div>
          <h3 className="font-semibold text-lg mb-5">Solutions</h3>
          <ul className="space-y-3 text-gray-400 cursor-pointer">
            <li>For Startups</li>
            <li>For Enterprises</li>
            <li>Sales Teams</li>
            <li>Customer Success</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold text-lg mb-5">Company</h3>
          <ul className="space-y-3 text-gray-400 cursor-pointer">
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-14 pt-6 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-400">
        <p>© 2026 DrawKart. All rights reserved.</p>
        <p>Built for the future of sales.</p>
      </div>
    </footer>
  );
};

export default Footer