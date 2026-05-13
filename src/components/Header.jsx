import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { auth } from '../firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import AuthModal from './AuthModal'
import { LogOut, User } from 'lucide-react'

const Header = () => {
  const location = useLocation()
  const activePath = location.pathname
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
    })
    return () => unsubscribe()
  }, [])

  const handleSignOut = async () => {
    try {
      await signOut(auth)
    } catch (err) {
      console.error(err)
    }
  }

  const navItems = [
    { path: '/', label: 'HOME' },
    { path: '/services', label: 'SERVICES' },
    { path: '/pricing', label: 'PRICING' },
    { path: '/about', label: 'ABOUT' },
    { path: '/contact', label: 'CONTACT' },
  ]

  return (
    <>
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full sticky top-0 bg-river-bg/80 backdrop-blur-md z-50"
      >
        <Link 
          to="/"
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="bg-river-dark p-2.5 rounded-xl shadow-lg shadow-river-dark/20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 12C4 12 7 8 12 8C17 8 20 12 20 12C20 12 17 16 12 16C7 16 4 12 4 12Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 12H4M20 12H21M12 3V4M12 20V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-2xl font-serif font-bold text-river-dark italic tracking-tight">Rico Haw's</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-10 text-[11px] font-black tracking-[0.2em] text-gray-500">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`hover:text-river-dark transition-all relative group ${activePath === item.path ? 'text-river-dark' : ''}`}
            >
              {item.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-river-dark transition-all ${activePath === item.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-river-dark font-black tracking-tight text-[10px] uppercase leading-none mb-1">
                  {user.displayName || 'Guest'}
                </p>
                <p className="text-river-gold font-bold tracking-widest text-[8px] uppercase">Member</p>
              </div>
              <button 
                onClick={handleSignOut}
                className="w-10 h-10 bg-river-dark rounded-full flex items-center justify-center text-white hover:bg-river-gold transition-colors shadow-lg"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <motion.button 
              onClick={() => setIsAuthModalOpen(true)}
              whileHover={{ scale: 1.02, backgroundColor: "#2A463D" }}
              whileTap={{ scale: 0.98 }}
              className="bg-river-dark text-white px-10 py-3.5 rounded-full font-black tracking-[0.15em] text-[11px] shadow-xl shadow-river-dark/20 transition-colors inline-block"
            >
              JOIN US
            </motion.button>
          )}
        </div>
      </motion.header>

      <AnimatePresence>
        {isAuthModalOpen && (
          <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}

export default Header
