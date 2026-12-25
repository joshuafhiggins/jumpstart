import { Box, Button, Column, Image, LazyColumn, Row, Spacer, Text } from '@expo/ui/jetpack-compose';
import {
  background,
  cornerRadius,
  fillMaxSize,
  fillMaxWidth,
  padding,
  size,
} from '@expo/ui/jetpack-compose/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';
import type { DeviceControlProps } from './DeviceControl';

type DeviceAction = {
  id: 'wake' | 'sleep' | 'restart' | 'shutdown';
  color: string;
  enabled: boolean;
};

/**
 * Android widgets have no per-widget configuration, so this lists every device instead of one.
 * A button's `target` is the link that DeviceLinkWidgetProvider opens when it is tapped, and
 * icons are drawables that withAndroidActions copies from assets/android.
 */
const DeviceControlWidgetView = (props: DeviceControlProps, environment: WidgetEnvironment) => {
  'widget';
  const isDark = environment.colorScheme === 'dark';
  const backgroundColor = isDark ? '#000000' : '#FFFFFF';
  const textColor = isDark ? '#FFFFFF' : '#333333';
  const subTextColor = isDark ? '#C6C6C8' : '#666666';
  const openApp = { target: 'remotewol-upsnap://' };
  const transparent = { containerColor: '#00000000' };
  const devices = Array.isArray(props.devices) ? props.devices : [];

  if (devices.length === 0) {
    return (
      <Box modifiers={[fillMaxSize(), background(backgroundColor)]}>
        <Button {...openApp} colors={transparent} modifiers={[fillMaxSize()]}>
          <Column horizontalAlignment="center">
            <Image source={{ uri: 'ic_device' }} tint="#8E8E93" modifiers={[size(32, 32)]} />
            <Text color={textColor} style={{ fontSize: 14 }}>
              No Devices
            </Text>
            <Text color={subTextColor} style={{ fontSize: 11 }}>
              Tap to open Jumpstart
            </Text>
          </Column>
        </Button>
      </Box>
    );
  }

  return (
    <LazyColumn modifiers={[fillMaxSize(), background(backgroundColor), padding(12, 6, 12, 6)]}>
      {devices.map(device => {
        const isOnline = device.status === 'online';
        const isOffline = device.status === 'offline';
        const actions: DeviceAction[] = [
          { id: 'wake', color: '#4CAF50', enabled: isOffline },
          { id: 'sleep', color: '#FF9800', enabled: isOnline && Boolean(device.canSleep) },
          { id: 'restart', color: '#2196F3', enabled: isOnline && Boolean(device.canShutdown) },
          { id: 'shutdown', color: '#F44336', enabled: isOnline && Boolean(device.canShutdown) },
        ];

        return (
          <Box key={device.id} contentAlignment="centerEnd" modifiers={[fillMaxWidth()]}>
            <Button {...openApp} colors={transparent} modifiers={[fillMaxWidth()]}>
              {/* The end padding keeps long names clear of the action buttons. */}
              <Column modifiers={[fillMaxWidth(), padding(4, 10, 182, 10)]}>
                <Text color={textColor} maxLines={1} style={{ fontSize: 15, fontWeight: '700' }}>
                  {device.name}
                </Text>
                <Text color={subTextColor} maxLines={1} style={{ fontSize: 11 }}>
                  {device.mac}
                </Text>
              </Column>
            </Button>
            <Row verticalAlignment="center">
              {actions.flatMap(action => {
                const tint = action.enabled ? action.color : '#8E8E93';
                const link = `remotewol-upsnap://action/${action.id}/${encodeURIComponent(device.id)}`;
                return [
                  <Spacer key={`${action.id}-gap`} modifiers={[size(4, 4)]} />,
                  <Button
                    key={action.id}
                    {...{ target: link }}
                    enabled={action.enabled}
                    colors={{ containerColor: `${tint}26` }}
                    modifiers={[size(40, 40), cornerRadius(8)]}
                  >
                    <Image
                      source={{ uri: `ic_${action.id}` }}
                      tint={tint}
                      contentDescription={`${action.id} ${device.name}`}
                      modifiers={[size(20, 20)]}
                    />
                  </Button>,
                ];
              })}
            </Row>
          </Box>
        );
      })}
    </LazyColumn>
  );
};

const DeviceControlWidget = createWidget<DeviceControlProps>(
  'DeviceControl',
  DeviceControlWidgetView,
  { devices: [] }
);

export default DeviceControlWidget;
