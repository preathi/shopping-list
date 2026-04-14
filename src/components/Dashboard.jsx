import React, { useState, useEffect } from 'react';
import { useLocale } from '../context/LocaleContext';
import { Trash2, LogOut, Check } from 'lucide-react';
import { getItems, saveItems, subscribeToItems } from '../services/dataService';
import { v4 as uuidv4 } from 'uuid';

export default function Dashboard({ user, groupId, onLogout }) {
  const { t, toggleLang } = useLocale();
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState('');
  const [itemQty, setItemQty] = useState('');

  useEffect(() => {
    // Initial fetch
    setItems(getItems(groupId));
    
    // Subscribe to real-time mock updates
    const unsubscribe = subscribeToItems(groupId, (newItems) => {
      setItems(newItems);
    });

    return () => unsubscribe();
  }, [groupId]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!itemName) return;
    
    const newItem = {
      id: uuidv4(),
      name: itemName,
      qty: itemQty,
      addedBy: user.name,
      bought: false,
      createdAt: Date.now()
    };
    
    const newItems = [newItem, ...items];
    setItems(newItems);
    saveItems(groupId, newItems);
    
    setItemName('');
    setItemQty('');
  };

  const handleToggle = (id) => {
    const newItems = items.map(item => 
      item.id === id ? { ...item, bought: !item.bought } : item
    );
    // Sort to keep pending on top visually or just update
    setItems(newItems);
    saveItems(groupId, newItems);
  };

  const handleDelete = (id) => {
    const newItems = items.filter(item => item.id !== id);
    setItems(newItems);
    saveItems(groupId, newItems);
  };

  const pendingItems = items.filter(i => !i.bought);
  const boughtItems = items.filter(i => i.bought);

  return (
    <div className="page-container fade-in">
      
      <div className="share-code-box">
        <span style={{fontSize:'0.6em', color:'var(--text-muted)'}}>{t('shareCode')}</span><br/>
        {groupId}
      </div>

      <div className="header-bar">
        <h2 style={{margin:0, color:'var(--primary-color)'}}>{t('appTitle')}</h2>
        <div>
          <button className="btn" onClick={toggleLang} style={{marginRight: '8px'}}>
            🌐
          </button>
          <button className="btn" onClick={onLogout} title={t('logout')}>
            <LogOut size={16} />
          </button>
        </div>
      </div>

      <form className="add-item-bar" onSubmit={handleAdd}>
        <input 
          type="text" 
          placeholder={t('itemPlaceholder')} 
          value={itemName} 
          onChange={e => setItemName(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder={t('qtyPlaceholder')} 
          value={itemQty} 
          onChange={e => setItemQty(e.target.value)} 
        />
        <button type="submit" className="btn btn-primary">
          +
        </button>
      </form>

      <div className="list-section">
        {items.length === 0 && (
          <div style={{textAlign: 'center', marginTop: '40px', color: 'var(--text-muted)'}}>
            {t('emptyList')}
          </div>
        )}

        {pendingItems.length > 0 && <div className="section-label">{t('pendingStr')}</div>}
        {pendingItems.map(item => (
          <div key={item.id} className="item-row fade-in">
            <div className="checkbox-circle" onClick={() => handleToggle(item.id)}></div>
            <div className="item-info">
              <span className="item-name">{item.name}</span>
              <span className="item-meta">{item.qty && `${item.qty} • `}{t('addedBy')} {item.addedBy}</span>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(item.id)}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        {boughtItems.length > 0 && <div className="section-label" style={{marginTop: '20px'}}>{t('boughtStr')}</div>}
        {boughtItems.map(item => (
          <div key={item.id} className="item-row bought fade-in">
            <div className="checkbox-circle" onClick={() => handleToggle(item.id)}>
              <Check size={14} />
            </div>
            <div className="item-info">
              <span className="item-name">{item.name}</span>
              <span className="item-meta">{item.qty && `${item.qty} • `}{t('addedBy')} {item.addedBy}</span>
            </div>
            <button className="delete-btn" onClick={() => handleDelete(item.id)}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
