import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { channels, categories, featuredContent } from '../data/channels';

const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const navigation = useNavigation();

  const filteredChannels = selectedCategory === 'Todos'
    ? channels
    : channels.filter(ch => ch.category === selectedCategory);

  const renderFeatured = () => (
    <View style={styles.featuredContainer}>
      <Text style={styles.sectionTitle}>Destacados</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {featuredContent.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.featuredCard}
            onPress={() => {
              const channel = channels.find(ch => ch.name === item.channel);
              if (channel) {
                navigation.navigate('Player', { channel });
              }
            }}
          >
            <Text style={styles.featuredEmoji}>{item.image}</Text>
            <View style={styles.featuredInfo}>
              <Text style={styles.featuredTitle}>{item.title}</Text>
              <Text style={styles.featuredSubtitle}>{item.subtitle}</Text>
              <Text style={styles.featuredChannel}>{item.channel}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderCategories = () => (
    <View style={styles.categoriesContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[
              styles.categoryButton,
              selectedCategory === cat.name && styles.categoryButtonActive,
            ]}
            onPress={() => setSelectedCategory(cat.name)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === cat.name && styles.categoryTextActive,
              ]}
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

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
      <View style={styles.channelFooter}>
        <Text style={styles.viewersText}>👁 {item.viewers} viewers</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TVStream</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {renderFeatured()}
        {renderCategories()}
        
        <View style={styles.channelsContainer}>
          <Text style={styles.sectionTitle}>
            {selectedCategory === 'Todos' ? 'Todos los Canales' : selectedCategory}
          </Text>
          <FlatList
            data={filteredChannels}
            keyExtractor={(item) => item.id}
            renderItem={renderChannel}
            scrollEnabled={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                No hay canales en esta categoría
              </Text>
            }
          />
        </View>
      </ScrollView>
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
  featuredContainer: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 20,
    marginBottom: 15,
  },
  featuredCard: {
    width: 280,
    height: 160,
    backgroundColor: '#1a1a1a',
    marginLeft: 20,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  featuredEmoji: {
    fontSize: 40,
    position: 'absolute',
    right: 20,
    top: 20,
  },
  featuredInfo: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  featuredSubtitle: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 8,
  },
  featuredChannel: {
    fontSize: 12,
    color: '#E50914',
    fontWeight: 'bold',
  },
  categoriesContainer: {
    paddingVertical: 15,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginLeft: 15,
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
  },
  categoryButtonActive: {
    backgroundColor: '#E50914',
  },
  categoryText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#fff',
  },
  channelsContainer: {
    paddingBottom: 20,
  },
  channelCard: {
    backgroundColor: '#1a1a1a',
    marginHorizontal: 20,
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
    marginBottom: 10,
  },
  channelFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewersText: {
    fontSize: 12,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 30,
  },
});

export default HomeScreen;
