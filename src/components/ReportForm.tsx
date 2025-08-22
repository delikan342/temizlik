import React, { useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { CheckCircle, Camera, MessageSquare } from 'lucide-react';

const ratingOptions = [
  { value: 'very-bad', label: 'Çok Kötü', color: 'bg-red-500', emoji: '😰' },
  { value: 'bad', label: 'Kötü', color: 'bg-red-400', emoji: '😞' },
  { value: 'normal', label: 'Normal', color: 'bg-yellow-500', emoji: '😐' },
  { value: 'clean', label: 'Temiz', color: 'bg-green-400', emoji: '😊' },
  { value: 'very-clean', label: 'Çok Temiz', color: 'bg-green-500', emoji: '🤩' },
] as const;

export const ReportForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addReport, areas } = useData();
  
  const areaId = searchParams.get('area');
  const area = areas.find(a => a.qrCode.includes(areaId || ''));
  
  const [rating, setRating] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [image, setImage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || !area) return;

    setIsSubmitting(true);
    
    addReport({
      areaId: area.id,
      areaName: area.name,
      zone: area.zone,
      rating: rating as any,
      notes,
      image: image || undefined,
    });

    setShowSuccess(true);
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (!area) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Alan Bulunamadı</h2>
          <p className="text-gray-600">Bu QR kod geçersiz veya silinmiş olabilir.</p>
        </div>
      </div>
    );
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Başarılı!</h2>
          <p className="text-gray-600">Raporunuz kaydedildi. Teşekkürler!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-md mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900 text-center">Temizlik Raporu</h1>
          <div className="mt-2 text-center">
            <span className="text-lg font-medium text-blue-600">{area.name}</span>
            <span className="text-sm text-gray-500 ml-2">({area.zone})</span>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <MessageSquare className="h-5 w-5 mr-2 text-blue-600" />
              Temizlik Durumu
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {ratingOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setRating(option.value)}
                  className={`flex items-center p-4 rounded-lg border-2 transition-all ${
                    rating === option.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <span className="text-2xl mr-3">{option.emoji}</span>
                  <span className="font-medium text-gray-900">{option.label}</span>
                  {rating === option.value && (
                    <CheckCircle className="h-5 w-5 text-blue-600 ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Notlar (Opsiyonel)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Varsa ek notlarınızı buraya yazın..."
            />
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
              <Camera className="h-4 w-4 mr-2" />
              Fotoğraf (Opsiyonel)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {image && (
              <div className="mt-4">
                <img src={image} alt="Uploaded" className="w-full h-48 object-cover rounded-lg" />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={!rating || isSubmitting}
            className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-colors ${
              rating && !isSubmitting
                ? 'bg-blue-600 hover:bg-blue-700'
                : 'bg-gray-400 cursor-not-allowed'
            }`}
          >
            {isSubmitting ? 'Kaydediliyor...' : 'Raporu Kaydet'}
          </button>
        </form>
      </div>
    </div>
  );
};