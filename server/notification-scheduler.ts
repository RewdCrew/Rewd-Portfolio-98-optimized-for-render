import { sendDailyQuestReminder } from './push-notifications';
import { db } from './db';
import { pushSubscriptions, dailyQuests } from '@shared/schema';
import { eq } from 'drizzle-orm';
import webpush from 'web-push';

interface PushPayload {
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  url?: string;
}

async function sendPushNotification(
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

async function checkAndSendNotifications() {
  try {
    // Get current time in HH:MM format
    const now = new Date();
    const currentHour = now.getHours().toString().padStart(2, '0');
    const currentMinute = now.getMinutes().toString().padStart(2, '0');
    const currentTime = `${currentHour}:${currentMinute}`;

    console.log(`🔔 Checking for notifications to send at ${currentTime}...`);

    // DEBUG: Get ALL subscriptions to see what's in the database
    const allSubs = await db.query.pushSubscriptions.findMany();
    console.log(`📊 Total subscriptions in DB: ${allSubs.length}`);
    allSubs.forEach(sub => {
      console.log(`  - Time: "${sub.notificationTime}", Enabled: ${sub.enabled}, Endpoint: ${sub.endpoint.substring(0, 50)}...`);
    });

    // Get all enabled subscriptions with this notification time
    const subscriptionsToNotify = await db.query.pushSubscriptions.findMany({
      where: (subs, { eq, and }) => 
        and(
          eq(subs.enabled, true),
          eq(subs.notificationTime, currentTime)
        ),
    });

    if (subscriptionsToNotify.length === 0) {
      console.log(`ℹ️  No subscriptions scheduled for ${currentTime}`);
      return;
    }

    console.log(`📬 Found ${subscriptionsToNotify.length} subscription(s) to notify at ${currentTime}`);

    // Get pending quests
    const pendingQuests = await db.query.dailyQuests.findMany({
      where: eq(dailyQuests.status, 'pending'),
    });

    if (pendingQuests.length === 0) {
      console.log('✅ No pending quests - skipping notifications');
      return;
    }

    const payload: PushPayload = {
      title: '⚔️ REWD - Daily Quest Reminder',
      body: `You have ${pendingQuests.length} unfinished quest${pendingQuests.length > 1 ? 's' : ''} today!`,
      icon: '/pwa-icon-192.png',
      badge: '/pwa-icon-192.png',
      url: '/admin#daily-quests',
    };

    console.log(`📤 Sending notifications to ${subscriptionsToNotify.length} device(s)...`);
    
    const results = await Promise.allSettled(
      subscriptionsToNotify.map((sub) =>
        sendPushNotification(
          { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
          payload
        )
      )
    );

    const successCount = results.filter((r) => r.status === 'fulfilled' && r.value).length;
    console.log(`✅ Successfully sent ${successCount}/${subscriptionsToNotify.length} notifications`);
  } catch (error) {
    console.error('❌ Error in notification scheduler:', error);
  }
}

// Start the scheduler - check every minute for notifications to send
export function startNotificationScheduler() {
  console.log('🚀 Starting notification scheduler (checks every minute)...');
  
  // Check immediately on startup
  checkAndSendNotifications();
  
  // Then check every minute
  setInterval(checkAndSendNotifications, 60 * 1000); // 1 minute
}
