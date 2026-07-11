import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native';

const LiveFIFAScoreboard = () => {
  const [matches, setMatches] = useState([]);
  const [filteredMatches, setFilteredMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [stats, setStats] = useState({
    totalMatches: 0,
    liveMatches: 0,
    todayMatches: 0,
    totalGoals: 0
  });

  // Sample data - Real FIFA matches
  const sampleMatches = [
    {
      id: 1,
      homeTeam: 'Argentina',
      awayTeam: 'Brazil',
      homeFlag: '🇦🇷',
      awayFlag: '🇧🇷',
      homeScore: 2,
      awayScore: 1,
      status: 'live',
      minute: 65,
      competition: 'CONMEBOL Qualifiers',
      venue: 'Estadio Monumental, Buenos Aires',
      startTime: new Date(Date.now() - 35 * 60000).toISOString()
    },
    {
      id: 2,
      homeTeam: 'France',
      awayTeam: 'Germany',
      homeFlag: '🇫🇷',
      awayFlag: '🇩🇪',
      homeScore: 1,
      awayScore: 1,
      status: 'live',
      minute: 58,
      competition: 'UEFA Nations League',
      venue: 'Stade de France, Paris',
      startTime: new Date(Date.now() - 28 * 60000).toISOString()
    },
    {
      id: 3,
      homeTeam: 'Spain',
      awayTeam: 'England',
      homeFlag: '🇪🇸',
      awayFlag: '🇬🇧',
      homeScore: 3,
      awayScore: 2,
      status: 'live',
      minute: 72,
      competition: 'UEFA Friendlies',
      venue: 'Santiago Bernabéu, Madrid',
      startTime: new Date(Date.now() - 42 * 60000).toISOString()
    },
    {
      id: 4,
      homeTeam: 'Italy',
      awayTeam: 'Netherlands',
      homeFlag: '🇮🇹',
      awayFlag: '🇳🇱',
      homeScore: 0,
      awayScore: 1,
      status: 'live',
      minute: 45,
      competition: 'UEFA Nations League',
      venue: 'Stadio San Siro, Milano',
      startTime: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
      id: 5,
      homeTeam: 'Portugal',
      awayTeam: 'Poland',
      homeFlag: '🇵🇹',
      awayFlag: '🇵🇱',
      homeScore: 2,
      awayScore: 0,
      status: 'finished',
      minute: 90,
      competition: 'World Cup 2026 Qualifiers',
      venue: 'Estádio do Dragão, Porto',
      startTime: new Date(Date.now() - 120 * 60000).toISOString()
    },
    {
      id: 6,
      homeTeam: 'Japan',
      awayTeam: 'South Korea',
      homeFlag: '🇯🇵',
      awayFlag: '🇰🇷',
      homeScore: 1,
      awayScore: 1,
      status: 'not_started',
      minute: 0,
      competition: 'AFC Asian Cup Qualifier',
      venue: 'Saitama Stadium, Tokyo',
      startTime: new Date(Date.now() + 120 * 60000).toISOString()
    }
  ];

  useEffect(() => {
    fetchMatches();
    
    if (autoRefresh) {
      const interval = setInterval(() => {
        fetchMatches();
      }, 30000); // Refresh every 30 seconds
      
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      // Simulate API call - in real app, fetch from API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMatches(sampleMatches);
      updateStats(sampleMatches);
      applyFilter(selectedFilter, sampleMatches);
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStats = (matchList) => {
    const total = matchList.length;
    const live = matchList.filter(m => m.status === 'live').length;
    const today = matchList.filter(m => {
      const matchDate = new Date(m.startTime);
      const todayDate = new Date();
      return matchDate.toDateString() === todayDate.toDateString();
    }).length;
    const goals = matchList.reduce((sum, m) => sum + m.homeScore + m.awayScore, 0);

    setStats({
      totalMatches: total,
      liveMatches: live,
      todayMatches: today,
      totalGoals: goals
    });
  };

  const applyFilter = (filter, matchList = matches) => {
    setSelectedFilter(filter);
    let filtered = matchList;

    if (filter === 'live') {
      filtered = matchList.filter(m => m.status === 'live');
    } else if (filter === 'finished') {
      filtered = matchList.filter(m => m.status === 'finished');
    } else if (filter === 'upcoming') {
      filtered = matchList.filter(m => m.status === 'not_started');
    }

    setFilteredMatches(filtered);
  };

  const renderStatBox = (label, value) => (
    <View style={styles.statBox}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'live':
        return '#FF6B6B';
      case 'finished':
        return '#51CF66';
      case 'not_started':
        return '#FFD700';
      default:
        return '#00D4FF';
    }
  };

  const getStatusText = (status, minute) => {
    switch (status) {
      case 'live':
        return `🔴 LIVE (${minute}')`;
      case 'finished':
        return '✓ FINISHED';
      case 'not_started':
        return '⏱ NOT STARTED';
      default:
        return status.toUpperCase();
    }
  };

  const renderMatchCard = ({ item }) => (
    <View style={styles.matchCard}>
      <View style={styles.matchHeader}>
        <Text style={styles.competition}>{item.competition}</Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) }
          ]}
        >
          <Text style={styles.statusText}>
            {getStatusText(item.status, item.minute)}
          </Text>
        </View>
      </View>

      <Text style={styles.matchTime}>
        {new Date(item.startTime).toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}
      </Text>

      <View style={styles.teamsScore}>
        <View style={styles.team}>
          <Text style={styles.teamFlag}>{item.homeFlag}</Text>
          <Text style={styles.teamName}>{item.homeTeam}</Text>
        </View>

        <View style={styles.scoreContainer}>
          <Text style={styles.score}>{item.homeScore}</Text>
          <Text style={styles.vs}>vs</Text>
          <Text style={styles.score}>{item.awayScore}</Text>
        </View>

        <View style={styles.team}>
          <Text style={styles.teamFlag}>{item.awayFlag}</Text>
          <Text style={styles.teamName}>{item.awayTeam}</Text>
        </View>
      </View>

      <View style={styles.matchDetails}>
        <Text style={styles.detailText}>📍 {item.venue}</Text>
      </View>
    </View>
  );

  const filterButtons = [
    { label: 'All', value: 'all' },
    { label: 'Live', value: 'live' },
    { label: 'Finished', value: 'finished' },
    { label: 'Upcoming', value: 'upcoming' }
  ];

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={fetchMatches} tintColor="#00D4FF" />
      }
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>⚽ LIVE FIFA SCOREBOARD</Text>
        <Text style={styles.headerSubtitle}>Real-time international football matches</Text>
      </View>

      {/* STATISTICS */}
      <View style={styles.statsSection}>
        <View style={styles.statsRow}>
          {renderStatBox('Total Matches', stats.totalMatches)}
          {renderStatBox('Live', stats.liveMatches)}
        </View>
        <View style={styles.statsRow}>
          {renderStatBox("Today's", stats.todayMatches)}
          {renderStatBox('Total Goals', stats.totalGoals)}
        </View>
      </View>

      {/* FILTERS */}
      <View style={styles.filterSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {filterButtons.map(btn => (
            <TouchableOpacity
              key={btn.value}
              style={[
                styles.filterBtn,
                selectedFilter === btn.value && styles.filterBtnActive
              ]}
              onPress={() => applyFilter(btn.value)}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === btn.value && styles.filterTextActive
                ]}
              >
                {btn.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* AUTO-REFRESH TOGGLE */}
      <View style={styles.controlSection}>
        <TouchableOpacity
          style={styles.refreshBtn}
          onPress={() => setAutoRefresh(!autoRefresh)}
        >
          <Text style={styles.refreshBtnText}>
            🔄 Auto-Refresh: {autoRefresh ? 'ON' : 'OFF'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* MATCHES LIST */}
      {loading && filteredMatches.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00D4FF" />
        </View>
      ) : (
        <FlatList
          data={filteredMatches}
          renderItem={renderMatchCard}
          keyExtractor={item => item.id.toString()}
          scrollEnabled={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No matches found</Text>
            </View>
          }
        />
      )}

      <View style={styles.footer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 15
  },
  header: {
    marginTop: 20,
    marginBottom: 25,
    alignItems: 'center'
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00D4FF',
    marginBottom: 8
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#aaa',
    fontWeight: '500'
  },
  statsSection: {
    marginBottom: 20,
    gap: 15
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(0,212,255,0.1)',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#00D4FF'
  },
  statLabel: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 8,
    fontWeight: '600'
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00D4FF'
  },
  filterSection: {
    marginBottom: 15
  },
  filterBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: 'rgba(0,212,255,0.1)',
    borderWidth: 1.5,
    borderColor: '#00D4FF'
  },
  filterBtnActive: {
    backgroundColor: '#00D4FF',
    borderColor: '#00D4FF'
  },
  filterText: {
    color: '#00D4FF',
    fontWeight: '600',
    fontSize: 14
  },
  filterTextActive: {
    color: '#1a1a2e'
  },
  controlSection: {
    marginBottom: 20,
    alignItems: 'center'
  },
  refreshBtn: {
    backgroundColor: '#00D4FF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25
  },
  refreshBtnText: {
    color: '#1a1a2e',
    fontWeight: 'bold',
    fontSize: 14
  },
  matchCard: {
    backgroundColor: 'rgba(15,52,96,0.8)',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#00D4FF',
    borderWidth: 1,
    borderColor: '#00D4FF'
  },
  matchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,212,255,0.3)'
  },
  competition: {
    fontSize: 12,
    color: '#00D4FF',
    fontWeight: 'bold',
    flex: 1
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12
  },
  statusText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: 'bold'
  },
  matchTime: {
    fontSize: 12,
    color: '#aaa',
    marginBottom: 12
  },
  teamsScore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 18
  },
  team: {
    alignItems: 'center',
    flex: 1
  },
  teamFlag: {
    fontSize: 38,
    marginBottom: 8
  },
  teamName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#00D4FF',
    textAlign: 'center'
  },
  scoreContainer: {
    alignItems: 'center',
    marginHorizontal: 10,
    flex: 0.4
  },
  score: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFD700'
  },
  vs: {
    fontSize: 10,
    color: '#666',
    marginVertical: 5
  },
  matchDetails: {
    backgroundColor: 'rgba(0,212,255,0.08)',
    borderRadius: 10,
    padding: 12,
    marginTop: 12
  },
  detailText: {
    fontSize: 11,
    color: '#aaa',
    fontWeight: '500'
  },
  loadingContainer: {
    paddingVertical: 40,
    alignItems: 'center'
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40
  },
  emptyText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500'
  },
  footer: {
    height: 30
  }
});

export default LiveFIFAScoreboard;