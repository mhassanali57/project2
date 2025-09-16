'use client'

// rafce
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="w-48 bg-white shadow-lg min-h-screen p-4 flex flex-col space-y-4">
      <Link
        href="/"
        className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-center"
      >
        Home
      </Link>
      <Link
        href="/about"
        className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-center"
      >
        About
      </Link>
      <Link
        href="/contact"
        className="block px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-center"
      >
        Contact
      </Link>
    </nav>
  )
}

export default Navbar
