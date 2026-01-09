import React from 'react';
import { StyleSheet } from 'react-native';
import { FlexWidget, TextWidget, ImageWidget, OverlapWidget } from 'react-native-android-widget';
import { DayEvent } from '../types';
import { calculateDaysDifference } from '../utils/date';

interface DayCountWidgetProps {
  event: DayEvent | null;
}

export function DayCountWidget({ event }: DayCountWidgetProps) {
  if (!event) {
    return (
      <FlexWidget
        style={{
          height: 'match_parent',
          width: 'match_parent',
          backgroundColor: '#ffffff',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 16,
        }}
      >
        <TextWidget
          text="No Event"
          style={{ fontSize: 18, color: '#000000', fontWeight: 'bold' }}
        />
        <TextWidget
            text="Open app to add"
            style={{ fontSize: 12, color: '#666666' }}
        />
      </FlexWidget>
    );
  }

  const days = calculateDaysDifference(event.targetDate);
  const isPast = days <= 0;
  const absDays = Math.abs(days);
  const label = isPast ? '已经起始' : '还有';
  
  const isImageBg = event.backgroundImage && !event.backgroundImage.startsWith('#');
  
  if (isImageBg) {
    return (
      <OverlapWidget
        style={{
          height: 'match_parent',
          width: 'match_parent',
          borderRadius: 16,
        }}
      >
        <ImageWidget
          image={event.backgroundImage! as any}
          imageWidth={500}
          imageHeight={500}
          style={{
            width: 'match_parent',
            height: 'match_parent',
          }}
        />
        
        <FlexWidget style={{
            height: 'match_parent',
            width: 'match_parent',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 16,
            backgroundColor: '#00000066'
        }}>
          <WidgetContent event={event} label={label} absDays={absDays} />
        </FlexWidget>
      </OverlapWidget>
    );
  }

  return (
    <FlexWidget
      style={{
        height: 'match_parent',
        width: 'match_parent',
        backgroundColor: event.backgroundImage || '#E6F4FE' as any,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
      }}
    >
       <WidgetContent event={event} label={label} absDays={absDays} />
    </FlexWidget>
  );
}

function WidgetContent({ event, label, absDays }: { event: DayEvent, label: string, absDays: number }) {
    return (
        <>
            <TextWidget
                text={event.title}
                style={{
                fontSize: 16,
                color: event.textColor || '#000000' as any,
                marginBottom: 8,
                }}
            />
            <FlexWidget style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TextWidget
                    text={label}
                    style={{ fontSize: 12, color: event.textColor || '#666666' as any, marginRight: 4 }}
                />
                <TextWidget
                    text={absDays.toString()}
                    style={{
                    fontSize: 32,
                    fontWeight: 'bold',
                    color: event.textColor || '#000000' as any,
                    }}
                />
                <TextWidget
                    text="天"
                    style={{ fontSize: 12, color: event.textColor || '#666666' as any, marginLeft: 4 }}
                />
            </FlexWidget>
            <TextWidget
                text={event.targetDate.split('T')[0]} 
                style={{ fontSize: 10, color: event.textColor || '#888888' as any, marginTop: 8 }}
            />
        </>
    )
}
