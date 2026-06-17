'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AttendanceSession, AttendanceRecord, Student } from '@/types';
import { getInitialData, saveSessions, saveRecords, students as initialStudents } from '@/lib/mockData';

interface DataContextType {
  sessions: AttendanceSession[];
  records: AttendanceRecord[];
  students: Student[];
  updateSession: (sessionId: string, updates: Partial<AttendanceSession>) => void;
  addRecords: (newRecords: AttendanceRecord[]) => void;
  getRecordsForSession: (sessionId: string) => AttendanceRecord[];
  isLoading: boolean;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<AttendanceSession[]>([]);
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data from localStorage or defaults
  useEffect(() => {
    const initData = () => {
      const { sessions: storedSessions, records: storedRecords } = getInitialData();
      setSessions(storedSessions);
      setRecords(storedRecords);
      setIsLoading(false);
    };

    initData();
  }, []);

  const updateSession = useCallback((sessionId: string, updates: Partial<AttendanceSession>) => {
    setSessions((prevSessions) => {
      const updatedSessions = prevSessions.map((session) =>
        session.id === sessionId
          ? { ...session, ...updates, updatedAt: new Date().toISOString().split('T')[0] }
          : session
      );
      saveSessions(updatedSessions);
      return updatedSessions;
    });
  }, []);

  const addRecords = useCallback((newRecords: AttendanceRecord[]) => {
    setRecords((prevRecords) => {
      // Remove existing records for the same session if any
      const sessionId = newRecords[0]?.sessionId;
      const filteredRecords = sessionId
        ? prevRecords.filter((r) => r.sessionId !== sessionId)
        : prevRecords;

      const updatedRecords = [...filteredRecords, ...newRecords];
      saveRecords(updatedRecords);
      return updatedRecords;
    });
  }, []);

  const getRecordsForSession = useCallback(
    (sessionId: string) => {
      return records.filter((record) => record.sessionId === sessionId);
    },
    [records]
  );

  const value: DataContextType = {
    sessions,
    records,
    students: initialStudents,
    updateSession,
    addRecords,
    getRecordsForSession,
    isLoading,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
