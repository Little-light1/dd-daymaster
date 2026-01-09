import { StyleSheet, FlatList, TouchableOpacity, View, Alert,Image } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link, useRouter, useFocusEffect } from 'expo-router';
import React, { useState, useCallback } from 'react';
import { getEvents, deleteEvent } from '@/services/storage';
import { DayEvent } from '@/types';
import { calculateDaysDifference, formatDate, getLunarDateString } from '@/utils/date';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [events, setEvents] = useState<DayEvent[]>([]);
  const router = useRouter();

  const loadEvents = async () => {
    const data = await getEvents();
    setEvents(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadEvents();
    }, [])
  );

  const handleDelete = (id: string) => {
    Alert.alert('操作', '确定删除吗？', [
        { text: '取消', style: 'cancel' },
        { text: '删除', style: 'destructive', onPress: async () => {
            await deleteEvent(id);
            loadEvents();
        }}
    ])
  }

  const renderItem = ({ item }: { item: DayEvent }) => {
    const days = calculateDaysDifference(item.targetDate);
    const isPast = days <= 0;
    const absDays = Math.abs(days);
    const label = isPast ? '已经起始' : '还有';
    const subText = item.isLunar ? getLunarDateString(item.targetDate) : formatDate(item.targetDate);
    const isImageBg = item.backgroundImage && !item.backgroundImage.startsWith('#');

    return (
      <TouchableOpacity 
        style={[styles.card, { backgroundColor: isImageBg ? 'transparent' : (item.backgroundImage || '#E6F4FE') }]}
        onLongPress={() => handleDelete(item.id)}
      >
        {isImageBg && (
             <Image source={{ uri: item.backgroundImage }} style={[StyleSheet.absoluteFillObject,{borderRadius: 12}]} resizeMode="cover" />
        )}
        <View style={[styles.cardContent, isImageBg && {padding: 20}]}>
            <View style={{flex: 1}}>
                <ThemedText style={[styles.cardTitle, { color: item.textColor || '#000' }]}>{item.title}</ThemedText>
                <ThemedText style={[styles.cardDate, { color: item.textColor || '#666' }]}>{subText}</ThemedText>
            </View>
            <View style={{alignItems: 'flex-end'}}>
                 <View style={{flexDirection: 'row', alignItems: 'baseline'}}>
                    <ThemedText style={[styles.cardLabel, { color: item.textColor || '#666' }]}>{label}</ThemedText>
                    <ThemedText style={[styles.cardDays, { color: item.textColor || '#000' }]}>{absDays}</ThemedText>
                    <ThemedText style={[styles.cardLabel, { color: item.textColor || '#666' }]}>天</ThemedText>
                 </View>
            </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
            <View style={styles.emptyContainer}>
                <ThemedText>暂无事件，点击右下角添加</ThemedText>
            </View>
        }
      />
      <TouchableOpacity style={styles.fab} onPress={() => router.push('/add')}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical:40
  },
  listContent: {
    padding: 16,
    paddingBottom: 80,
  },
  card: {
    borderRadius: 16,
    marginBottom: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 14,
  },
  cardDays: {
    fontSize: 32,
    fontWeight: 'bold',
    marginHorizontal: 4,
  },
  cardLabel: {
    fontSize: 12,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  }
});
