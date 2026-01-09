import React from 'react';
import { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { DayCountWidget } from './widgets/DayCountWidget';
import { getEvents } from './services/storage';

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const widgetInfo = props.widgetInfo;
  
  if (widgetInfo.widgetName === 'DayCount') {
    // Fetch data
    const events = await getEvents();
    const event = events.length > 0 ? events[0] : null;

    props.renderWidget(
      <DayCountWidget event={event} />
    );
  }
}
