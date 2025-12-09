import webpush from 'web-push';
import { db } from './db';
import { pushSubscriptions, dailyQuests } from '@shared/schema';
import { eq } from 'drizzle-orm';

// Configure VAPID details
if (process.env.VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY && process.env.VAPID_SUBJECT) {
  webpush.setVapidDetails(
    process.env.VAPID_SUBJECT,
    process.env.VAPID_PUBLIC_KEY,
    process.env.VAPID_PRIVATE_KEY
  );
  console.log('✅ VAPID keys configured for push notifications');
} else {
  console.warn('⚠️  VAPID keys not configured - push notifications will not work');
}

interface PushPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  url?: string;
}

export async function sendPushNotification(
  subscription: { endpoint: string; p256dh: string; auth: string },
  payload: PushPayload
) {
  try {
    const pushSubscription = {
      endpoint: subscription.endpoint,
      keys: {
        p256dh: subscription.p256dh,
        auth: subscription.auth,
      },
    };

    await webpush.sendNotification(pushSubscription, JSON.stringify(payload));
    console.log(`✅ Push notification sent to ${subscription.endpoint.substring(0, 50)}...`);
    return true;
  } catch (error: any) {
    console.error('❌ Failed to send push notification:', error);
    
    // If subscription is no longer valid, remove it
    if (error.statusCode === 404 || error.statusCode === 410) {
      console.log('🗑️  Removing invalid subscription');
      await db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, subscription.endpoint));
    }
    
    return false;
  }
}

export async function sendDailyQuestReminder() {
  try {
    // Get all pending quests
    const pendingQuests = await db.query.dailyQuests.findMany({
      where: eq(dailyQuests.status, 'pending'),
    });

    if (pendingQuests.length === 0) {
      console.log('✅ No pending quests - skipping notifications');
      return;
    }

    // Get all enabled subscriptions
    const subscriptions = await db.query.pushSubscriptions.findMany({
      where: eq(pushSubscriptions.enabled, true),
    });

    if (subscriptions.length === 0) {
      console.log('ℹ️  No active push subscriptions');
      return;
    }

    const payload: PushPayload = {
      title: '⚔️ REWD - Daily Quests',
      body: `You have ${pendingQuests.length} unfinished quest${pendingQuests.length > 1 ? 's' : ''} today!`,
      icon: '/pwa-icon-192.png',
      badge: '/pwa-icon-192.png',
      url: '/admin#daily-quests',
    };

    console.log(`📤 Sending ${subscriptions.length} push notifications...`);
    
    const results = await Promise.allSettled(
      subscriptions.map((sub) =>
        sendPushNotification(
          { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
          payload
        )
      )
    );

    const successCount = results.filter((r) => r.status === 'fulfilled' && r.value).length;
    console.log(`✅ Successfully sent ${successCount}/${subscriptions.length} notifications`);
  } catch (error) {
    console.error('❌ Error in sendDailyQuestReminder:', error);
  }
}

// Send a test notification
export async function sendTestNotification(subscriptionId: string) {
  try {
    const subscription = await db.query.pushSubscriptions.findFirst({
      where: eq(pushSubscriptions.id, subscriptionId),
    });

    if (!subscription) {
      throw new Error('Subscription not found');
    }

    const payload: PushPayload = {
      title: '🔔 Test Notification',
      body: 'Push notifications are working! You\'ll receive daily quest reminders.',
      icon: '/pwa-icon-192.png',
      badge: '/pwa-icon-192.png',
      url: '/admin#daily-quests',
    };

    return await sendPushNotification(
      { endpoint: subscription.endpoint, p256dh: subscription.p256dh, auth: subscription.auth },
      payload
    );
  } catch (error) {
    console.error('❌ Failed to send test notification:', error);
    throw error;
  }
}

// Send notification when a new booking is received
export async function sendBookingNotification(booking: {
  name: string;
  email: string;
  eventType: string;
  eventDate?: Date | null;
}) {
  try {
    // Get all enabled subscriptions (notify all admin users)
    const subscriptions = await db.query.pushSubscriptions.findMany({
      where: eq(pushSubscriptions.enabled, true),
    });

    if (subscriptions.length === 0) {
      console.log('ℹ️  No active push subscriptions for booking notification');
      return;
    }

    const eventDateStr = booking.eventDate 
      ? new Date(booking.eventDate).toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          year: 'numeric' 
        })
      : 'Date TBD';

    const payload: PushPayload = {
      title: '🎤 New Booking Request!',
      body: `${booking.name} wants to book you for ${booking.eventType} on ${eventDateStr}`,
      icon: '/pwa-icon-192.png',
      badge: '/pwa-icon-192.png',
      url: '/admin#bookings',
    };

    console.log(`📤 Sending booking notification to ${subscriptions.length} subscriber(s)...`);
    
    const results = await Promise.allSettled(
      subscriptions.map((sub) =>
        sendPushNotification(
          { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
          payload
        )
      )
    );

    const successCount = results.filter((r) => r.status === 'fulfilled' && r.value).length;
    console.log(`✅ Successfully sent booking notifications: ${successCount}/${subscriptions.length}`);
  } catch (error) {
    console.error('❌ Error sending booking notification:', error);
  }
}
