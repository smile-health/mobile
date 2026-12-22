import { Platform } from 'react-native'
import i18n from '@/i18n'
import notifee, { AndroidImportance } from '../Notifee'

class NotificationChannelManager {
  private readonly DEFAULT_CHANNEL = {
    id: 'default',
    importance: AndroidImportance.HIGH,
    sound: 'default',
  }

  async createChannels(): Promise<void> {
    if (Platform.OS === 'ios') return

    await notifee.createChannel({
      ...this.DEFAULT_CHANNEL,
      name: i18n.t('notification.channel_name'),
    })
  }

  getChannelId(): string {
    return 'default'
  }

  getSmallIcon(): string | undefined {
    return undefined
  }
}

export const notificationChannelManager = new NotificationChannelManager()
