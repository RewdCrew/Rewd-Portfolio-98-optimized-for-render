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
    // Get current UTC time
    const nowUtc = new Date();
    console.log(`🔔 Checking for notifications (Server UTC time: ${nowUtc.toISOString()})...`);

    // Get all enabled subscriptions
    const allSubs = await db.query.pushSubscriptions.findMany({
      where: (subs, { eq }) => eq(subs.enabled, true),
    });
    
    console.log(`📊 Total enabled subscriptions in DB: ${allSubs.length}`);

    // Check each subscription by converting UTC time to user's local time
    const subscriptionsToNotify = allSubs.filter(sub => {
      // Convert UTC time to user's local time using their timezone offset
      // getTimezoneOffset() returns positive for behind UTC, negative for ahead
      // We stored the offset as returned by getTimezoneOffset(), so we subtract it
      const userLocalTime = new Date(nowUtc.getTime() - (sub.timezoneOffset || 0) * 60 * 1000);
      const userHour = userLocalTime.getUTCHours().toString().padStart(2, '0');
      const userMinute = userLocalTime.getUTCMinutes().toString().padStart(2, '0');
      const userCurrentTime = `${userHour}:${userMinute}`;
      
      const matches = userCurrentTime === sub.notificationTime;
      console.log(`  - Time: "${sub.notificationTime}", TZ offset: ${sub.timezoneOffset}min, User local time: ${userCurrentTime}, Match: ${matches ? '✅' : '❌'}`);
      
      return matches;
    });

    if (subscriptionsToNotify.length === 0) {
      console.log(`ℹ️  No subscriptions to notify at this time`);
      return;
    }

    console.log(`📬 Found ${subscriptionsToNotify.length} subscription(s) to notify`);

    // Send notifications with personalized quest counts
    console.log(`📤 Sending personalized notifications to ${subscriptionsToNotify.length} device(s)...`);
    
    const results = await Promise.allSettled(
      subscriptionsToNotify.map(async (sub) => {
        // Get pending quests for this specific user
        const userPendingQuests = await db.query.dailyQuests.findMany({
          where: (quests, { eq, and }) => and(
            eq(quests.userId, sub.userId),
            eq(quests.status, 'pending')
          ),
        });

        // Skip notification if user has no pending quests
        if (userPendingQuests.length === 0) {
          console.log(`  ⏭️  Skipping notification for user ${sub.userId} - no pending quests`);
          return false;
        }

        const payload: PushPayload = {
          title: '⚔️ REWD - Daily Quest Reminder',
          body: `You have ${userPendingQuests.length} unfinished quest${userPendingQuests.length > 1 ? 's' : ''} today!`,
          icon: '/pwa-icon-192.png',
          badge: '/pwa-icon-192.png',
          url: '/admin#daily-quests',
        };

        console.log(`  📨 Sending to user ${sub.userId}: ${userPendingQuests.length} quest${userPendingQuests.length > 1 ? 's' : ''}`);

        return sendPushNotification(
          { endpoint: sub.endpoint, p256dh: sub.p256dh, auth: sub.auth },
          payload
        );
      })
    );

    const successCount = results.filter((r) => r.status === 'fulfilled' && r.value).length;
    console.log(`✅ Successfully sent ${successCount}/${subscriptionsToNotify.length} notifications`);
  } catch (error) {
    console.error('❌ Error in notification scheduler:', error);
  }
}

// Start the scheduler - check every 5 minutes for notifications to send
export function startNotificationScheduler() {
  console.log('🚀 Starting notification scheduler (checks every 5 minutes)...');
  
  // Check immediately on startup
  checkAndSendNotifications();
  
  // Then check every 5 minutes
  setInterval(checkAndSendNotifications, 5 * 60 * 1000); // 5 minutes
}
