import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  BackHandler,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Video } from 'expo-av';
import { useFavorites } from '../context/FavoritesContext';

const PlayerScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { channel } = route.params;
  const video = useRef(null);
  const [status, setStatus] = useState({});
  const [isFavorite, setIsFavorite] = useState(false);
  const { addFavorite, removeFavorite, isFavorite: checkIsFavorite } = useFavorites();

  useEffect(() => {
    setIsFavorite(checkIsFavorite(channel.id));
    
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      navigation.goBack();
      return true;
    });

    return () => backHandler.remove();
  }, []);

  const toggleFavorite = () => {
    if (isFavorite) {
      removeFavorite(channel.id);
      setIsFavorite(false);
    } else {
      addFavorite(channel);
      setIsFavorite(true);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <Video
        ref={video}
        style={styles.video}
        source={{ uri: channel.streamUrl }}
        useNativeControls={true}
        resizeMode="contain"
        isLooping
        shouldPlay={true}
        onPlaybackStatusUpdate={setStatus}
      />

      <View style={styles.overlay}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          
          <View style={styles.channelInfo}>
            <Text style={styles.channelName}>{channel.name}</Text>
            <Text style={styles.channelCategory}>{channel.category}</Text>
          </View>

          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={toggleFavorite}
          >
            <Text style={styles.favoriteButtonText}>
              {isFavorite ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>

        {channel.isLive && (
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>EN VIVO</Text>
          </View>
        )}
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.description}>{channel.description}</Text>
        <Text style={styles.viewers}>👁 {channel.viewers} viewers</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  video: {
    width: '100%',
    height: 300,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 20,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  channelInfo: {
    flex: 1,
    marginLeft: 15,
  },
  channelName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  channelCategory: {
    fontSize: 14,
    color: '#ccc',
  },
  favoriteButton: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteButtonText: {
    fontSize: 24,
    color: '#FFD700',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: 'rgba(229, 9, 20, 0.8)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    alignSelf: 'flex-start',
  },
  liveDot: {
    width: 8,
    height: 8,
    backgroundColor: '#fff',
    borderRadius: 4,
    marginRight: 8,
  },
  liveText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoContainer: {
    padding: 20,
    backgroundColor: '#0a0a0a',
    flex: 1,
  },
  description: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 15,
    lineHeight: 24,
  },
  viewers: {
    fontSize: 14,
    color: '#666',
  },
});

export default PlayerScreen;
