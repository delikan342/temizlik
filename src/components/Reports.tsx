import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Layout } from './Layout';
import { ArrowLeft, Filter, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const ratingLabels = {
  'very-bad': { label: 'Çok Kötü', color: 'bg-red-500', textColor: 'text-red-700' },
  'bad': { label: 'Kötü', color: 'bg-red-400', textColor: 'text-red-600' },
  'normal': { label: 'Normal', color: 'bg-yellow-500', textColor: 'text-yellow-700' },
  'clean': { label: 'Temiz', color: 'bg-green-400', textColor: 'text-green-600' },
  'very-clean': { label: 'Çok Temiz', color: 'bg-green-500', textColor: 'text-green-700' },
};

export const Reports: React.FC = () => {
  const { reports, areas, getReportsByArea, getReportsByZone } = useData();
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedZone, setSelectedZone] = useState('');

  const zones = Array.from(new Set(areas.map(area => area.zone)));
  
  let filteredReports = reports;
  if (selectedArea) {
    filteredReports = getReportsByArea(selectedArea);
  } else if (selectedZone) {
    filteredReports = getReportsByZone(selectedZone);
  }

  const sortedReports = [...filteredReports].sort((a, b) => 
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <Layout title="Raporlar">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Link 
              to="/admin"
              className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
            >
              <ArrowLeft className="h-5 w-5 mr-1" />
              Geri
            </Link>
            <h2 className="text-2xl font-bold text-gray-900">Temizlik Raporları</h2>
          </div>
          <div className="text-sm text-gray-500">
            Toplam: {sortedReports.length} rapor
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center mb-4">
            <Filter className="h-5 w-5 text-gray-500 mr-2" />
            <h3 className="font-semibold text-gray-900">Filtreler</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bölge
              </label>
              <select
                value={selectedZone}
                onChange={(e) => {
                  setSelectedZone(e.target.value);
                  setSelectedArea('');
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Tüm bölgeler</option>
                {zones.map(zone => (
                  <option key={zone} value={zone}>{zone}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Alan
              </label>
              <select
                value={selectedArea}
                onChange={(e) => {
                  setSelectedArea(e.target.value);
                  setSelectedZone('');
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Tüm alanlar</option>
                {areas.map(area => (
                  <option key={area.id} value={area.id}>
                    {area.name} ({area.zone})
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2 lg:col-span-1 flex items-end">
              <button
                onClick={() => {
                  setSelectedArea('');
                  setSelectedZone('');
                }}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Filtreleri Temizle
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {sortedReports.map((report) => (
            <div key={report.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{report.areaName}</h3>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {report.zone}
                    <Calendar className="h-4 w-4 ml-4 mr-1" />
                    {format(new Date(report.timestamp), 'dd MMMM yyyy HH:mm', { locale: tr })}
                  </div>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white ${ratingLabels[report.rating].color}`}>
                    {ratingLabels[report.rating].label}
                  </span>
                </div>
              </div>
              
              {report.notes && (
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-1">Notlar:</h4>
                  <p className="text-gray-600">{report.notes}</p>
                </div>
              )}
              
              {report.image && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Fotoğraf:</h4>
                  <img 
                    src={report.image} 
                    alt="Rapor fotoğrafı" 
                    className="w-full sm:w-64 h-48 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {sortedReports.length === 0 && (
          <div className="bg-white p-12 rounded-lg shadow-md text-center">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {selectedArea || selectedZone ? 'Bu filtreler için rapor bulunamadı' : 'Henüz rapor yok'}
            </h3>
            <p className="text-gray-500">
              {selectedArea || selectedZone 
                ? 'Farklı filtreler deneyebilirsiniz' 
                : 'QR kodlar tarandığında raporlar burada görünecek'
              }
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};