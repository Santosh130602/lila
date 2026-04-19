import { Routes, Route, Navigate } from 'react-router-dom';
import { useNakama } from './context/NakamaContext';
import { HomeScreen } from './components/HomeScreen';
import { MatchmakingScreen } from './components/MatchmakingScreen';
import { CustomRoomScreen } from './components/CustomRoomScreen';
import { GameScreen } from './components/GameScreen';
import { LeaderboardScreen } from './components/LeaderboardScreen';
import { BotGameScreen } from './components/BotGameScreen';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUserId, restoring } = useNakama();
  if (restoring) return null;                        
  if (!currentUserId) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<HomeScreen />} />
      <Route path="/leaderboard" element={<LeaderboardScreen />} />

      <Route path="/matchmaking" element={
        <ProtectedRoute><MatchmakingScreen /></ProtectedRoute>
      } />
      <Route path="/custom-room" element={
        <ProtectedRoute><CustomRoomScreen /></ProtectedRoute>
      } />

      <Route path="/match/:matchId" element={
        <ProtectedRoute><GameScreen /></ProtectedRoute>
      } />

      <Route path="/bot" element={
        <ProtectedRoute><BotGameScreen /></ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}