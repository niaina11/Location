import React from "react";
import { DASHBOARD_CARD_DATA } from "./constant";
import { CardComponents } from "../../components/ui/CardComponent";
import ChartComponent from "../../components/ui/ChartComponent";
import BarChartComponent from "../../components/ui/BarChartComponent";


export const HomePage: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Section des cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DASHBOARD_CARD_DATA.map((card) => (
          <CardComponents
            key={card.id}
            title={card.title}
            value={card.value}
            percentage={card.percentage}
            icon={card.icon}
            valueColor={card.valueColor}
            shadowColor={card.shadowColor}
          />
        ))}
      </div>

      {/* Section des graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"> {/* Exemple de layout pour les graphiques */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4 text-gray-700">Graphique des ventes</h2>
          <ChartComponent />
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold mb-4 text-gray-700">Graphique à barres</h2>
          <BarChartComponent />
        </div>
      </div>

      {/* Ajoutez d'autres sections de votre tableau de bord ici */}
    </div>
  );
};