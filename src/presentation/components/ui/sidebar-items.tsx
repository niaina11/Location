// src/components/layout/sidebar/sidebar-items.tsx

import { cn } from "../../../shared/utils"
import { useLocation, Link } from 'react-router-dom'; // <-- Importez de react-router-dom
import React from 'react'; // Assurez-vous d'importer React

interface SidebarItemProps {
  icon: React.ElementType
  label: string
  isCollapsed: boolean
  slug: string // Ce sera le chemin de la route (ex: '/dashboard', '/voiture')
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  icon: Icon,
  label,
  isCollapsed,
  slug,
}) => {
  const location = useLocation(); // Hook pour obtenir l'objet location actuel
  // Utilisez location.pathname pour comparer avec le slug
  const isActive = location.pathname === slug;

  return (
    <Link // <-- Utilisez le composant Link de React Router ici
      to={slug}
      className={cn(
        'group flex items-center rounded px-4 py-2 text-sm transition',
        isActive
          ? 'bg-white text-gray-900'
          : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600',
      )}
    >
      <Icon
        className={cn(
          'size-4 flex-shrink-0 transition-colors',
          isActive ? 'text-gray-800' : 'text-gray-400 group-hover:text-indigo-600',
        )}
      />
      <span
        className={cn(
          'ml-4 font-medium transition-opacity duration-200',
          isCollapsed && 'hidden opacity-0',
        )}
      >
        {label}
      </span>
    </Link>
  )
}

export default SidebarItem;