import React, { useState } from 'react';
import { useLocale } from '../context/LocaleContext';

export default function LoginScreen({ onLogin }) {
  const { t, toggleLang, lang } = useLocale();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(name && phone) {
      const user = { name, phone, id: phone };
      localStorage.setItem('shopping_user', JSON.stringify(user));
      onLogin(user);
    }
  };

  return (
    <div className="page-container fade-in">
      <div className="glass-card">
        <h1 className="header-title">{t('loginGreeting')}</h1>
        <p className="text-subtitle">{t('loginSubtitle')}</p>
        
        <form className="auth-form" onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder={t('nameLabel')} 
            value={name} 
            onChange={e => setName(e.target.value)} 
            required 
          />
          <input 
            type="tel" 
            placeholder={t('phoneLabel')} 
            value={phone} 
            onChange={e => setPhone(e.target.value)} 
            required 
          />
          <button type="submit" className="btn btn-primary btn-full">
            {t('loginBtn')}
          </button>
        </form>

        <button className="btn" style={{marginTop: '20px'}} onClick={toggleLang}>
          🌐 {t('switchLang')}
        </button>
      </div>
    </div>
  );
}
