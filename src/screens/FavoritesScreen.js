import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFavorites } from '../context/FavoritesContext';

const FavoritesScreen = () => {
  const { favorites } = useFavorites();
  const navigation = useNavigation();

  const renderChannel = ({ item }) => (
    <TouchableOpacity
      style={styles.channelCard}
      onPress={() => navigation.navigate('Player', { channel: item })}
    >
      <View style={styles.channelHeader}>
        <Text style={styles.channelLogo}>{item.logo}</Text>
        <View style={styles.channelInfo}>
          <Text style={styles.channelName}>{item.name}</Text>
          <Text style={styles.channelCategory}>{item.category}</Text>
        </View>
        {item.isLive && (
          <View style={styles.liveBadge}>
            <Text style={styles.liveText}>EN VIVO</Text>
          </View>
        )}
      </View>
      <Text style={styles.channelDescription}>{item.description}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mis Favoritos</Text>
      </View>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={renderChannel}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>⭐</Text>
            <Text style={styles.emptyText}>No tienes favoritos aún</Text>
            <Text style={styles.emptySubtext}>
              Agrega canales a tus favoritos para acceder rápidamente
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#141414',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#E50914',
  },
  listContainer: {
    padding: 20,
    paddingTop: 10,
  },
  channelCard: {
    backgroundColor: '#1a1a1a',
    marginBottom: 15,
    borderRadius: 12,
    padding: 15,
  },
  channelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  channelLogo: {
    fontSize: 40,
    marginRight: 15,
  },
  channelInfo: {
    flex: 1,
  },
  channelName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 3,
  },
  channelCategory: {
    fontSize: 12,
    color: '#888',
  },
  liveBadge: {
    backgroundColor: '#E50914',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
  },
  liveText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  channelDescription: {
    fontSize: 14,
    color: '#aaa',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  emptySubtext: {
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    paddingHorizontal: 40,
  },
});

export default FavoritesScreen;
