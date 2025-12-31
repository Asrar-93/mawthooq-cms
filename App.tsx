
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ContractList from './components/ContractList';
import ContractRegistration from './components/ContractRegistration';
import Reports from './components/Reports';
import SystemDocs from './components/SystemDocs';
import { Contract, ContractStatus, UserRole } from './types';
import { MOCK_CONTRACTS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [contracts, setContracts] = useState<Contract[]>(MOCK_CONTRACTS);
  const [userRole] = useState<UserRole>(UserRole.ADMIN_HR);

  const addContract = (newContract: Contract) => {
    setContracts(prev => [newContract, ...prev]);
    setActiveTab('contracts');
  };

  const deleteContract = (id: string) => {
    setContracts(prev => prev.filter(c => c.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard contracts={contracts} />;
      case 'contracts':
        return <ContractList contracts={contracts} onDelete={deleteContract} />;
      case 'upload':
        return <ContractRegistration onSave={addContract} />;
      case 'reports':
        return <Reports contracts={contracts} />;
      case 'docs':
        return <SystemDocs />;
      default:
        return <Dashboard contracts={contracts} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans" dir="rtl">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header activeTab={activeTab} userRole={userRole} />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
