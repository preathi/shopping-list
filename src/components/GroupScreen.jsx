import React, { useState } from 'react';
import { useLocale } from '../context/LocaleContext';

export default function GroupScreen({ onGroupSet }) {
  const { t, toggleLang } = useLocale();
  const [inviteCode, setInviteCode] = useState('');
  const [familyName, setFamilyName] = useState('');

  const handleCreate = (e) => {
    e.preventDefault();
    if(familyName) {
      const code = familyName.trim().toUpperCase();
      localStorage.setItem('shopping_group', code);
      onGroupSet(code);
    }
  };

  const handleJoin = (e) => {
    e.preventDefault();
    if(inviteCode) {
      localStorage.setItem('shopping_group', inviteCode.toUpperCase());
      onGroupSet(inviteCode.toUpperCase());
    }
  };

  return (
    <div className="page-container fade-in">
      <div className="glass-card">
        <h1 className="header-title">{t('groupGreeting')}</h1>
        <p className="text-subtitle">{t('groupSubtitle')}</p>
        
        <div className="auth-form">
          <form onSubmit={handleCreate} className="auth-form" style={{marginBottom: '24px'}}>
            <input 
              type="text" 
              placeholder={t('familyPlaceholder')} 
              value={familyName} 
              onChange={e => setFamilyName(e.target.value)} 
              required 
            />
            <button type="submit" className="btn btn-primary btn-full">
              {t('createGroupBtn')}
            </button>
          </form>
          
          <div style={{textAlign: 'center', margin: '8px 0', color: 'var(--text-muted)'}}>--- OR ---</div>

          <form onSubmit={handleJoin} className="auth-form">
            <input 
              type="text" 
              placeholder={t('inviteCodeLabel')} 
              value={inviteCode} 
              onChange={e => setInviteCode(e.target.value)} 
              required 
            />
            <button type="submit" className="btn btn-primary btn-full" style={{background: 'var(--success-color)'}}>
              {t('joinBtn')}
            </button>
          </form>
        </div>

        <button className="btn" style={{marginTop: '24px'}} onClick={toggleLang}>
          🌐 {t('switchLang')}
        </button>
      </div>
    </div>
  );
}
