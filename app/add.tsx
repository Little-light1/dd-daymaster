import React, { useState } from 'react';
import { StyleSheet, TextInput, Switch, TouchableOpacity, ScrollView, View, Alert, Image } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import { saveEvent } from '@/services/storage';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import { getLunarDateString } from '@/utils/date';
import { Ionicons } from '@expo/vector-icons';

const PRESET_COLORS = ['#E6F4FE', '#FEE6E6', '#E6FEE6', '#FEF6E6', '#F3E6FE', '#FFFFFF'];

export default function AddEventScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isLunar, setIsLunar] = useState(false);
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0]);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setBackgroundImage(result.assets[0].uri);
      setSelectedColor('#ffffff'); // Reset color if image picked
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('错误', '请输入标题');
      return;
    }

    const newEvent = {
      id: uuidv4(),
      title,
      targetDate: dayjs(date).toISOString(),
      isLunar,
      backgroundImage: backgroundImage || selectedColor, 
      textColor: backgroundImage ? '#FFFFFF' : '#000000', // Default white text on image
      createdAt: Date.now(),
    };

    await saveEvent(newEvent);
    router.back();
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.formGroup}>
          <ThemedText style={styles.label}>标题</ThemedText>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="纪念日 / 事件名称"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.formGroup}>
          <ThemedText style={styles.label}>日期</ThemedText>
          <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
            <ThemedText style={styles.dateText}>{dayjs(date).format('YYYY-MM-DD')}</ThemedText>
            <Ionicons name="calendar-outline" size={24} color="#666" />
          </TouchableOpacity>
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onDateChange}
            />
          )}
          {isLunar && (
             <ThemedText style={styles.hintText}>
                对应农历: {getLunarDateString(date.toISOString())}
             </ThemedText>
          )}
        </View>

        <View style={[styles.formGroup, styles.row]}>
          <ThemedText style={styles.label}>显示农历</ThemedText>
          <Switch value={isLunar} onValueChange={setIsLunar} />
        </View>

        <View style={styles.formGroup}>
          <ThemedText style={styles.label}>背景样式</ThemedText>
           <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 12}}>
            <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
              <Ionicons name="image-outline" size={24} color="#666" />
              <ThemedText style={{marginLeft: 8, color: '#666'}}>选择图片</ThemedText>
            </TouchableOpacity>
             {backgroundImage && (
              <Image source={{ uri: backgroundImage }} style={styles.previewImage} />
            )}
          </View>

          <View style={styles.colorContainer}>
            {PRESET_COLORS.map((color) => (
              <TouchableOpacity
                key={color}
                style={[
                  styles.colorCircle,
                  { backgroundColor: color },
                  selectedColor === color && !backgroundImage && styles.selectedColor,
                ]}
                onPress={() => {
                  setSelectedColor(color);
                  setBackgroundImage(null);
                }}
              />
            ))}
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <ThemedText style={styles.saveButtonText}>保存</ThemedText>
        </TouchableOpacity>

      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  formGroup: {
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#000',
  },
  dateButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
  },
  dateText: {
    fontSize: 16,
    color: '#000',
  },
  imageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  previewImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginLeft: 12,
  },
  hintText: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  colorContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  colorCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedColor: {
    borderWidth: 2,
    borderColor: '#0a7ea4',
  },
  saveButton: {
    backgroundColor: '#0a7ea4',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
