export const getItems = (groupId) => {
  const data = localStorage.getItem(`shopping_list_${groupId}`);
  return data ? JSON.parse(data) : [];
}

export const saveItems = (groupId, items) => {
  localStorage.setItem(`shopping_list_${groupId}`, JSON.stringify(items));
  // Emit custom event for same-tab sync
  window.dispatchEvent(new Event('local-sync'));
}

export const subscribeToItems = (groupId, callback) => {
  // Listen for changes from other tabs
  const handleStorage = (e) => {
    if (e.key === `shopping_list_${groupId}`) {
      callback(e.newValue ? JSON.parse(e.newValue) : []);
    }
  };
  
  // Listen for changes within the same tab
  const handleLocal = () => {
    callback(getItems(groupId));
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener('local-sync', handleLocal);

  // return unsubscribe function
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener('local-sync', handleLocal);
  }
}
