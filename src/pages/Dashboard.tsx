import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import Chart from '../components/Chart';

interface Game {
  id: number;
  name: string;
  genre: string;
  players: number;
  image: string;
}

interface Team {
  id: number;
  name: string;
  game: string;
  players: number;
  wins: number;
  losses: number;
  logo: string;
}

interface Player {
  id: number;
  name: string;
  team: string;
  game: string;
  kills: number;
  deaths: number;
  assists: number;
  avatar: string;
}

interface Match {
  id: number;
  team1: string;
  team2: string;
  score1: number;
  score2: number;
  date: string;
  status: string;
}

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'games' | 'teams' | 'players' | 'matches'>('overview');

  const mockGames: Game[] = [
    { id: 1, name: 'League of Legends', genre: 'MOBA', players: 245, image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop' },
    { id: 2, name: 'Counter-Strike 2', genre: 'FPS', players: 189, image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop' },
    { id: 3, name: 'Valorant', genre: 'FPS Tactique', players: 156, image: 'https://images.unsplash.com/photo-1606166183081-d4a1e125b1e5?w=400&h=300&fit=crop' },
    { id: 4, name: 'Rocket League', genre: 'Sport', players: 98, image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400&h=300&fit=crop' },
  ];

  const mockTeams: Team[] = [
    { id: 1, name: 'Team Alpha', game: 'League of Legends', players: 5, wins: 24, losses: 6, logo: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=100&h=100&fit=crop' },
    { id: 2, name: 'Team Beta', game: 'Counter-Strike 2', players: 5, wins: 21, losses: 9, logo: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=100&h=100&fit=crop' },
    { id: 3, name: 'Team Gamma', game: 'Valorant', players: 5, wins: 19, losses: 11, logo: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=100&h=100&fit=crop' },
    { id: 4, name: 'Team Delta', game: 'Rocket League', players: 3, wins: 17, losses: 13, logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop' },
  ];

  const mockPlayers: Player[] = [
    { id: 1, name: 'Alexandre "Shadow" Martin', team: 'Team Alpha', game: 'League of Legends', kills: 342, deaths: 198, assists: 456, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
    { id: 2, name: 'Sophie "Nova" Dubois', team: 'Team Beta', game: 'Counter-Strike 2', kills: 512, deaths: 234, assists: 89, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
    { id: 3, name: 'Lucas "Frost" Bernard', team: 'Team Gamma', game: 'Valorant', kills: 289, deaths: 167, assists: 234, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    { id: 4, name: 'Emma "Storm" Leroy', team: 'Team Delta', game: 'Rocket League', kills: 156, deaths: 98, assists: 201, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
  ];

  const mockMatches: Match[] = [
    { id: 1, team1: 'Team Alpha', team2: 'Team Beta', score1: 3, score2: 1, date: '2024-01-15', status: 'Terminé' },
    { id: 2, team1: 'Team Gamma', team2: 'Team Delta', score1: 2, score2: 3, date: '2024-01-16', status: 'Terminé' },
    { id: 3, team1: 'Team Alpha', team2: 'Team Gamma', score1: 0, score2: 0, date: '2024-01-20', status: 'À venir' },
    { id: 4, team1: 'Team Beta', team2: 'Team Delta', score1: 1, score2: 1, date: '2024-01-18', status: 'En cours' },
  ];

  const stats = {
    totalGames: 4,
    totalTeams: 12,
    totalPlayers: 688,
    activeMatches: 3,
  };

  const chartData = {
    labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    values: [120, 190, 300, 250, 180, 240, 320],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Dashboard Ligue Esport
          </h1>
          <p className="text-purple-200 text-lg">
            Gestion complète de votre ligue esportive
          </p>
        </motion.div>

        <div className="mb-6 flex flex-wrap gap-2">
          {(['overview', 'games', 'teams', 'players', 'matches'] as const).map((tab) => (
            <motion.button
              key={tab}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-white/10 text-purple-200 hover:bg-white/20'
              }`}
            >
              {tab === 'overview' && 'Vue d\'ensemble'}
              {tab === 'games' && 'Jeux'}
              {tab === 'teams' && 'Équipes'}
              {tab === 'players' && 'Joueurs'}
              {tab === 'matches' && 'Matchs'}
            </motion.button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <motion.div variants={itemVariants}>
                <StatCard
                  title="Jeux"
                  value={stats.totalGames}
                  icon="🎮"
                  gradient="from-blue-500 to-cyan-500"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <StatCard
                  title="Équipes"
                  value={stats.totalTeams}
                  icon="👥"
                  gradient="from-purple-500 to-pink-500"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <StatCard
                  title="Joueurs"
                  value={stats.totalPlayers}
                  icon="🎯"
                  gradient="from-green-500 to-emerald-500"
                />
              </motion.div>
              <motion.div variants={itemVariants}>
                <StatCard
                  title="Matchs actifs"
                  value={stats.activeMatches}
                  icon="⚡"
                  gradient="from-orange-500 to-red-500"
                />
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                variants={itemVariants}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
              >
                <h3 className="text-xl font-bold text-white mb-4">Activité hebdomadaire</h3>
                <Chart data={chartData} />
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
              >
                <h3 className="text-xl font-bold text-white mb-4">Prochains matchs</h3>
                <div className="space-y-3">
                  {mockMatches.slice(0, 3).map((match) => (
                    <motion.div
                      key={match.id}
                      whileHover={{ scale: 1.02, x: 5 }}
                      className="bg-white/5 rounded-lg p-4 border border-white/10"
                    >
                      <div className="flex justify-between items-center">
                        <div className="text-white">
                          <p className="font-semibold">{match.team1} vs {match.team2}</p>
                          <p className="text-sm text-purple-200">{match.date}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          match.status === 'Terminé' ? 'bg-green-500/20 text-green-300' :
                          match.status === 'En cours' ? 'bg-blue-500/20 text-blue-300' :
                          'bg-purple-500/20 text-purple-300'
                        }`}>
                          {match.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {activeTab === 'games' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <DataTable
              title="Gestion des Jeux"
              data={mockGames}
              columns={['name', 'genre', 'players']}
              onAdd={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </motion.div>
        )}

        {activeTab === 'teams' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <DataTable
              title="Gestion des Équipes"
              data={mockTeams}
              columns={['name', 'game', 'players', 'wins', 'losses']}
              onAdd={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </motion.div>
        )}

        {activeTab === 'players' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <DataTable
              title="Gestion des Joueurs"
              data={mockPlayers}
              columns={['name', 'team', 'game', 'kills', 'deaths', 'assists']}
              onAdd={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </motion.div>
        )}

        {activeTab === 'matches' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <DataTable
              title="Gestion des Matchs"
              data={mockMatches}
              columns={['team1', 'team2', 'score1', 'score2', 'date', 'status']}
              onAdd={() => {}}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
