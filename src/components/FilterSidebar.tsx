"use client";

import { useState } from "react";
import { X, Filter, Search } from "lucide-react";

export interface FilterState {
  keyword: string;
  location: string;
  minPrice: string;
  maxPrice: string;
  type: string;
  category: string;
  minCeilingHeight: string;
  truckAccess: boolean;
  freightElevator: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  onClearFilters: () => void;
  locations: string[];
  isOpen: boolean;
  onClose: () => void;
}

export default function FilterSidebar({
  filters,
  onFilterChange,
  onClearFilters,
  locations,
  isOpen,
  onClose,
}: FilterSidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-[300px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:z-0 lg:shadow-none lg:h-auto lg:block overflow-y-auto lg:overflow-visible p-6
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <h2 className="text-xl font-bold text-gray-900">Filtrele</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="space-y-8">
          {/* Keyword Search */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Kelime İle Ara
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Örn: Deniz manzaralı..."
                value={filters.keyword}
                onChange={(e) => onFilterChange("keyword", e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all font-medium text-gray-700"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" />
            </div>
          </div>

          {/* Location */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Konum
            </label>
            <select
              value={filters.location}
              onChange={(e) => onFilterChange("location", e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all font-medium text-gray-700 cursor-pointer appearance-none"
            >
              <option value="">Tüm Konumlar</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Fiyat Aralığı (TL)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={filters.minPrice}
                onChange={(e) => onFilterChange("minPrice", e.target.value)}
                className="w-1/2 px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all font-medium text-gray-700 text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                value={filters.maxPrice}
                onChange={(e) => onFilterChange("maxPrice", e.target.value)}
                className="w-1/2 px-3 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all font-medium text-gray-700 text-sm"
              />
            </div>
          </div>

          {/* Type */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              İlan Tipi
            </label>
            <div className="flex flex-col gap-2">
              {["Tümü", "Satılık", "Kiralık"].map((type) => (
                <label
                  key={type}
                  className="flex items-center cursor-pointer group"
                >
                  <div className="relative flex items-center">
                    <input
                      type="radio"
                      name="type"
                      className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-red-600 checked:bg-red-600 transition-all"
                      checked={filters.type === (type === "Tümü" ? "" : type)}
                      onChange={() =>
                        onFilterChange("type", type === "Tümü" ? "" : type)
                      }
                    />
                    <div className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-white transform scale-0 peer-checked:scale-100 transition-transform"></div>
                  </div>
                  <span className="ml-3 text-gray-600 font-medium group-hover:text-red-600 transition-colors">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Category */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Kategori
            </label>
            <select
              value={filters.category}
              onChange={(e) => onFilterChange("category", e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all font-medium text-gray-700 cursor-pointer appearance-none"
            >
              <option value="">Tümü</option>
              {["Ada Dükkanı", "Plaza Katı", "Depo", "Komple Bina"].map(
                (cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ),
              )}
            </select>
          </div>

          {/* Min Ceiling Height */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-900 uppercase tracking-wider">
              Min. Tavan Yüksekliği (m)
            </label>
            <input
              type="number"
              placeholder="Örn: 4"
              value={filters.minCeilingHeight}
              onChange={(e) =>
                onFilterChange("minCeilingHeight", e.target.value)
              }
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-red-600 focus:ring-4 focus:ring-red-50 transition-all font-medium text-gray-700"
            />
          </div>

          {/* Features Checkboxes */}
          <div className="space-y-4 pt-2">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.truckAccess}
                onChange={(e) =>
                  onFilterChange("truckAccess", e.target.checked)
                }
                className="w-5 h-5 text-red-600 rounded border-gray-300 focus:ring-red-500"
              />
              <span className="text-gray-700 font-medium select-none">
                Tır/Kamyon Yanaşabilir
              </span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.freightElevator}
                onChange={(e) =>
                  onFilterChange("freightElevator", e.target.checked)
                }
                className="w-5 h-5 text-red-600 rounded border-gray-300 focus:ring-red-500"
              />
              <span className="text-gray-700 font-medium select-none">
                Yük Asansörü Var
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 space-y-3">
            <button
              onClick={onClose}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-red-200 transition-all transform active:scale-95 flex items-center justify-center lg:hidden"
            >
              Uygula
            </button>
            <button
              onClick={onClearFilters}
              className="w-full bg-white border border-gray-200 hover:bg-gray-50 text-gray-500 font-bold py-3.5 rounded-xl transition-all flex items-center justify-center hover:text-red-600"
            >
              Filtreleri Temizle
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
