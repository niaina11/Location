// src/presentation/pages/Car/CarList.tsx

import { Edit2Icon, ShoppingCart } from "lucide-react";
import React, { useState } from "react"; // Importe useState
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAdd } from '@fortawesome/free-solid-svg-icons';
import SideModal from "./CarModalForm";
import Formulaire from "./FormCar";

export const CarList: React.FC = () => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false); // État pour la modale d'ajout

    const handleOpenAddModal = () => setIsAddModalOpen(true);
    const handleCloseAddModal = () => setIsAddModalOpen(false);

    // Cette fonction serait appelée lorsque une voiture est ajoutée avec succès depuis un formulaire.
    // Pour l'instant, elle ferme simplement la modale et affiche un message.
    const handleSimulatedAdd = () => {
        console.log("Voiture simulée ajoutée. Vous rechargeriez généralement votre liste de voitures ici.");
        handleCloseAddModal(); // Ferme la modale après le succès simulé
    };

    return (
        <div className="container mx-auto">
            <div className="flex">
                <div className="flex-1 text-left p-2">
                    <button
                        className="rounded-2xl bg-gray-700 px-2 py-2 text-white font-semibold flex items-center"
                        onClick={handleOpenAddModal} // Ouvre la modale au clic
                    >
                        <FontAwesomeIcon icon={faAdd} color="white" className="px-1" /> Ajout de nouvelle voiture
                    </button>
                </div>
                <div className="flex p-2">
                    <input type="text" placeholder="Recherche" className="border-gray-500 border-2 rounded-2xl px-2" />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                {/* Vos blocs de voiture existants - j'en ai gardé quelques-uns comme exemples */}
                <div className="rounded-xl bg-gray-200">
                    <div className="flex p-2 items-center justify-between relative">
                        <div className="text-lg font-semibold text-gray-800 text-left flex-1">
                            <p>Starex</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <ShoppingCart size={20} color="green" />
                        </button>
                    </div>
                    <div className="overflow-hidden transform transition-transform duration-300 hover:scale-3d ">
                        <img src="/images/1504936.jpg" className="object-cover w-full h-40" alt="Voiture" />
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#0a3749] text-xs text-left flex-1 font-bold font-serif">
                            <p>TOYOTA</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <Edit2Icon size={20} color="green" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#393a3afb] text-xs text-left flex-1 font-bold font-serif">
                            <p>Diesel 120 litres, 9 places</p>
                        </div>
                        <div className="flex mx-auto px-auto text-xs font-bold font-serif text-[#132424fb]">
                            <p>20000 ar</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl bg-gray-200">
                    <div className="flex p-2 items-center justify-between relative">
                        <div className="text-lg font-semibold text-gray-800 text-left flex-1">
                            <p>Starex</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <ShoppingCart size={20} color="green" />
                        </button>
                    </div>
                    <div className="overflow-hidden transform transition-transform duration-300 hover:scale-105 ">
                        <img src="/images/v4.jpg" className="object-cover w-full h-40" alt="Voiture" />
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#0a3749] text-xs text-left flex-1 font-bold font-serif">
                            <p>TOYOTA</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <Edit2Icon size={20} color="green" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#393a3afb] text-xs text-left flex-1 font-bold font-serif">
                            <p>Diesel 120 litres, 9 places</p>
                        </div>
                        <div className="flex mx-auto px-auto text-xs font-bold font-serif text-[#132424fb]">
                            <p>20000 ar</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl bg-gray-200">
                    <div className="flex p-2 items-center justify-between relative">
                        <div className="text-lg font-semibold text-gray-800 text-left flex-1">
                            <p>Starex</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <ShoppingCart size={20} color="green" />
                        </button>
                    </div>
                    <div className="overflow-hidden transform transition-transform duration-300 hover:scale-105 ">
                        <img src="/images/v1.jpg" className="object-cover w-full h-40" alt="Voiture" />
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#0a3749] text-xs text-left flex-1 font-bold font-serif">
                            <p>TOYOTA</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <Edit2Icon size={20} color="green" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#393a3afb] text-xs text-left flex-1 font-bold font-serif">
                            <p>Diesel 120 litres, 9 places</p>
                        </div>
                        <div className="flex mx-auto px-auto text-xs font-bold font-serif text-[#132424fb]">
                            <p>20000 ar</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl bg-gray-200">
                    <div className="flex p-2 items-center justify-between relative">
                        <div className="text-lg font-semibold text-gray-800 text-left flex-1">
                            <p>Starex</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <ShoppingCart size={20} color="green" />
                        </button>
                    </div>
                    <div className="overflow-hidden transform transition-transform duration-300 hover:scale-105 ">
                        <img src="/images/v5.jpg" className="object-cover w-full h-40" alt="Voiture" />
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#0a3749] text-xs text-left flex-1 font-bold font-serif">
                            <p>TOYOTA</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <Edit2Icon size={20} color="green" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#393a3afb] text-xs text-left flex-1 font-bold font-serif">
                            <p>Diesel 120 litres, 9 places</p>
                        </div>
                        <div className="flex mx-auto px-auto text-xs font-bold font-serif text-[#132424fb]">
                            <p>20000 ar</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl bg-gray-200">
                    <div className="flex p-2 items-center justify-between relative">
                        <div className="text-lg font-semibold text-gray-800 text-left flex-1">
                            <p>Starex</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <ShoppingCart size={20} color="green" />
                        </button>
                    </div>
                    <div className="overflow-hidden transform transition-transform duration-300 hover:scale-105 ">
                        <img src="/images/v3.jpg" className="object-cover w-full h-40" alt="Voiture" />
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#0a3749] text-xs text-left flex-1 font-bold font-serif">
                            <p>TOYOTA</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <Edit2Icon size={20} color="blue" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#393a3afb] text-xs text-left flex-1 font-bold font-serif">
                            <p>Diesel 120 litres, 9 places</p>
                        </div>
                        <div className="flex mx-auto px-auto text-xs font-bold font-serif text-[#132424fb]">
                            <p>20000 ar</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl bg-gray-200">
                    <div className="flex p-2 items-center justify-between relative">
                        <div className="text-lg font-semibold text-gray-800 text-left flex-1">
                            <p>Starex</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <ShoppingCart size={20} color="green" />
                        </button>
                    </div>
                    <div className="overflow-hidden transform transition-transform duration-300 hover:scale-105 ">
                        <img src="/images/v6.jpg" className="object-cover w-full h-40" alt="Voiture" />
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#0a3749] text-xs text-left flex-1 font-bold font-serif">
                            <p>TOYOTA</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <Edit2Icon size={20} color="green" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#393a3afb] text-xs text-left flex-1 font-bold font-serif">
                            <p>Diesel 120 litres, 9 places</p>
                        </div>
                        <div className="flex mx-auto px-auto text-xs font-bold font-serif text-[#132424fb]">
                            <p>20000 ar</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl bg-gray-200">
                    <div className="flex p-2 items-center justify-between relative">
                        <div className="text-lg font-semibold text-gray-800 text-left flex-1">
                            <p>Starex</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <ShoppingCart size={20} color="green" />
                        </button>
                    </div>
                    <div className="overflow-hidden transform transition-transform duration-300 hover:scale-105 ">
                        <img src="/images/voiture.jpg" className="object-cover w-full h-40" alt="Voiture" />
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#0a3749] text-xs text-left flex-1 font-bold font-serif">
                            <p>TOYOTA</p>
                        </div>
                        <button type="submit" className="flex mx-auto px-auto cursor-pointer">
                            <Edit2Icon size={20} color="green" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between relative p-2">
                        <div className="text-[#393a3afb] text-xs text-left flex-1 font-bold font-serif">
                            <p>Diesel 120 litres, 9 places</p>
                        </div>
                        <div className="flex mx-auto px-auto text-xs font-bold font-serif text-[#132424fb]">
                            <p>20000 ar</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Le composant SideModal */}
            <SideModal
                isOpen={isAddModalOpen}
                onClose={handleCloseAddModal}
                title="Ajouter une Nouvelle Voiture"
            >
                <Formulaire/>
            </SideModal>
        </div>
    );
};