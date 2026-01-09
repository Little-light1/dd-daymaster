import AsyncStorage from '@react-native-async-storage/async-storage';
import { DayEvent } from '../types';
import { requestWidgetUpdate } from 'react-native-android-widget';
import { DayCountWidget } from '../widgets/DayCountWidget';
import React from 'react';

const STORAGE_KEY = '@daymaster_events';

export const getEvents = async (): Promise<DayEvent[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error('Error reading events', e);
    return [];
  }
};

export const saveEvent = async (event: DayEvent) => {
  try {
    const events = await getEvents();
    const newEvents = [event, ...events.filter(e => e.id !== event.id)];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents));
    await updateWidget(newEvents[0]); 
  } catch (e) {
    console.error('Error saving event', e);
  }
};

export const deleteEvent = async (id: string) => {
  try {
    const events = await getEvents();
    const newEvents = events.filter(e => e.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents));
    if (newEvents.length > 0) {
        await updateWidget(newEvents[0]);
    } else {
        await updateWidget(null);
    }
  } catch (e) {
    console.error('Error deleting event', e);
  }
};

export const updateWidget = async (event: DayEvent | null) => {
    try {
        requestWidgetUpdate({
            widgetName: 'DayCount',
            renderWidget: () => React.createElement(DayCountWidget, { event }),

        })
    } catch (e) {
        console.error("Widget update failed", e);
    }
}
