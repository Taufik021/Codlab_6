import { isRunningInExpoGo } from 'expo';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';

// CODELAB 2: CANCEL SPECIFIC SCHEDULED NOTIFICATION
let activeReminderId: string | null = null;

export function isAndroidExpoGo(): boolean {
  return Platform.OS === 'android' && isRunningInExpoGo();
}

export function getActiveReminderId(): string | null {
  return activeReminderId;
}

export async function requestNotificationPermissionsAsync(): Promise<boolean> {
  if (Platform.OS === 'web') {
    return false;
  }

  if (Platform.OS === 'android' && !isAndroidExpoGo()) {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Tactical HQ Alerts',
      importance: AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#10b981',
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === 'granted';
}

// CODELAB 1: REPEATING DAILY ALARM TRIGGER
export async function scheduleDailyLunchReminder(): Promise<string> {
  const granted = await requestNotificationPermissionsAsync();
  if (!granted) {
    throw new Error('Notification permission not granted.');
  }

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Tactical HQ Ration Alert',
      body: 'Operative lunch break starts now. Order field supplies before nodes close.',
      sound: true,
      data: { promoCode: 'TACTICAL99', screen: '/local' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 12,
      minute: 0,
    },
  });

  console.log('Daily lunch reminder scheduled with ID:', notificationId);
  return notificationId;
}

// CODELAB 2 (1.2): START MISSION & SCHEDULE TIMER
export async function startMissionWithReminder(): Promise<string> {
  const granted = await requestNotificationPermissionsAsync();
  if (!granted) {
    throw new Error('Notification permission not granted.');
  }

  if (activeReminderId) {
    await Notifications.cancelScheduledNotificationAsync(activeReminderId);
    activeReminderId = null;
  }

  activeReminderId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Pengingat Sesi Belajar',
      body: 'Sesi belajar dalam 30 menit.',
      sound: true,
      data: { screen: '/local' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 1800, // 30 Minutes
      repeats: false,
    },
  });

  console.log('Reminder scheduled with ID:', activeReminderId);
  return activeReminderId;
}

// CODELAB 2 (1.3): COMPLETE MISSION & CANCEL ALARM EARLY
export async function completeMissionAndCancelAlert(): Promise<boolean> {
  if (!activeReminderId) {
    console.log('No active reminder to cancel.');
    return false;
  }

  await Notifications.cancelScheduledNotificationAsync(activeReminderId);

  activeReminderId = null;
  console.log('Mission accomplished! Scheduled alarm successfully canceled.');
  return true;
}

// EXPO PUSH TOKEN REGISTRATION (FOR PUSH TESTING SCREEN)
export async function registerForPushNotificationsAsync(): Promise<string> {
  if (Platform.OS === 'web') {
    throw new Error('Push notifications are not supported on web.');
  }

  if (isAndroidExpoGo()) {
    throw new Error(
      'Push notification jarak jauh di Android memerlukan development build; Expo Go hanya mendukung notifikasi lokal.'
    );
  }

  if (!Device.isDevice) {
    throw new Error('Push notifications harus diuji di perangkat fisik.');
  }

  const granted = await requestNotificationPermissionsAsync();
  if (!granted) {
    throw new Error('Notification permission not granted.');
  }

  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;

  const token = projectId
    ? await Notifications.getExpoPushTokenAsync({ projectId })
    : await Notifications.getExpoPushTokenAsync();

  return token.data;
}
