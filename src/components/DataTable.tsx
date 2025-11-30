import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface DataTableProps {
  title: string;
  data: any[];
  columns: string[];
  onAdd: () => void;
  onEdit: (item: any) => void;
  onDelete: (item: any) => void;
}

const DataTable: React.FC<DataTableProps> = ({ title, data, columns, onAdd, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = data.filter((item) =>
    Object.values(item).some((val) =>
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const getColumnLabel = (col: string) => {
    const labels: { [key: string]: string } = {
      name: 'Nom',
      genre: 'Genre',
      players: 'Joueurs',
      game: 'Jeu',
      wins: 'Victoires',
      losses: 'Défaites',
      team: 'Équipe',
      kills: 'Éliminations',
      deaths: 'Morts',
      assists: 'Assists',
      team1: 'Équipe 1',
      team2: 'Équipe 2',
      score1: 'Score 1',
      score2: 'Score 2',
      date: 'Date',
      status: 'Statut',
    };
    return labels[col] || col;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <div className="flex gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 md:flex-none px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAdd}
            className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow whitespace-nowrap"
          >
            + Ajouter
          </motion.button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/20">
              {columns.map((col) => (
                <th
                  key={col}
                  className="text-left py-3 px-4 text-purple-200 font-semibold text-sm"
                >
                  {getColumnLabel(col)}
                </th>
              ))}
              <th className="text-right py-3 px-4 text-purple-200 font-semibold text-sm">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {filteredData.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                  className="border-b border-white/10"
                >
                  {columns.map((col) => (
                    <td key={col} className="py-4 px-4 text-white text-sm">
                      {col === 'image' || col === 'logo' || col === 'avatar' ? (
                        <img
                          src={item[col]}
                          alt={item.name || item.team || item.team1}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : (
                        String(item[col])
                      )}
                    </td>
                  ))}
                  <td className="py-4 px-4">
                    <div className="flex justify-end gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onEdit(item)}
                        className="p-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors"
                        title="Modifier"
                      >
                        ✏️
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDelete(item)}
                        className="p-2 bg-red-500/20 text-red-300 rounded-lg hover:bg-red-500/30 transition-colors"
                        title="Supprimer"
                      >
                        🗑️
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {filteredData.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 text-purple-200"
        >
          Aucun résultat trouvé
        </motion.div>
      )}
    </motion.div>
  );
};

export default DataTable;
