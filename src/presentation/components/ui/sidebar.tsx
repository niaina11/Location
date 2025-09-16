// src/components/layout/sidebar/collapsible-sidebar.tsx (ou votre chemin réel pour CollapsibleSidebar)

'use client'
import { Car, ChevronLeft, Handshake, LayoutDashboard, LogOut, Settings, Users } from 'lucide-react'
import React, { useState } from 'react'
import { cn } from '../../../shared/utils'
import SidebarItem from './sidebar-items'

interface CollapsibleSidebarProps { // Renommage pour éviter la confusion avec SidebarItemProps
  className?: string
}

const CollapsibleSidebar: React.FC<CollapsibleSidebarProps> = ({ }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const toggleSidebar = () => {
    setIsCollapsed((prev) => !prev)
  }

  // Suppression de la propriété 'active' car SidebarItem la gère maintenant
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', slug: '/dashboard' },
    { icon: Car, label: 'Voitures', slug: '/voiture' },
    { icon: Handshake, label: 'Location', slug: '/' }, // Assurez-vous que votre page d'accueil est bien '/'
    { icon: Users, label: 'Clients', slug: '/user' },
  ]

  // Suppression de la propriété 'active'
  const userActions = [
    { icon: Settings, label: 'Settings', slug: '/settings' },
    { icon: LogOut, label: 'Logout', slug: '/logout' },
  ]

  return (
    <aside
      className={cn(
        'flex h-screen flex-col border-r border-r-[#EBEDEE] bg-[#ecf1ef] fixed top-0 left-0 z-50 transition-all duration-300',
        isCollapsed ? 'w-20' : 'w-60',
      )}
    >
      {/* Header */}
      <div className="relative border-b border-b-[#EBEDEE] px-4 py-3">
        <div className="flex items-center space-x-3">
          <img
            src="https://plus.unsplash.com/premium_photo-1661962960694-0b4ed303744f?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="App Name Logo"
            className="size-6 rounded-full"
          />
          <span
            className={cn(
              'text-lg font-bold text-gray-800 transition-opacity duration-200',
              isCollapsed && 'hidden opacity-0',
            )}
          >
            Flexy UI
          </span>
        </div>
        <button
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
          className="absolute top-4 -right-3 cursor-pointer rounded-full border border-[#EBEDEE] bg-white p-1 text-gray-600 hover:bg-[#EBEDEE]"
        >
          <ChevronLeft
            className={cn('h-4 w-4 transition-transform duration-200', isCollapsed && 'rotate-180')}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-2 flex-1">
        <ul className="space-y-2 px-2">
          {menuItems.map((item, idx) => (
            // Passez simplement l'objet item qui contient maintenant icon, label, slug
            <li key={idx}>
              <SidebarItem {...item} isCollapsed={isCollapsed} />
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer/User Section */}
      <div className="mt-auto border-t border-t-[#7d7f8069]">
        {/* User Actions */}
        <div className="px-2 py-2">
          {userActions.map((item, idx) => (
            // Idem ici
            <SidebarItem key={idx} {...item} isCollapsed={isCollapsed} />
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-t-[#a3a6a89a] px-4 py-3">
          <span
            className={cn(
              'text-xs text-gray-700 font-semibold transition-opacity duration-200',
              isCollapsed && 'hidden opacity-0',
            )}
          >
            © 2025 Niaina R
          </span>
        </div>
      </div>
    </aside>
  )
}

export default CollapsibleSidebar