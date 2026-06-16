export const CONSTELLATION_NODES = [
  // Programming
  { id: 'Python', category: 'Programming', x: -8, y: 0, z: 0, level: 90 },
  { id: 'JavaScript', category: 'Programming', x: 8, y: 0, z: 0, level: 85 },
  { id: 'C++', category: 'Programming', x: -12, y: -3, z: 2, level: 75 },
  { id: 'C', category: 'Programming', x: -14, y: -5, z: 3, level: 70 },
  { id: 'SQL', category: 'Programming', x: -5, y: -4, z: -2, level: 80 },
  // Web
  { id: 'React', category: 'Web', x: 10, y: 3, z: -2, level: 88 },
  { id: 'Node.js', category: 'Web', x: 12, y: -2, z: 1, level: 80 },
  { id: 'Express', category: 'Web', x: 15, y: -3, z: 2, level: 78 },
  { id: 'FastAPI', category: 'Web', x: -3, y: 3, z: -3, level: 85 },
  { id: 'Socket.io', category: 'Web', x: 14, y: 0, z: 3, level: 70 },
  // AI/ML
  { id: 'XGBoost', category: 'AI', x: -6, y: 5, z: -1, level: 88 },
  { id: 'scikit-learn', category: 'AI', x: -4, y: 4, z: 2, level: 85 },
  { id: 'SHAP', category: 'AI', x: -8, y: 6, z: 1, level: 80 },
  { id: 'Random Forest', category: 'AI', x: -2, y: 6, z: -2, level: 82 },
  { id: 'SMOTE', category: 'AI', x: -10, y: 4, z: -1, level: 78 },
  // Tools
  { id: 'Git', category: 'Tools', x: 5, y: -5, z: -3, level: 90 },
  { id: 'GitHub', category: 'Tools', x: 7, y: -6, z: -2, level: 88 },
  { id: 'AWS', category: 'Tools', x: 0, y: -6, z: -4, level: 65 },
  { id: 'n8n', category: 'Tools', x: 3, y: -7, z: -3, level: 60 },
]

export const CONSTELLATION_EDGES = [
  ['Python', 'scikit-learn'],
  ['Python', 'XGBoost'],
  ['Python', 'FastAPI'],
  ['Python', 'SHAP'],
  ['Python', 'C++'],
  ['Python', 'SQL'],
  ['scikit-learn', 'XGBoost'],
  ['scikit-learn', 'Random Forest'],
  ['scikit-learn', 'SMOTE'],
  ['XGBoost', 'SHAP'],
  ['JavaScript', 'React'],
  ['JavaScript', 'Node.js'],
  ['Node.js', 'Express'],
  ['Node.js', 'Socket.io'],
  ['React', 'Node.js'],
  ['Git', 'GitHub'],
  ['FastAPI', 'React'],
  ['AWS', 'FastAPI'],
  ['C', 'C++'],
]

export const CATEGORY_COLORS = {
  Programming: '#00ffff',
  Web: '#bf5af2',
  AI: '#0a84ff',
  Tools: '#ffffff',
}
