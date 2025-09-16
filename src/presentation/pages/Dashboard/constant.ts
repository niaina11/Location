// src/presentation/pages/dashboard/constants.ts (Gardez ce fichier avec vos données)
import { ShoppingCart, Users, Truck } from 'lucide-react';

export const DASHBOARD_CARD_DATA = [ // Renommé pour correspondre au nouveau composant
  {
    id: 'cars-sales',
    title: 'Voitures à vendre',
    value: '2.03M',
    percentage: 17, // Exemple de pourcentage
    icon: ShoppingCart,
    valueColor: 'text-orange-500',
    shadowColor: 'shadow-orange-500',
  },
  {
    id: 'drivers-count',
    title: 'Nombre de chauffeurs',
    value: '150',
    percentage: 75,
    icon: Users,
    valueColor: 'text-pink-500',
    shadowColor: 'shadow-pink-500',
  },
  {
    id: 'deliveries-completed',
    title: 'Livraisons terminées',
    value: '80',
    percentage: 60,
    icon: Truck,
    valueColor: 'text-teal-500', // Utilisez 'color' pour la valeur ici
    shadowColor: 'shadow-teal-500',
  },
];