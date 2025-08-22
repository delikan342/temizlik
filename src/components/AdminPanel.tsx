import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Plus, Trash2, QrCode, Download, FileText } from 'lucide-react';
import { Layout } from './Layout';
import QRCode from 'qrcode';
import { Link } from 'react-router-dom';

export const AdminPanel: React.FC = () => {
  const { areas, addArea, deleteArea } = useData();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newArea, setNewArea] = useState({ name: '', zone: '' });

  const handleAddArea = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newArea.name.trim() && newArea.zone.trim()) {
      const qrData = `${window.location.origin}/report?area=${Date.now()}`;
      const qrCode = await QRCode.toDataURL(qrData);
      
      addArea({
        name: newArea.name,
        zone: newArea.zone,
        qrCode,
      });
      
      setNewArea({ name: '', zone: '' });
      setShowAddForm(false);
    }
  };

  const downloadQR = (qrCode: string, areaName: string) => {
    const link = document.createElement('a');
    link.download = `QR_${areaName.replace(/\s+/g, '_')}.png`;
    link.href = qrCode;
    link.click();
  };

  return (
    <Layout title="Admin Paneli">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-2xl font-bold text-gray-900">Alan Yönetimi</h2>
          <div className="flex gap-3">
            <Link
              to="/admin/reports"
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <FileText className="h-4 w-4 mr-2" />
              Raporları Görüntüle
            </Link>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Alan Ekle
            </button>
          </div>
        </div>

        {showAddForm && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold mb-4">Yeni Alan Ekle</h3>
            <form onSubmit={handleAddArea} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Alan Adı
                  </label>
                  <input
                    type="text"
                    value={newArea.name}
                    onChange={(e) => setNewArea({ ...newArea, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="ör. Tuvalet 1"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Bölge
                  </label>
                  <input
                    type="text"
                    value={newArea.zone}
                    onChange={(e) => setNewArea({ ...newArea, zone: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="ör. 1. Kat"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Kaydet
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  İptal
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Alan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bölge
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    QR Kod
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    İşlemler
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {areas.map((area) => (
                  <tr key={area.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{area.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{area.zone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img src={area.qrCode} alt="QR Code" className="h-16 w-16" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => downloadQR(area.qrCode, area.name)}
                          className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                        >
                          <Download className="h-4 w-4 mr-1" />
                          İndir
                        </button>
                        <button
                          onClick={() => deleteArea(area.id)}
                          className="flex items-center px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Sil
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {areas.length === 0 && (
            <div className="text-center py-12">
              <QrCode className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz alan eklenmemiş</h3>
              <p className="text-gray-500">Başlamak için ilk alanınızı ekleyin</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};