import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Area, CleaningReport } from '../types';

interface DataContextType {
  areas: Area[];
  reports: CleaningReport[];
  addArea: (area: Omit<Area, 'id' | 'createdAt'>) => void;
  deleteArea: (id: string) => void;
  addReport: (report: Omit<CleaningReport, 'id' | 'timestamp'>) => void;
  getAreaById: (id: string) => Area | undefined;
  getReportsByArea: (areaId?: string) => CleaningReport[];
  getReportsByZone: (zone?: string) => CleaningReport[];
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

interface DataProviderProps {
  children: ReactNode;
}

export const DataProvider: React.FC<DataProviderProps> = ({ children }) => {
  const [areas, setAreas] = useState<Area[]>([]);
  const [reports, setReports] = useState<CleaningReport[]>([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedAreas = localStorage.getItem('areas');
    const savedReports = localStorage.getItem('reports');
    
    if (savedAreas) {
      setAreas(JSON.parse(savedAreas).map((area: any) => ({
        ...area,
        createdAt: new Date(area.createdAt)
      })));
    }
    
    if (savedReports) {
      setReports(JSON.parse(savedReports).map((report: any) => ({
        ...report,
        timestamp: new Date(report.timestamp)
      })));
    }
  }, []);

  // Save areas to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('areas', JSON.stringify(areas));
  }, [areas]);

  // Save reports to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('reports', JSON.stringify(reports));
  }, [reports]);

  const addArea = (areaData: Omit<Area, 'id' | 'createdAt'>) => {
    const newArea: Area = {
      ...areaData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    setAreas(prev => [...prev, newArea]);
  };

  const deleteArea = (id: string) => {
    setAreas(prev => prev.filter(area => area.id !== id));
    setReports(prev => prev.filter(report => report.areaId !== id));
  };

  const addReport = (reportData: Omit<CleaningReport, 'id' | 'timestamp'>) => {
    const newReport: CleaningReport = {
      ...reportData,
      id: Date.now().toString(),
      timestamp: new Date(),
    };
    setReports(prev => [...prev, newReport]);
  };

  const getAreaById = (id: string) => {
    return areas.find(area => area.id === id);
  };

  const getReportsByArea = (areaId?: string) => {
    if (!areaId) return reports;
    return reports.filter(report => report.areaId === areaId);
  };

  const getReportsByZone = (zone?: string) => {
    if (!zone) return reports;
    return reports.filter(report => report.zone === zone);
  };

  return (
    <DataContext.Provider value={{
      areas,
      reports,
      addArea,
      deleteArea,
      addReport,
      getAreaById,
      getReportsByArea,
      getReportsByZone,
    }}>
      {children}
    </DataContext.Provider>
  );
};