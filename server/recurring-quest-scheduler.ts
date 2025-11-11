import { db } from './db';
import { dailyQuests } from '@shared/schema';
import { eq, and, lte } from 'drizzle-orm';
import { nanoid } from 'nanoid';
import { calculateNextOccurrence } from './recurrence-utils';

async function checkAndCreateRecurringQuests() {
  try {
    console.log('🔄 Checking for recurring quests to create...');
    const now = new Date();
    
    // Find all templates where next_occurrence is due
    const dueTemplates = await db.query.dailyQuests.findMany({
      where: and(
        eq(dailyQuests.isTemplate, true),
        lte(dailyQuests.nextOccurrence, now)
      ),
    });
    
    console.log(`📋 Found ${dueTemplates.length} template(s) due for creation`);
    
    for (const template of dueTemplates) {
      try {
        // Create new quest instance from template
        const newQuestId = nanoid();
        await db.insert(dailyQuests).values({
          id: newQuestId,
          userId: template.userId,
          parentTemplateId: template.id, // Link to template
          title: template.title,
          notes: template.notes,
          status: 'pending',
          targetAmount: template.targetAmount,
          currentProgress: 0,
          recurrenceType: 'none', // Instances are not recurring
          isTemplate: false, // This is an instance, not a template
          timezoneOffset: template.timezoneOffset,
        });
        
        console.log(`✨ Created quest instance: "${template.title}" (ID: ${newQuestId.substring(0, 8)}...) for user ${template.userId}`);
        
        // Update template's next occurrence
        if (!template.recurrenceType || template.recurrenceType === 'none') {
          console.error(`⚠️  Template ${template.id} has invalid recurrence type, skipping`);
          continue;
        }
        
        const nextOccurrence = calculateNextOccurrence(
          template.recurrenceType,
          template.recurrenceDay,
          template.timezoneOffset || 0,
          now
        );
        
        await db.update(dailyQuests)
          .set({ nextOccurrence })
          .where(eq(dailyQuests.id, template.id));
        
        console.log(`📅 Updated template next occurrence to: ${nextOccurrence.toISOString()}`);
      } catch (error) {
        console.error(`❌ Error creating instance from template ${template.id}:`, error);
      }
    }
    
    if (dueTemplates.length === 0) {
      console.log('ℹ️  No recurring quests due at this time');
    }
  } catch (error) {
    console.error('❌ Error in recurring quest scheduler:', error);
  }
}

// Start the scheduler - check every hour for recurring quests
export function startRecurringQuestScheduler() {
  console.log('🚀 Starting recurring quest scheduler (checks every hour)...');
  
  // Check immediately on startup
  checkAndCreateRecurringQuests();
  
  // Then check every hour
  setInterval(checkAndCreateRecurringQuests, 60 * 60 * 1000); // 1 hour
}
