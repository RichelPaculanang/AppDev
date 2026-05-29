import { ToastAndroid, Alert, Platform } from 'react-native';
import notifee, { AndroidImportance } from '@notifee/react-native';

export async function initializeNotifications() {
  // Request permissions (required for iOS)
  await notifee.requestPermission();

  // Create a channel (required for Android)
  await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
  });

  console.log('Notification system initialized with Notifee');
}

export async function displayNotification(title: string, body: string, data?: any) {
  try {
    await notifee.displayNotification({
      title: title,
      body: body,
      android: {
        channelId: 'default',
        importance: AndroidImportance.HIGH,
        pressAction: {
          id: 'default',
        },
      },
      data: data,
    });
  } catch (error) {
    console.error('Failed to display notifee notification:', error);
  }
}

export async function displayCheckoutNotification(totalAmount: number) {
  try {
    const title = '✓ Checkout Successful!';
    const body = `Your order for ₱${totalAmount.toFixed(2)} has been completed.`;

    await displayNotification(title, body);
    
    if (Platform.OS === 'android') {
      ToastAndroid.showWithGravity(
        `✓ Checkout Successful! ₱${totalAmount.toFixed(2)}`,
        ToastAndroid.LONG,
        ToastAndroid.TOP
      );
    }
  } catch (error) {
    console.error('Failed to display notification:', error);
  }
}
