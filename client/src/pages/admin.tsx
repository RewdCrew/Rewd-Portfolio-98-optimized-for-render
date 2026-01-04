import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProductSchema, insertDailyQuestSchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Star, Check, X, Trash2, LogOut, Mail, Copy, Plus, Edit2, Package, BarChart3, Globe, Users, Eye, ShoppingCart, Swords, Bell, MessageCircle, Send, Moon, Sun, Zap, Sunset, Waves, TreePine, Sparkles } from "lucide-react";
import { useTheme, Theme } from "@/contexts/theme-context";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import type { Review, MerchSignup, Product, InsertProduct, Booking, DailyQuest, InsertDailyQuest, User } from "@shared/schema";
import AdminLogin from "@/components/admin-login";

const APP_VERSION = "2.1.0"; // Updated: URL-based product images for Render.com

const themeConfig: Record<Theme, { icon: JSX.Element; label: string }> = {
  light: { icon: <Moon className="w-4 h-4 mr-2" />, label: 'Dark Mode' },
  dark: { icon: <Sun className="w-4 h-4 mr-2" />, label: 'Light Mode' },
  neon: { icon: <Zap className="w-4 h-4 mr-2 text-pink-400" />, label: 'Neon Mode' },
  sunset: { icon: <Sunset className="w-4 h-4 mr-2 text-orange-400" />, label: 'Sunset Mode' },
  ocean: { icon: <Waves className="w-4 h-4 mr-2 text-cyan-400" />, label: 'Ocean Mode' },
  forest: { icon: <TreePine className="w-4 h-4 mr-2 text-green-400" />, label: 'Forest Mode' },
  synthwave: { icon: <Sparkles className="w-4 h-4 mr-2 text-purple-400" />, label: 'Synthwave Mode' },
  greyscale: { icon: <span className="w-4 h-4 mr-2 text-gray-400">🎬</span>, label: 'B&W Film' },
  xray: { icon: <span className="w-4 h-4 mr-2 text-cyan-300">☠️</span>, label: 'X-Ray Mode' },
};

function ThemeToggleButton() {
  const { theme, isSpecialTheme, toggleTheme, cycleSpecialTheme, resetToBaseTheme } = useTheme();
  const pressTimer = React.useRef<NodeJS.Timeout | null>(null);
  const isLongPress = React.useRef(false);

  const handleMouseDown = () => {
    isLongPress.current = false;
    pressTimer.current = setTimeout(() => {
      isLongPress.current = true;
      cycleSpecialTheme();
    }, 500);
  };

  const handleMouseUp = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
    if (!isLongPress.current) {
      if (isSpecialTheme) {
        resetToBaseTheme();
      } else {
        toggleTheme();
      }
    }
    isLongPress.current = false;
  };

  const handleMouseLeave = () => {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  };

  const config = themeConfig[theme];

  return (
    <Button
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleMouseDown}
      onTouchEnd={handleMouseUp}
      variant="outline"
      data-testid="admin-theme-toggle"
    >
      {config.icon} {config.label}
    </Button>
  );
}

// Daily Quests Section Component (Solo Leveling-inspired)
function DailyQuestsSection({ dailyQuests, isLoading, queryClient, toast, currentUserId, isAdmin }: {
  dailyQuests: DailyQuest[];
  isLoading: boolean;
  queryClient: any;
  toast: any;
  currentUserId: string;
  isAdmin: boolean;
}) {
  const [newQuestTitle, setNewQuestTitle] = useState("");
  const [newQuestNotes, setNewQuestNotes] = useState("");
  const [newQuestTarget, setNewQuestTarget] = useState("");
  const [selectedUserId, setSelectedUserId] = useState<string>(currentUserId);
  const [recurrenceType, setRecurrenceType] = useState<"none" | "daily" | "weekly" | "monthly">("none");
  const [recurrenceDay, setRecurrenceDay] = useState<number | null>(null);

  // Ensure non-admin users can only create quests for themselves
  useEffect(() => {
    if (!isAdmin) {
      setSelectedUserId(currentUserId);
    }
  }, [isAdmin, currentUserId]);

  // Fetch users for dropdown (only needed for admin)
  const { data: users = [] } = useQuery<Array<{ id: string; username: string }>>({
    queryKey: ["/api/admin/users"],
  });

  // Create quest mutation
  const createQuestMutation = useMutation({
    mutationFn: async (quest: InsertDailyQuest) => {
      return await apiRequest("POST", "/api/admin/daily-quests", quest);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/daily-quests"] });
      setNewQuestTitle("");
      setNewQuestNotes("");
      setNewQuestTarget("");
      toast({
        title: "Quest Created!",
        description: "New quest added to your daily tasks.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create quest.",
        variant: "destructive",
      });
    },
  });

  // Update progress mutation with optimistic updates for instant UI response
  const updateProgressMutation = useMutation({
    mutationFn: async ({ id, currentProgress }: { id: string; currentProgress: number }) => {
      return await apiRequest("PATCH", `/api/admin/daily-quests/${id}`, {
        currentProgress,
      });
    },
    onMutate: async ({ id, currentProgress }) => {
      // Cancel any outgoing refetches
      await queryClient.cancelQueries({ queryKey: ["/api/admin/daily-quests"] });
      
      // Snapshot the previous value
      const previousQuests = queryClient.getQueryData(["/api/admin/daily-quests"]);
      
      // Optimistically update to the new value
      queryClient.setQueryData(["/api/admin/daily-quests"], (old: DailyQuest[] | undefined) => {
        if (!old) return old;
        return old.map(quest => 
          quest.id === id ? { ...quest, currentProgress } : quest
        );
      });
      
      // Return context with the snapshot
      return { previousQuests };
    },
    onError: (err, variables, context) => {
      // Rollback on error
      if (context?.previousQuests) {
        queryClient.setQueryData(["/api/admin/daily-quests"], context.previousQuests);
      }
    },
    onSettled: () => {
      // Sync with server after mutation completes
      queryClient.invalidateQueries({ queryKey: ["/api/admin/daily-quests"] });
    },
  });

  // Toggle quest completion mutation
  const toggleQuestMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: string; completed: boolean }) => {
      return await apiRequest("PATCH", `/api/admin/daily-quests/${id}`, {
        status: completed ? "completed" : "pending",
        completedAt: completed ? new Date().toISOString() : null,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/daily-quests"] });
    },
  });

  // Delete quest mutation
  const deleteQuestMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/admin/daily-quests/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/daily-quests"] });
      toast({
        title: "Quest Deleted",
        description: "Quest removed from your list.",
      });
    },
  });

  const handleAddQuest = () => {
    if (!newQuestTitle.trim()) {
      toast({
        title: "Error",
        description: "Quest title is required.",
        variant: "destructive",
      });
      return;
    }

    let targetAmount = null;
    if (newQuestTarget.trim()) {
      const parsed = parseInt(newQuestTarget, 10);
      if (isNaN(parsed) || parsed <= 0) {
        toast({
          title: "Invalid Target",
          description: "Target amount must be a positive number greater than 0.",
          variant: "destructive",
        });
        return;
      }
      targetAmount = parsed;
    }

    // Get user's timezone offset in minutes
    const timezoneOffset = new Date().getTimezoneOffset();
    
    const questData = {
      title: newQuestTitle.trim(),
      notes: newQuestNotes.trim() || undefined,
      targetAmount,
      userId: selectedUserId,
      recurrenceType,
      recurrenceDay: recurrenceDay ?? undefined,
      timezoneOffset,
    };
    
    console.log("Creating quest with data:", questData);
    createQuestMutation.mutate(questData);
  };

  const handleProgressChange = (questId: string, currentProgress: number, targetAmount: number | null) => {
    const newProgress = Math.max(0, currentProgress);
    const finalProgress = targetAmount ? Math.min(newProgress, targetAmount) : newProgress;
    updateProgressMutation.mutate({ id: questId, currentProgress: finalProgress });
  };

  // Helper function to get username by userId
  const getUsernameById = (userId: string): string => {
    const user = users.find(u => u.id === userId);
    return user?.username || "Unknown User";
  };

  const pendingQuests = dailyQuests.filter(q => q.status === "pending");
  const completedQuests = dailyQuests.filter(q => q.status === "completed");

  return (
    <div className="space-y-8">
      {/* Add New Quest Card */}
      <Card className="border-2 border-rewd-red/20 shadow-xl" data-testid="add-quest-card">
        <CardHeader>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Plus className="w-5 h-5 text-rewd-red" />
            Add New Quest
          </h3>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Only show user selection dropdown for admin users */}
          {isAdmin && (
            <div>
              <Label htmlFor="assign-user">Assign To *</Label>
              <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                <SelectTrigger className="mt-2" data-testid="select-assign-user">
                  <SelectValue placeholder="Select user..." />
                </SelectTrigger>
                <SelectContent>
                  {users.map((user) => (
                    <SelectItem key={user.id} value={user.id} data-testid={`option-user-${user.id}`}>
                      {user.username}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-1">
                Choose which team member this quest is for
              </p>
            </div>
          )}
          <div>
            <Label htmlFor="quest-title">Quest Title *</Label>
            <Input
              id="quest-title"
              value={newQuestTitle}
              onChange={(e) => setNewQuestTitle(e.target.value)}
              placeholder="Do push-ups"
              className="mt-2"
              data-testid="input-quest-title"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleAddQuest();
                }
              }}
            />
          </div>
          <div>
            <Label htmlFor="quest-target">Target Amount (Optional)</Label>
            <Input
              id="quest-target"
              type="number"
              value={newQuestTarget}
              onChange={(e) => setNewQuestTarget(e.target.value)}
              placeholder="e.g., 100 push-ups"
              className="mt-2"
              data-testid="input-quest-target"
              min="1"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Set a target amount to track progress (e.g., 100 push-ups, 10 rounds)
            </p>
          </div>
          <div>
            <Label htmlFor="quest-notes">Notes (Optional)</Label>
            <Textarea
              id="quest-notes"
              value={newQuestNotes}
              onChange={(e) => setNewQuestNotes(e.target.value)}
              placeholder="Additional details about this quest..."
              className="mt-2 min-h-[80px]"
              data-testid="input-quest-notes"
            />
          </div>
          
          {/* Recurrence Options */}
          <div>
            <Label htmlFor="recurrence-type">Recurrence</Label>
            <Select 
              value={recurrenceType} 
              onValueChange={(value: "none" | "daily" | "weekly" | "monthly") => {
                setRecurrenceType(value);
                // Reset recurrence day when changing type
                if (value === "none" || value === "daily") {
                  setRecurrenceDay(null);
                } else if (value === "weekly" && recurrenceDay === null) {
                  setRecurrenceDay(1); // Default to Monday for weekly
                } else if (value === "monthly" && recurrenceDay === null) {
                  setRecurrenceDay(1); // Default to 1st of month
                }
              }}
            >
              <SelectTrigger className="mt-2" data-testid="select-recurrence-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none" data-testid="option-recurrence-none">No Recurrence (One-time)</SelectItem>
                <SelectItem value="daily" data-testid="option-recurrence-daily">Daily</SelectItem>
                <SelectItem value="weekly" data-testid="option-recurrence-weekly">Weekly</SelectItem>
                <SelectItem value="monthly" data-testid="option-recurrence-monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground mt-1">
              {recurrenceType === "none" && "This quest will appear once"}
              {recurrenceType === "daily" && "This quest will appear every day at midnight"}
              {recurrenceType === "weekly" && "This quest will appear on the selected day each week"}
              {recurrenceType === "monthly" && "This quest will appear on the selected day each month"}
            </p>
          </div>
          
          {/* Day Selector for Weekly */}
          {recurrenceType === "weekly" && (
            <div>
              <Label htmlFor="weekly-day">Day of Week</Label>
              <Select 
                value={recurrenceDay?.toString() || "1"} 
                onValueChange={(value) => setRecurrenceDay(parseInt(value))}
              >
                <SelectTrigger className="mt-2" data-testid="select-weekly-day">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0" data-testid="option-day-sunday">Sunday</SelectItem>
                  <SelectItem value="1" data-testid="option-day-monday">Monday</SelectItem>
                  <SelectItem value="2" data-testid="option-day-tuesday">Tuesday</SelectItem>
                  <SelectItem value="3" data-testid="option-day-wednesday">Wednesday</SelectItem>
                  <SelectItem value="4" data-testid="option-day-thursday">Thursday</SelectItem>
                  <SelectItem value="5" data-testid="option-day-friday">Friday</SelectItem>
                  <SelectItem value="6" data-testid="option-day-saturday">Saturday</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}
          
          {/* Day Selector for Monthly */}
          {recurrenceType === "monthly" && (
            <div>
              <Label htmlFor="monthly-day">Day of Month</Label>
              <Select 
                value={recurrenceDay?.toString() || "1"} 
                onValueChange={(value) => setRecurrenceDay(parseInt(value))}
              >
                <SelectTrigger className="mt-2" data-testid="select-monthly-day">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                    <SelectItem key={day} value={day.toString()} data-testid={`option-day-${day}`}>
                      {day}{day === 1 ? 'st' : day === 2 ? 'nd' : day === 3 ? 'rd' : 'th'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-1">
                Note: If the month doesn't have this day (e.g., Feb 31), it will skip to the next valid month
              </p>
            </div>
          )}
          
          <Button
            onClick={handleAddQuest}
            disabled={createQuestMutation.isPending}
            className="w-full bg-rewd-red hover:bg-rewd-red/90"
            data-testid="button-add-quest"
          >
            {createQuestMutation.isPending ? "Creating..." : "⚔️ Create Quest"}
          </Button>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <NotificationSettings toast={toast} queryClient={queryClient} />

      {/* Quest Lists */}
      {isLoading ? (
        <Card data-testid="quests-loading">
          <CardContent className="p-6 text-center text-muted-foreground">
            Loading quests...
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Quests */}
          <Card className="shadow-xl" data-testid="pending-quests-card">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Swords className="w-5 h-5 text-orange-500" />
                Active Quests ({pendingQuests.length})
              </h3>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingQuests.length === 0 ? (
                <p className="text-center text-muted-foreground py-8" data-testid="no-pending-quests">
                  No active quests. Add some above!
                </p>
              ) : (
                pendingQuests.map((quest) => {
                  const current = quest.currentProgress || 0;
                  const target = quest.targetAmount;
                  const remaining = target ? Math.max(0, target - current) : null;
                  const progressPercent = target ? Math.min(100, (current / target) * 100) : 0;
                  
                  return (
                    <div
                      key={quest.id}
                      className="flex flex-col gap-3 p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg border-2 border-orange-200 dark:border-orange-800 hover:shadow-md transition-all"
                      data-testid={`quest-pending-${quest.id}`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => toggleQuestMutation.mutate({ id: quest.id, completed: true })}
                          className="mt-0.5 w-6 h-6 rounded border-2 border-orange-500 hover:bg-orange-100 dark:hover:bg-orange-900/50 flex-shrink-0"
                          data-testid={`button-complete-${quest.id}`}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-medium" data-testid={`quest-title-${quest.id}`}>{quest.title}</h4>
                            <Badge variant="outline" className="text-xs" data-testid={`quest-user-${quest.id}`}>
                              👤 {getUsernameById(quest.userId)}
                            </Badge>
                            {quest.parentTemplateId && (
                              <Badge variant="secondary" className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-700" data-testid={`quest-recurring-${quest.id}`}>
                                🔄 Recurring
                              </Badge>
                            )}
                          </div>
                          {quest.notes && (
                            <p className="text-sm text-muted-foreground mt-1" data-testid={`quest-notes-${quest.id}`}>
                              {quest.notes}
                            </p>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteQuestMutation.mutate(quest.id)}
                          className="hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600"
                          data-testid={`button-delete-${quest.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      {/* Progress Tracking */}
                      {target && (
                        <div className="space-y-2 pl-9">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-orange-700 dark:text-orange-400">
                              Progress: {current} / {target}
                            </span>
                            <span className="text-muted-foreground">
                              {remaining} remaining
                            </span>
                          </div>
                          
                          {/* Progress Bar */}
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                            <div 
                              className="bg-orange-500 h-full transition-all duration-300"
                              style={{ width: `${progressPercent}%` }}
                              data-testid={`progress-bar-${quest.id}`}
                            />
                          </div>
                          
                          {/* Progress Controls */}
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleProgressChange(quest.id, current - 1, target)}
                              disabled={current <= 0}
                              className="h-8 px-2"
                              data-testid={`button-decrease-${quest.id}`}
                            >
                              −
                            </Button>
                            <Input
                              type="number"
                              value={current}
                              onChange={(e) => {
                                const val = parseInt(e.target.value, 10);
                                if (!isNaN(val)) {
                                  handleProgressChange(quest.id, val, target);
                                }
                              }}
                              className="h-8 text-center w-20"
                              data-testid={`input-progress-${quest.id}`}
                              min="0"
                              max={target || undefined}
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleProgressChange(quest.id, current + 1, target)}
                              disabled={current >= target}
                              className="h-8 px-2"
                              data-testid={`button-increase-${quest.id}`}
                            >
                              +
                            </Button>
                            <span className="text-sm text-muted-foreground ml-2">
                              ({Math.round(progressPercent)}%)
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>

          {/* Completed Quests */}
          <Card className="shadow-xl" data-testid="completed-quests-card">
            <CardHeader>
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Check className="w-5 h-5 text-green-500" />
                Completed Quests ({completedQuests.length})
              </h3>
            </CardHeader>
            <CardContent className="space-y-3">
              {completedQuests.length === 0 ? (
                <p className="text-center text-muted-foreground py-8" data-testid="no-completed-quests">
                  No completed quests yet. Get leveling up!
                </p>
              ) : (
                completedQuests.map((quest) => {
                  const current = quest.currentProgress || 0;
                  const target = quest.targetAmount;
                  
                  return (
                    <div
                      key={quest.id}
                      className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border-2 border-green-200 dark:border-green-800 hover:shadow-md transition-all opacity-75"
                      data-testid={`quest-completed-${quest.id}`}
                    >
                      <button
                        onClick={() => toggleQuestMutation.mutate({ id: quest.id, completed: false })}
                        className="mt-0.5 w-6 h-6 rounded border-2 border-green-500 bg-green-500 hover:bg-green-600 flex-shrink-0 flex items-center justify-center"
                        data-testid={`button-uncomplete-${quest.id}`}
                      >
                        <Check className="w-4 h-4 text-white" />
                      </button>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-medium line-through" data-testid={`quest-completed-title-${quest.id}`}>
                            {quest.title}
                          </h4>
                          <Badge variant="outline" className="text-xs" data-testid={`quest-completed-user-${quest.id}`}>
                            👤 {getUsernameById(quest.userId)}
                          </Badge>
                        </div>
                        {quest.notes && (
                          <p className="text-sm text-muted-foreground mt-1 line-through" data-testid={`quest-completed-notes-${quest.id}`}>
                            {quest.notes}
                          </p>
                        )}
                        {target && (
                          <p className="text-xs text-green-600 dark:text-green-400 mt-1" data-testid={`quest-completed-progress-${quest.id}`}>
                            🎯 Final: {current} / {target} ({Math.round((current / target) * 100)}%)
                          </p>
                        )}
                        {quest.completedAt && (
                          <p className="text-xs text-green-600 dark:text-green-400 mt-1" data-testid={`quest-completed-at-${quest.id}`}>
                            ✓ Completed {new Date(quest.completedAt).toLocaleString()}
                          </p>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteQuestMutation.mutate(quest.id)}
                        className="hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600"
                        data-testid={`button-delete-completed-${quest.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Quest Stats */}
      {dailyQuests.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground mb-1">Total Quests</p>
              <p className="text-3xl font-bold text-rewd-red" data-testid="total-quests">
                {dailyQuests.length}
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground mb-1">Active</p>
              <p className="text-3xl font-bold text-orange-500" data-testid="active-quests">
                {pendingQuests.length}
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardContent className="p-6 text-center">
              <p className="text-sm text-muted-foreground mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-500" data-testid="completed-quests-count">
                {completedQuests.length}
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

// Notification Settings Component for Daily Quest Reminders
function NotificationSettings({ toast, queryClient }: { toast: any; queryClient: any }) {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission>("default");
  const [notificationTime, setNotificationTime] = useState("09:00");
  const [isLoading, setIsLoading] = useState(false);
  const [subscriptionEndpoint, setSubscriptionEndpoint] = useState<string | null>(null);

  // Debug: fetch subscriptions from database
  const { data: subscriptions = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/push/subscriptions"],
    enabled: isSubscribed,
  });

  useEffect(() => {
    // Check if push notifications are supported
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      setIsSupported(true);
      setPermission(Notification.permission);
      
      // Check if already subscribed
      checkSubscriptionStatus();
    }
  }, []);

  // Fetch saved notification time when subscribed
  useEffect(() => {
    if (isSubscribed && subscriptionEndpoint) {
      fetchNotificationTime();
    }
  }, [isSubscribed, subscriptionEndpoint]);

  const checkSubscriptionStatus = async () => {
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      setIsSubscribed(!!subscription);
      if (subscription) {
        setSubscriptionEndpoint(subscription.endpoint);
      }
    } catch (error) {
      console.error('Error checking subscription status:', error);
    }
  };

  const fetchNotificationTime = async () => {
    if (!subscriptionEndpoint) return;
    
    try {
      const response = await fetch(`/api/push/subscription/${encodeURIComponent(subscriptionEndpoint)}`);
      if (response.ok) {
        const data = await response.json();
        setNotificationTime(data.notificationTime || "09:00");
      }
    } catch (error) {
      console.error('Error fetching notification time:', error);
    }
  };

  const updateNotificationTime = async (newTime: string) => {
    if (!subscriptionEndpoint) return;
    
    try {
      const response = await fetch(`/api/push/subscription/${encodeURIComponent(subscriptionEndpoint)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notificationTime: newTime }),
      });

      if (response.ok) {
        toast({
          title: "Time Updated",
          description: `You'll now receive reminders at ${newTime}`,
        });
        queryClient.invalidateQueries({ queryKey: ["/api/admin/push/subscriptions"] });
      } else {
        throw new Error('Failed to update');
      }
    } catch (error) {
      console.error('Error updating notification time:', error);
      toast({
        title: "Update Failed",
        description: "Failed to update notification time. Please try again.",
        variant: "destructive",
      });
    }
  };

  const requestPermissionAndSubscribe = async () => {
    if (!isSupported) {
      toast({
        title: "Not Supported",
        description: "Push notifications are not supported in this browser.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      // Request permission
      const permission = await Notification.requestPermission();
      setPermission(permission);

      if (permission !== 'granted') {
        toast({
          title: "Permission Denied",
          description: "Please enable notifications in your browser settings.",
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      // Get service worker registration
      const registration = await navigator.serviceWorker.ready;

      // Fetch VAPID public key from server
      const vapidResponse = await fetch('/api/push/vapid-public-key');
      const { publicKey: vapidPublicKey } = await vapidResponse.json();

      // Subscribe to push notifications
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
      });

      // Send subscription to server
      await apiRequest("POST", "/api/push/subscribe", {
        endpoint: subscription.endpoint,
        p256dh: arrayBufferToBase64(subscription.getKey('p256dh')!),
        auth: arrayBufferToBase64(subscription.getKey('auth')!),
        userAgent: navigator.userAgent,
        notificationTime,
        timezoneOffset: new Date().getTimezoneOffset(), // Minutes offset from UTC (negative for ahead of UTC)
        enabled: true,
      });

      setIsSubscribed(true);
      setSubscriptionEndpoint(subscription.endpoint);
      toast({
        title: "Subscribed!",
        description: "You'll receive daily quest reminders at " + notificationTime,
      });
    } catch (error) {
      console.error('Error subscribing to push notifications:', error);
      toast({
        title: "Subscription Failed",
        description: "Failed to enable notifications. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const unsubscribe = async () => {
    setIsLoading(true);
    try {
      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.getSubscription();
      
      if (subscription) {
        await subscription.unsubscribe();
        
        // Remove from server
        await apiRequest("POST", "/api/push/unsubscribe", {
          endpoint: subscription.endpoint,
        });
      }

      setIsSubscribed(false);
      toast({
        title: "Unsubscribed",
        description: "You won't receive quest reminder notifications anymore.",
      });
    } catch (error) {
      console.error('Error unsubscribing:', error);
      toast({
        title: "Error",
        description: "Failed to unsubscribe. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function to convert VAPID key
  const urlBase64ToUint8Array = (base64String: string) => {
    const padding = '='.repeat((4 - base64String.length % 4) % 4);
    const base64 = (base64String + padding)
      .replace(/\-/g, '+')
      .replace(/_/g, '/');

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  const arrayBufferToBase64 = (buffer: ArrayBuffer) => {
    const bytes = new Uint8Array(buffer);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return window.btoa(binary);
  };

  if (!isSupported) {
    return null; // Don't show if not supported
  }

  return (
    <Card className="border-2 border-blue-500/20 shadow-xl" data-testid="notification-settings-card">
      <CardHeader>
        <h3 className="text-xl font-bold flex items-center gap-2">
          <Bell className="w-5 h-5 text-blue-500" />
          Quest Reminder Notifications
        </h3>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Get daily reminders to complete your quests. Works even when the app is closed!
        </p>
        
        {permission === 'denied' && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <p className="text-sm text-red-500">
              Notifications are blocked. Please enable them in your browser settings.
            </p>
          </div>
        )}

        {!isSubscribed ? (
          <div className="space-y-4">
            <div>
              <Label htmlFor="notification-time">Reminder Time</Label>
              <Input
                id="notification-time"
                type="time"
                value={notificationTime}
                onChange={(e) => setNotificationTime(e.target.value)}
                className="mt-2"
                data-testid="input-notification-time"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Choose when you want to receive daily quest reminders
              </p>
            </div>

            <Button
              onClick={requestPermissionAndSubscribe}
              disabled={isLoading || permission === 'denied'}
              className="w-full bg-blue-500 hover:bg-blue-600"
              data-testid="button-subscribe-notifications"
            >
              {isLoading ? "Subscribing..." : "🔔 Enable Notifications"}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
              <p className="text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
                <Check className="w-4 h-4" />
                Notifications enabled! You'll receive reminders at {notificationTime}
              </p>
            </div>

            <div>
              <Label htmlFor="notification-time-update">Change Reminder Time</Label>
              <div className="flex gap-2 mt-2">
                <Input
                  id="notification-time-update"
                  type="time"
                  value={notificationTime}
                  onChange={(e) => setNotificationTime(e.target.value)}
                  className="flex-1"
                  data-testid="input-notification-time-update"
                />
                <Button
                  onClick={() => updateNotificationTime(notificationTime)}
                  size="sm"
                  data-testid="button-update-notification-time"
                >
                  Update
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Change when you want to receive daily quest reminders
              </p>
            </div>

            <Button
              onClick={async () => {
                try {
                  const registration = await navigator.serviceWorker.ready;
                  const subscription = await registration.pushManager.getSubscription();
                  
                  if (subscription) {
                    // Get the subscription ID from the server
                    const response = await fetch('/api/admin/push/send-reminders', {
                      method: 'POST',
                    });
                    
                    if (response.ok) {
                      toast({
                        title: "Test Sent!",
                        description: "Check your device for a notification in a few seconds.",
                      });
                    } else {
                      toast({
                        title: "Error",
                        description: "Failed to send test notification.",
                        variant: "destructive",
                      });
                    }
                  }
                } catch (error) {
                  console.error('Error sending test:', error);
                  toast({
                    title: "Error",
                    description: "Failed to send test notification.",
                    variant: "destructive",
                  });
                }
              }}
              className="w-full bg-blue-500 hover:bg-blue-600"
              data-testid="button-test-notification"
            >
              🧪 Send Test Notification
            </Button>

            <Button
              onClick={unsubscribe}
              disabled={isLoading}
              variant="outline"
              className="w-full"
              data-testid="button-unsubscribe-notifications"
            >
              {isLoading ? "Unsubscribing..." : "Disable Notifications"}
            </Button>

            {/* Debug info */}
            {subscriptions.length > 0 && (
              <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs">
                <p className="font-semibold mb-2">Debug Info:</p>
                {subscriptions.map((sub: any, idx: number) => (
                  <div key={idx} className="mb-2">
                    <p>Time in DB: <span className="font-mono">{sub.notificationTime}</span></p>
                    <p>Enabled: {sub.enabled ? "✅" : "❌"}</p>
                    <p>Created: {new Date(sub.createdAt).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Admin Chat Section Component
function AdminChatSection({ currentUserId, currentUsername }: { currentUserId: string; currentUsername: string }) {
  const [message, setMessage] = useState("");
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: messages = [], isLoading } = useQuery<Array<{
    id: string;
    senderId: string;
    senderUsername: string;
    message: string;
    createdAt: string;
  }>>({
    queryKey: ["/api/admin/chat"],
    refetchInterval: 5000,
  });

  const sendMessageMutation = useMutation({
    mutationFn: async (message: string) => {
      return await apiRequest("POST", "/api/admin/chat", { message });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/chat"] });
      setMessage("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message.",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessageMutation.mutate(message.trim());
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  let lastDate = "";

  return (
    <Card className="max-w-2xl mx-auto h-[500px] flex flex-col">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          Team Chat
        </CardTitle>
        <CardDescription>
          Communicate with your team members in real-time
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col overflow-hidden p-4">
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2" data-testid="chat-messages-container">
          {isLoading ? (
            <div className="text-center text-muted-foreground">Loading messages...</div>
          ) : messages.length === 0 ? (
            <div className="text-center text-muted-foreground py-8">
              No messages yet. Start the conversation!
            </div>
          ) : (
            messages.map((msg) => {
              const messageDate = formatDate(msg.createdAt);
              const showDateDivider = messageDate !== lastDate;
              lastDate = messageDate;
              const isOwnMessage = msg.senderId === currentUserId;

              return (
                <div key={msg.id}>
                  {showDateDivider && (
                    <div className="text-center text-xs text-muted-foreground my-4">
                      {messageDate}
                    </div>
                  )}
                  <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-2 ${
                        isOwnMessage
                          ? 'bg-rewd-red text-white'
                          : 'bg-muted'
                      }`}
                      data-testid={`chat-message-${msg.id}`}
                    >
                      {!isOwnMessage && (
                        <div className="text-xs font-semibold mb-1 opacity-80">
                          {msg.senderUsername}
                        </div>
                      )}
                      <div className="break-words">{msg.message}</div>
                      <div className={`text-xs mt-1 ${isOwnMessage ? 'text-white/70' : 'text-muted-foreground'}`}>
                        {formatTime(msg.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2 flex-shrink-0">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1"
            data-testid="chat-message-input"
            disabled={sendMessageMutation.isPending}
          />
          <Button
            type="submit"
            disabled={!message.trim() || sendMessageMutation.isPending}
            data-testid="chat-send-button"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function AdminPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [currentUsername, setCurrentUsername] = useState<string>("");

  // Function to validate session with the server
  const validateSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (!res.ok) {
        // Session expired or invalid - log out
        console.log('Session invalid, logging out...');
        localStorage.removeItem('admin_authenticated');
        setIsAuthenticated(false);
        setIsAdmin(false);
        setCurrentUserId('');
        setCurrentUsername('');
        return false;
      }
      const data = await res.json();
      if (data.isAdmin !== undefined) {
        setIsAdmin(data.isAdmin);
        setCurrentUserId(data.id);
        setCurrentUsername(data.username || '');
        console.log('Session validated, user:', data.username);
      }
      return true;
    } catch (err) {
      console.error('Failed to validate session:', err);
      localStorage.removeItem('admin_authenticated');
      setIsAuthenticated(false);
      return false;
    }
  };

  // Check authentication status and admin status from API on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      validateSession();
    }
  }, []);

  // Revalidate session when window regains focus
  useEffect(() => {
    const handleFocus = async () => {
      if (isAuthenticated) {
        const isValid = await validateSession();
        if (isValid) {
          // Session still valid - refetch all queries
          queryClient.invalidateQueries();
        }
      }
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [isAuthenticated, queryClient]);

  // ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURNS
  const { data: pendingReviews = [], isLoading, error } = useQuery<Review[]>({
    queryKey: ["/api/admin/reviews/pending"],
    retry: 1,
    enabled: isAuthenticated, // Only run query when authenticated
  });

  const { data: merchSignups = [], isLoading: merchLoading, error: merchError } = useQuery<MerchSignup[]>({
    queryKey: ["/api/admin/merch-signups"],
    retry: 1,
    enabled: isAuthenticated, // Only run query when authenticated
  });

  const { data: approvedReviews = [], isLoading: approvedLoading, error: approvedError } = useQuery<Review[]>({
    queryKey: ["/api/reviews"], // This gets approved reviews
    retry: 1,
    enabled: isAuthenticated,
  });

  const { data: products = [], isLoading: productsLoading, error: productsError } = useQuery<Product[]>({
    queryKey: ["/api/products"],
    retry: 1,
    enabled: isAuthenticated,
  });

  const { data: bookings = [], isLoading: bookingsLoading, error: bookingsError } = useQuery<Booking[]>({
    queryKey: ["/api/bookings"],
    retry: 1,
    enabled: isAuthenticated,
  });

  // Fetch visitor statistics
  const { data: visitStats, isLoading: statsLoading } = useQuery<{
    totalVisits: number;
    uniqueVisitors: number;
    visitsByCountry: { country: string; count: number; countryCode: string | null }[];
    visitsByCity: { city: string; country: string; count: number }[];
    recentVisits: any[];
  }>({
    queryKey: ["/api/admin/visit-stats"],
    retry: 1,
    enabled: isAuthenticated,
  });

  // Fetch cart analytics
  const { data: cartAnalytics, isLoading: cartLoading } = useQuery<{
    totalAddedToCart: number;
    uniqueSessions: number;
    popularProducts: { productId: string; productName: string; timesAdded: number }[];
    recentCartEvents: any[];
  }>({
    queryKey: ["/api/admin/cart-analytics"],
    retry: 1,
    enabled: isAuthenticated,
  });

  // Fetch daily quests
  const { data: dailyQuests = [], isLoading: questsLoading } = useQuery<DailyQuest[]>({
    queryKey: ["/api/admin/daily-quests"],
    retry: 1,
    enabled: isAuthenticated,
  });

  // Fetch users for user management (admin only)
  const { data: users = [] } = useQuery<Array<{ id: string; username: string }>>({
    queryKey: ["/api/admin/users"],
    retry: 1,
    enabled: isAuthenticated && isAdmin,
  });

  // Calculate unread bookings count
  const unreadBookingsCount = bookings.filter(booking => !booking.isRead).length;

  // Handle query errors
  useEffect(() => {
    if (error && isAuthenticated) {
      console.error('Failed to load pending reviews:', error);
      toast({
        title: "Loading Error",
        description: "Failed to load pending reviews",
        variant: "destructive",
      });
    }
    if (merchError && isAuthenticated) {
      console.error('Failed to load merch signups:', merchError);
      toast({
        title: "Loading Error",
        description: "Failed to load merch signups",
        variant: "destructive",
      });
    }
    if (approvedError && isAuthenticated) {
      console.error('Failed to load approved reviews:', approvedError);
      toast({
        title: "Loading Error", 
        description: "Failed to load approved reviews",
        variant: "destructive",
      });
    }
    if (productsError && isAuthenticated) {
      console.error('Failed to load products:', productsError);
      toast({
        title: "Loading Error",
        description: "Failed to load products",
        variant: "destructive",
      });
    }
    if (bookingsError && isAuthenticated) {
      console.error('Failed to load bookings:', bookingsError);
      toast({
        title: "Loading Error",
        description: "Failed to load bookings",
        variant: "destructive",
      });
    }
  }, [error, merchError, approvedError, productsError, bookingsError, toast, isAuthenticated]);

  const approveMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      const response = await apiRequest("POST", `/api/admin/reviews/${reviewId}/approve`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({
        title: "Review approved!",
        description: "The review is now visible to visitors.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to approve review",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      const response = await apiRequest("DELETE", `/api/admin/reviews/${reviewId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({
        title: "Review deleted",
        description: "The review has been removed.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive",
      });
    },
  });

  const unapproveMutation = useMutation({
    mutationFn: async (reviewId: string) => {
      const response = await apiRequest("POST", `/api/admin/reviews/${reviewId}/unapprove`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews/pending"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({
        title: "Review moved to pending",
        description: "The review has been unpublished.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to unapprove review",
        variant: "destructive",
      });
    },
  });

  const createProductMutation = useMutation({
    mutationFn: async (productData: InsertProduct) => {
      const response = await apiRequest("POST", "/api/admin/products", productData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Success",
        description: "Product created successfully",
      });
    },
    onError: (error) => {
      console.error('Error creating product:', error);
      toast({
        title: "Error",
        description: "Failed to create product",
        variant: "destructive",
      });
    },
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ productId, productData }: { productId: string; productData: InsertProduct }) => {
      const response = await apiRequest("PUT", `/api/admin/products/${productId}`, productData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Success",
        description: "Product updated successfully",
      });
    },
    onError: (error) => {
      console.error('Error updating product:', error);
      toast({
        title: "Error",
        description: "Failed to update product",
        variant: "destructive",
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (productId: string) => {
      const response = await apiRequest("DELETE", `/api/admin/products/${productId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Success",
        description: "Product deleted successfully",
      });
    },
    onError: (error) => {
      console.error('Error deleting product:', error);
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive",
      });
    },
  });

  const updateBookingStatusMutation = useMutation({
    mutationFn: async ({ bookingId, status }: { bookingId: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/bookings/${bookingId}/status`, { status });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Success",
        description: "Booking status updated successfully",
      });
    },
    onError: (error) => {
      console.error('Error updating booking status:', error);
      toast({
        title: "Error",
        description: "Failed to update booking status",
        variant: "destructive",
      });
    },
  });

  const deleteBookingMutation = useMutation({
    mutationFn: async (bookingId: string) => {
      const response = await apiRequest("DELETE", `/api/bookings/${bookingId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Booking deleted",
        description: "The booking request has been removed.",
      });
    },
    onError: (error) => {
      console.error('Error deleting booking:', error);
      toast({
        title: "Error",
        description: "Failed to delete booking",
        variant: "destructive",
      });
    },
  });

  const deleteEmailMutation = useMutation({
    mutationFn: async (signupId: string) => {
      const response = await apiRequest("DELETE", `/api/admin/merch-signups/${signupId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/merch-signups"] });
      toast({
        title: "Email removed",
        description: "The email has been removed from the list.",
      });
    },
    onError: (error) => {
      console.error('Error deleting email:', error);
      toast({
        title: "Error",
        description: "Failed to remove email",
        variant: "destructive",
      });
    },
  });

  // Auto-mark bookings as read when viewed
  useEffect(() => {
    if (isAuthenticated && bookings.length > 0) {
      const unreadIds = bookings.filter(b => !b.isRead).map(b => b.id);
      if (unreadIds.length > 0) {
        // Mark as read after a short delay (so user sees the notification first)
        const timer = setTimeout(async () => {
          try {
            await apiRequest("POST", "/api/bookings/mark-read", { ids: unreadIds });
            queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
          } catch (error) {
            console.error('Error marking bookings as read:', error);
            toast({
              title: "Warning",
              description: "Failed to mark bookings as read. Please refresh the page.",
              variant: "destructive",
            });
          }
        }, 2000); // 2 second delay to let user see the badge
        
        return () => clearTimeout(timer);
      }
    }
  }, [isAuthenticated, bookings, queryClient, toast]);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    setIsAuthenticated(false);
    toast({
      title: "Logged out",
      description: "You have been logged out of the admin panel.",
    });
  };

  // Add debug logging
  console.log('Admin page state:', {
    isAuthenticated,
    isLoading,
    error: error?.message,
    pendingReviewsCount: Array.isArray(pendingReviews) ? pendingReviews.length : 0
  });

  // Show login form if not authenticated
  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleString();
  };

  // Handle error state
  if (error) {
    return (
      <div className="min-h-screen bg-background dark:bg-rewd-black py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-center text-red-600">
            Admin Panel Error
          </h1>
          <Card className="mb-6">
            <CardContent className="p-6">
              <p className="text-red-600 mb-4">
                Failed to load admin data: {error.message}
              </p>
              <Button 
                onClick={() => window.location.reload()} 
                className="bg-rewd-red hover:bg-red-700"
              >
                Retry
              </Button>
            </CardContent>
          </Card>
          <div className="text-center">
            <Button
              onClick={() => window.location.href = '/'}
              variant="outline"
            >
              Back to Site
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background dark:bg-rewd-black py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl font-bold mb-8 text-center">Review Admin</h1>
          <div className="text-center text-muted-foreground">Loading pending reviews...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background dark:bg-rewd-black py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-foreground flex-1 text-center" data-testid="admin-title">
            Review Admin
          </h1>
          <span className="text-sm text-gray-500 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full whitespace-nowrap" data-testid="app-version">
            v{APP_VERSION}
          </span>
        </div>

        <Tabs defaultValue="statistics" className="w-full">
          <TabsList className={`grid w-full ${isAdmin ? 'grid-cols-9' : 'grid-cols-8'} gap-2 mb-8`}>
            <TabsTrigger value="statistics" className="flex items-center gap-1 px-2" data-testid="tab-statistics">
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Statistics</span>
            </TabsTrigger>
            <TabsTrigger value="quests" className="flex items-center gap-1 px-2" data-testid="tab-quests">
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline">Quests</span>
            </TabsTrigger>
            <TabsTrigger value="pending" className="flex items-center gap-1 px-2" data-testid="tab-pending">
              <Star className="w-4 h-4" />
              <span className="hidden sm:inline">Pending ({pendingReviews.length})</span>
              <span className="sm:hidden">({pendingReviews.length})</span>
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-1 px-2" data-testid="tab-products">
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">Products</span>
            </TabsTrigger>
            <TabsTrigger value="published" className="flex items-center gap-1 px-2" data-testid="tab-published">
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline">Published</span>
            </TabsTrigger>
            <TabsTrigger value="emails" className="flex items-center gap-1 px-2" data-testid="tab-emails">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">Emails</span>
            </TabsTrigger>
            <TabsTrigger value="bookings" className="flex items-center gap-1 px-2 relative" data-testid="tab-bookings">
              📅 <span className="hidden sm:inline">Bookings</span>
              {unreadBookingsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rewd-red text-white text-xs px-1.5 py-0.5 rounded-full">
                  {unreadBookingsCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center gap-1 px-2" data-testid="tab-chat">
              <MessageCircle className="w-4 h-4" />
              <span className="hidden sm:inline">Chat</span>
            </TabsTrigger>
            {isAdmin && (
              <TabsTrigger value="users" className="flex items-center gap-1 px-2" data-testid="tab-users">
                <Users className="w-4 h-4" />
                <span className="hidden sm:inline">Users</span>
              </TabsTrigger>
            )}
          </TabsList>

          {/* Statistics Tab */}
          <TabsContent value="statistics">
            <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3" data-testid="statistics-title">
              <BarChart3 className="w-8 h-8 text-rewd-red" />
              📊 Visitor Statistics
            </h2>
          
          {statsLoading ? (
            <Card data-testid="stats-loading">
              <CardContent className="p-6 text-center text-muted-foreground">
                Loading statistics...
              </CardContent>
            </Card>
          ) : !visitStats ? (
            <Card data-testid="no-stats">
              <CardContent className="p-6 text-center text-muted-foreground">
                No visitor data yet.
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="shadow-lg" data-testid="total-visits-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Total Visits</p>
                        <p className="text-3xl font-bold text-rewd-red" data-testid="total-visits">
                          {visitStats.totalVisits}
                        </p>
                      </div>
                      <Eye className="w-12 h-12 text-rewd-red opacity-20" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg" data-testid="unique-visitors-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Unique Visitors</p>
                        <p className="text-3xl font-bold text-blue-600" data-testid="unique-visitors">
                          {visitStats.uniqueVisitors}
                        </p>
                      </div>
                      <Users className="w-12 h-12 text-blue-600 opacity-20" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-lg" data-testid="countries-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Countries</p>
                        <p className="text-3xl font-bold text-green-600" data-testid="countries-count">
                          {visitStats.visitsByCountry.length}
                        </p>
                      </div>
                      <Globe className="w-12 h-12 text-green-600 opacity-20" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Visits by Country */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {visitStats.visitsByCountry.length > 0 && (
                  <Card className="shadow-lg" data-testid="countries-list">
                    <CardHeader>
                      <h3 className="font-bold text-lg flex items-center">
                        <Globe className="w-5 h-5 mr-2 text-rewd-red" />
                        Visits by Country
                      </h3>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {visitStats.visitsByCountry.slice(0, 10).map((country, index) => (
                          <div 
                            key={index} 
                            className="flex items-center justify-between p-3 bg-card rounded-lg hover:bg-muted/50 transition-colors"
                            data-testid={`country-${index}`}
                          >
                            <div className="flex items-center gap-3">
                              {country.countryCode && (
                                <span className="text-2xl" data-testid={`flag-${index}`}>
                                  {String.fromCodePoint(...country.countryCode.split('').map(c => 127397 + c.charCodeAt(0)))}
                                </span>
                              )}
                              <span className="font-medium" data-testid={`country-name-${index}`}>
                                {country.country}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="bg-rewd-red/10 px-3 py-1 rounded-full">
                                <span className="text-rewd-red font-bold" data-testid={`country-count-${index}`}>
                                  {country.count}
                                </span>
                              </div>
                              <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div 
                                  className="bg-rewd-red h-2 rounded-full transition-all"
                                  style={{ 
                                    width: `${(country.count / visitStats.totalVisits) * 100}%` 
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Visits by City */}
                {visitStats.visitsByCity.length > 0 && (
                  <Card className="shadow-lg" data-testid="cities-list">
                    <CardHeader>
                      <h3 className="font-bold text-lg flex items-center">
                        📍 Visits by City
                      </h3>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {visitStats.visitsByCity.slice(0, 10).map((city, index) => (
                          <div 
                            key={index} 
                            className="flex items-center justify-between p-3 bg-card rounded-lg hover:bg-muted/50 transition-colors"
                            data-testid={`city-${index}`}
                          >
                            <div className="flex-1">
                              <span className="font-medium" data-testid={`city-name-${index}`}>
                                {city.city}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="bg-blue-600/10 px-3 py-1 rounded-full">
                                <span className="text-blue-600 font-bold" data-testid={`city-count-${index}`}>
                                  {city.count}
                                </span>
                              </div>
                              <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full transition-all"
                                  style={{ 
                                    width: `${(city.count / visitStats.totalVisits) * 100}%` 
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Cart Analytics Section */}
              {!cartLoading && cartAnalytics && (
                <>
                  <div className="mt-12">
                    <h2 className="text-2xl font-bold mb-6 flex items-center">
                      <ShoppingCart className="w-6 h-6 mr-2 text-rewd-red" />
                      Shopping Cart Analytics
                    </h2>
                  </div>

                  {/* Cart Overview Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <Card className="shadow-lg" data-testid="total-cart-items-card">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Items Added to Cart</p>
                            <p className="text-3xl font-bold text-rewd-red" data-testid="total-cart-items">
                              {cartAnalytics.totalAddedToCart}
                            </p>
                          </div>
                          <ShoppingCart className="w-12 h-12 text-rewd-red opacity-20" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="shadow-lg" data-testid="unique-cart-sessions-card">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Unique Shoppers</p>
                            <p className="text-3xl font-bold text-purple-600" data-testid="unique-cart-sessions">
                              {cartAnalytics.uniqueSessions}
                            </p>
                          </div>
                          <Users className="w-12 h-12 text-purple-600 opacity-20" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Popular Products */}
                  {cartAnalytics.popularProducts.length > 0 && (
                    <Card className="shadow-lg" data-testid="popular-products-list">
                      <CardHeader>
                        <h3 className="font-bold text-lg flex items-center">
                          🔥 Most Added Products
                        </h3>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {cartAnalytics.popularProducts.map((product, index) => (
                            <div 
                              key={index} 
                              className="flex items-center justify-between p-3 bg-card rounded-lg hover:bg-muted/50 transition-colors"
                              data-testid={`popular-product-${index}`}
                            >
                              <div className="flex-1">
                                <span className="font-medium" data-testid={`product-name-${index}`}>
                                  {product.productName}
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="bg-purple-600/10 px-3 py-1 rounded-full">
                                  <span className="text-purple-600 font-bold" data-testid={`product-times-added-${index}`}>
                                    {product.timesAdded}
                                  </span>
                                </div>
                                <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                  <div 
                                    className="bg-purple-600 h-2 rounded-full transition-all"
                                    style={{ 
                                      width: `${(product.timesAdded / cartAnalytics.totalAddedToCart) * 100}%` 
                                    }}
                                  />
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </>
              )}
            </>
          )}
          </TabsContent>

          {/* Daily Quests Tab (Solo Leveling Style) */}
          <TabsContent value="quests">
            <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3" data-testid="quests-title">
              <Swords className="w-8 h-8 text-rewd-red" />
              ⚔️ Daily Quests
            </h2>

            <DailyQuestsSection 
              dailyQuests={dailyQuests} 
              isLoading={questsLoading}
              queryClient={queryClient}
              toast={toast}
              currentUserId={currentUserId}
              isAdmin={isAdmin}
            />
          </TabsContent>

          {/* Pending Reviews Tab */}
          <TabsContent value="pending">
        {!Array.isArray(pendingReviews) || pendingReviews.length === 0 ? (
          <Card data-testid="no-pending-reviews">
            <CardContent className="p-6 text-center text-gray-500">
              🎉 No pending reviews! All caught up.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="mb-6 text-center">
              <span className="bg-rewd-red text-white px-4 py-2 rounded-full font-bold" data-testid="pending-count">
                {Array.isArray(pendingReviews) ? pendingReviews.length : 0} Pending Review{Array.isArray(pendingReviews) && pendingReviews.length !== 1 ? 's' : ''}
              </span>
            </div>
            
            <div className="space-y-6">
              {Array.isArray(pendingReviews) && pendingReviews.map((review: Review) => (
                <Card key={review.id} className="shadow-lg" data-testid={`pending-review-${review.id}`}>
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-bold text-lg" data-testid={`review-name-${review.id}`}>
                        {review.name}
                      </h3>
                      <div className="flex items-center space-x-1" data-testid={`review-rating-${review.id}`}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= review.rating ? "text-rewd-red fill-current" : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-muted-foreground">({review.rating}/5)</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4" data-testid={`review-comment-${review.id}`}>
                      "{review.comment}"
                    </p>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground" data-testid={`review-date-${review.id}`}>
                        Submitted: {formatDate(review.createdAt)}
                      </span>
                      
                      <div className="flex space-x-3">
                        <Button
                          onClick={() => approveMutation.mutate(review.id)}
                          disabled={approveMutation.isPending}
                          className="bg-green-600 hover:bg-green-700 text-white"
                          data-testid={`approve-button-${review.id}`}
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => deleteMutation.mutate(review.id)}
                          disabled={deleteMutation.isPending}
                          variant="destructive"
                          data-testid={`delete-button-${review.id}`}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-center" data-testid="products-title">
                📦 H3X Products
              </h2>
              <ProductModal onSubmit={createProductMutation.mutate} />
            </div>
          
          {productsLoading ? (
            <Card data-testid="products-loading">
              <CardContent className="p-6 text-center text-muted-foreground">
                Loading products...
              </CardContent>
            </Card>
          ) : !Array.isArray(products) || products.length === 0 ? (
            <Card data-testid="no-products">
              <CardContent className="p-6 text-center text-muted-foreground">
                No products added yet. Add your first product!
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product: Product) => (
                <Card key={product.id} className="shadow-lg" data-testid={`product-${product.id}`}>
                  <CardContent className="p-4">
                    {product.imageUrl && (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-full h-48 object-cover rounded-lg mb-4"
                        data-testid={`product-image-${product.id}`}
                      />
                    )}
                    <h3 className="font-bold text-lg mb-2" data-testid={`product-name-${product.id}`}>
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground mb-2" data-testid={`product-description-${product.id}`}>
                      {product.description}
                    </p>
                    <p className="text-xl font-bold text-rewd-red mb-4" data-testid={`product-price-${product.id}`}>
                      {product.price} {product.currency}
                    </p>
                    <div className="flex justify-end space-x-2">
                      <EditProductModal 
                        product={product}
                        onSubmit={(productData) => updateProductMutation.mutate({ productId: product.id, productData })}
                      />
                      <Button
                        onClick={() => deleteProductMutation.mutate(product.id)}
                        disabled={deleteProductMutation.isPending}
                        variant="destructive"
                        size="sm"
                        data-testid={`delete-product-${product.id}`}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
          </TabsContent>

          {/* Published Reviews Tab */}
          <TabsContent value="published">
            <h2 className="text-3xl font-bold mb-8 text-center" data-testid="approved-reviews-title">
              ✅ Published Reviews
            </h2>
          
          {approvedLoading ? (
            <Card data-testid="approved-loading">
              <CardContent className="p-6 text-center text-muted-foreground">
                Loading published reviews...
              </CardContent>
            </Card>
          ) : !Array.isArray(approvedReviews) || approvedReviews.length === 0 ? (
            <Card data-testid="no-approved-reviews">
              <CardContent className="p-6 text-center text-muted-foreground">
                No published reviews yet.
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="mb-6 text-center">
                <span className="bg-green-600 text-white px-4 py-2 rounded-full font-bold" data-testid="approved-count">
                  {approvedReviews.length} Published Review{approvedReviews.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <div className="space-y-6">
                {Array.isArray(approvedReviews) && approvedReviews.map((review: Review) => (
                  <Card key={review.id} className="shadow-lg" data-testid={`approved-review-${review.id}`}>
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-lg" data-testid={`approved-review-name-${review.id}`}>
                          {review.name}
                        </h3>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(review.createdAt)}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-4">
                        <div className="flex items-center mb-2">
                          {Array.from({ length: 5 }, (_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="ml-2 text-muted-foreground" data-testid={`approved-review-rating-${review.id}`}>
                            {review.rating}/5
                          </span>
                        </div>
                        <p className="text-foreground" data-testid={`approved-review-message-${review.id}`}>
                          "{review.comment}"
                        </p>
                      </div>
                      
                      <div className="flex justify-end space-x-2">
                        <Button
                          onClick={() => unapproveMutation.mutate(review.id)}
                          disabled={unapproveMutation.isPending}
                          variant="outline"
                          className="border-orange-500 text-orange-600 hover:bg-orange-50"
                          data-testid={`unapprove-button-${review.id}`}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Move to Pending
                        </Button>
                        <Button
                          onClick={() => deleteMutation.mutate(review.id)}
                          disabled={deleteMutation.isPending}
                          variant="destructive"
                          data-testid={`delete-approved-button-${review.id}`}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
          </TabsContent>

          {/* Emails Tab */}
          <TabsContent value="emails">
            <h2 className="text-3xl font-bold mb-8 text-center" data-testid="merch-signups-title">
              📧 H3X Email List
            </h2>
          
          {merchLoading ? (
            <Card data-testid="merch-loading">
              <CardContent className="p-6 text-center text-muted-foreground">
                Loading email addresses...
              </CardContent>
            </Card>
          ) : !Array.isArray(merchSignups) || merchSignups.length === 0 ? (
            <Card data-testid="no-merch-signups">
              <CardContent className="p-6 text-center text-muted-foreground">
                No email signups yet.
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="mb-6 text-center">
                <span className="bg-blue-600 text-white px-4 py-2 rounded-full font-bold" data-testid="email-count">
                  {merchSignups.length} Email{merchSignups.length !== 1 ? 's' : ''} Collected
                </span>
              </div>
              
              <Card className="shadow-lg" data-testid="email-list">
                <CardHeader className="pb-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-lg flex items-center">
                      <Mail className="w-5 h-5 mr-2" />
                      Email Addresses
                    </h3>
                    <Button
                      onClick={() => {
                        const emails = merchSignups.map(signup => signup.email).join(', ');
                        navigator.clipboard.writeText(emails);
                        toast({
                          title: "Copied!",
                          description: "All email addresses copied to clipboard",
                        });
                      }}
                      variant="outline"
                      size="sm"
                      data-testid="copy-all-emails"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {merchSignups.map((signup: MerchSignup, index: number) => (
                      <div 
                        key={signup.id} 
                        className="bg-card p-3 rounded-lg flex items-center justify-between"
                        data-testid={`email-item-${index}`}
                      >
                        <div>
                          <p className="font-medium text-sm" data-testid={`email-address-${index}`}>
                            {signup.email}
                          </p>
                          <p className="text-xs text-muted-foreground" data-testid={`email-date-${index}`}>
                            {formatDate(signup.createdAt)}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            onClick={() => {
                              navigator.clipboard.writeText(signup.email);
                              toast({
                                title: "Copied!",
                                description: "Email copied to clipboard",
                              });
                            }}
                            variant="ghost"
                            size="sm"
                            data-testid={`copy-email-${index}`}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => {
                              if (confirm(`Remove ${signup.email} from the list?`)) {
                                deleteEmailMutation.mutate(signup.id);
                              }
                            }}
                            disabled={deleteEmailMutation.isPending}
                            variant="ghost"
                            size="sm"
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            data-testid={`delete-email-${index}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <div className="flex justify-center items-center gap-4 mb-8">
              <h2 className="text-3xl font-bold text-center" data-testid="bookings-title">
                📅 Booking Requests
              </h2>
              {unreadBookingsCount > 0 && (
                <span className="bg-rewd-red text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse" data-testid="unread-bookings-badge">
                  {unreadBookingsCount} New
                </span>
              )}
            </div>
          
          {bookingsLoading ? (
            <Card data-testid="bookings-loading">
              <CardContent className="p-6 text-center text-muted-foreground">
                Loading booking requests...
              </CardContent>
            </Card>
          ) : !Array.isArray(bookings) || bookings.length === 0 ? (
            <Card data-testid="no-bookings">
              <CardContent className="p-6 text-center text-muted-foreground">
                No booking requests yet.
              </CardContent>
            </Card>
          ) : (
            <>
              <div className="mb-6 text-center">
                <span className="bg-purple-600 text-white px-4 py-2 rounded-full font-bold" data-testid="bookings-count">
                  {bookings.length} Booking Request{bookings.length !== 1 ? 's' : ''}
                </span>
              </div>
              
              <div className="space-y-6">
                {bookings.map((booking: Booking) => (
                  <Card 
                    key={booking.id} 
                    className={`shadow-lg ${!booking.isRead ? 'border-2 border-rewd-red bg-red-50/30' : ''}`}
                    data-testid={`booking-${booking.id}`}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-lg" data-testid={`booking-name-${booking.id}`}>
                            {booking.name}
                          </h3>
                          {!booking.isRead && (
                            <span className="bg-rewd-red text-white text-xs px-2 py-1 rounded-full font-bold" data-testid={`new-badge-${booking.id}`}>
                              NEW
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <span 
                            className={`px-3 py-1 rounded-full text-sm font-medium ${
                              booking.status === 'confirmed' 
                                ? 'bg-green-100 text-green-800' 
                                : booking.status === 'cancelled'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}
                            data-testid={`booking-status-${booking.id}`}
                          >
                            {booking.status === 'pending' ? 'Pending' : 
                             booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                          </span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground font-medium">Contact</p>
                          <p className="font-medium" data-testid={`booking-email-${booking.id}`}>{booking.email}</p>
                          {booking.phone && <p className="text-sm text-muted-foreground" data-testid={`booking-phone-${booking.id}`}>{booking.phone}</p>}
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground font-medium">Event Type</p>
                          <p className="font-medium capitalize" data-testid={`booking-type-${booking.id}`}>{booking.eventType}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground font-medium">Date & Duration</p>
                          <p className="font-medium" data-testid={`booking-date-${booking.id}`}>{new Date(booking.eventDate).toLocaleDateString()}</p>
                          <p className="text-sm text-muted-foreground" data-testid={`booking-duration-${booking.id}`}>{booking.duration} minutes</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground font-medium">Location</p>
                          <p className="font-medium" data-testid={`booking-location-${booking.id}`}>{booking.location}</p>
                        </div>
                      </div>
                      
                      {booking.description && (
                        <div className="mb-4">
                          <p className="text-sm text-muted-foreground font-medium">Description</p>
                          <p className="text-foreground" data-testid={`booking-description-${booking.id}`}>"{booking.description}"</p>
                        </div>
                      )}
                      
                      {booking.budget && (
                        <div className="mb-4">
                          <p className="text-sm text-muted-foreground font-medium">Budget</p>
                          <p className="font-medium text-green-600" data-testid={`booking-budget-${booking.id}`}>{booking.budget} SEK</p>
                        </div>
                      )}
                      
                      <div className="mb-4">
                        <p className="text-sm text-muted-foreground font-medium">Submitted</p>
                        <p className="text-muted-foreground" data-testid={`booking-created-${booking.id}`}>{formatDate(booking.createdAt)}</p>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <Button
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this booking request? This cannot be undone.')) {
                              deleteBookingMutation.mutate(booking.id);
                            }
                          }}
                          disabled={deleteBookingMutation.isPending}
                          variant="outline"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          data-testid={`delete-booking-${booking.id}`}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                        <div className="flex space-x-2">
                          {booking.status === 'pending' && (
                            <>
                              <Button
                                onClick={() => updateBookingStatusMutation.mutate({ bookingId: booking.id, status: 'confirmed' })}
                                disabled={updateBookingStatusMutation.isPending}
                                className="bg-green-600 hover:bg-green-700"
                                data-testid={`confirm-booking-${booking.id}`}
                              >
                                <Check className="w-4 h-4 mr-2" />
                                Confirm
                              </Button>
                              <Button
                                onClick={() => updateBookingStatusMutation.mutate({ bookingId: booking.id, status: 'cancelled' })}
                                disabled={updateBookingStatusMutation.isPending}
                                variant="destructive"
                                data-testid={`cancel-booking-${booking.id}`}
                              >
                                <X className="w-4 h-4 mr-2" />
                                Cancel
                              </Button>
                            </>
                          )}
                          {booking.status === 'confirmed' && (
                            <Button
                              onClick={() => updateBookingStatusMutation.mutate({ bookingId: booking.id, status: 'cancelled' })}
                              disabled={updateBookingStatusMutation.isPending}
                              variant="destructive"
                              data-testid={`cancel-confirmed-booking-${booking.id}`}
                            >
                              <X className="w-4 h-4 mr-2" />
                              Cancel Booking
                            </Button>
                          )}
                          {booking.status === 'cancelled' && (
                            <Button
                              onClick={() => updateBookingStatusMutation.mutate({ bookingId: booking.id, status: 'pending' })}
                              disabled={updateBookingStatusMutation.isPending}
                              variant="outline"
                              data-testid={`reopen-booking-${booking.id}`}
                            >
                              Reopen
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
          </TabsContent>

          {/* Chat Tab - Team Communication */}
          <TabsContent value="chat">
            <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3" data-testid="chat-title">
              <MessageCircle className="w-8 h-8 text-rewd-red" />
              Team Chat
            </h2>
            <AdminChatSection currentUserId={currentUserId} currentUsername={currentUsername} />
          </TabsContent>

          {/* Users Tab - Create Team Accounts (Admin Only) */}
          {isAdmin && (
            <TabsContent value="users">
              <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-3" data-testid="users-title">
                <Users className="w-8 h-8 text-rewd-red" />
                User Management
              </h2>
              
              <div className="space-y-6">
                <Card className="max-w-md mx-auto">
                  <CardHeader>
                    <CardTitle>Create New User Account</CardTitle>
                    <CardDescription>
                      Create accounts for your team members. They will be able to view and moderate content but cannot create new users.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CreateUserForm />
                  </CardContent>
                </Card>

                <Card className="max-w-md mx-auto">
                  <CardHeader>
                    <CardTitle>Existing User Accounts</CardTitle>
                    <CardDescription>
                      Manage user accounts. You cannot delete your own account.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <UsersList currentUserId={currentUserId} users={users} />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          )}
        </Tabs>
        
        <div className="mt-12 text-center space-x-4">
          <Button
            onClick={() => window.location.href = '/'}
            variant="outline"
            className="text-muted-foreground"
            data-testid="back-to-site-button"
          >
            Back to Site
          </Button>
          <ThemeToggleButton />
          <Button
            onClick={handleLogout}
            variant="outline"
            className="text-red-600 border-red-600 hover:bg-red-50"
            data-testid="logout-button"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}

// CreateUserForm component
function CreateUserForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await apiRequest("POST", "/api/auth/register", {
        username,
        password,
      });

      toast({
        title: "User Created Successfully",
        description: `Account created for ${username}. They can now login with their credentials.`,
      });

      // Reset form
      setUsername('');
      setPassword('');
    } catch (error: any) {
      toast({
        title: "Failed to Create User",
        description: error.message || "An error occurred while creating the user account.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="new-username" className="text-sm font-medium">
          Username
        </label>
        <Input
          id="new-username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          data-testid="new-user-username-input"
          required
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="new-password" className="text-sm font-medium">
          Password
        </label>
        <Input
          id="new-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          data-testid="new-user-password-input"
          required
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-rewd-red hover:bg-red-700"
        disabled={isLoading || !username || !password}
        data-testid="create-user-button"
      >
        {isLoading ? "Creating User..." : "Create User Account"}
      </Button>
    </form>
  );
}

// UsersList component for displaying and managing users
function UsersList({ currentUserId, users }: { currentUserId?: string; users: Array<{ id: string; username: string }> }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const deleteUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return await apiRequest("DELETE", `/api/admin/users/${userId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({
        title: "User Deleted",
        description: "User account has been successfully removed.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Delete User",
        description: error.message || "An error occurred while deleting the user.",
        variant: "destructive",
      });
    },
  });

  const handleDeleteUser = (userId: string, username: string) => {
    if (confirm(`Are you sure you want to delete the user "${username}"? This action cannot be undone.`)) {
      deleteUserMutation.mutate(userId);
    }
  };

  if (users.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground" data-testid="no-users-message">
        No user accounts yet. Create the first one above.
      </div>
    );
  }

  return (
    <div className="space-y-2" data-testid="users-list">
      {users.map((user) => (
        <div
          key={user.id}
          className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
          data-testid={`user-item-${user.id}`}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-rewd-red/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-rewd-red" />
            </div>
            <div>
              <p className="font-medium" data-testid={`username-${user.id}`}>
                {user.username}
              </p>
              {user.id === currentUserId && (
                <p className="text-xs text-muted-foreground">You (current user)</p>
              )}
            </div>
          </div>
          
          {user.id !== currentUserId && (
            <Button
              onClick={() => handleDeleteUser(user.id, user.username)}
              disabled={deleteUserMutation.isPending}
              variant="ghost"
              size="sm"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
              data-testid={`delete-user-${user.id}`}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}

// ProductModal component for adding new products
function ProductModal({ onSubmit }: { onSubmit: (productData: InsertProduct) => void }) {
  const [open, setOpen] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>("");
  const { toast } = useToast();

  const form = useForm<InsertProduct>({
    resolver: zodResolver(insertProductSchema.extend({
      price: insertProductSchema.shape.price.refine(val => val !== "", {
        message: "Price is required"
      })
    })),
    defaultValues: {
      name: "",
      description: "",
      price: "99",
      currency: "SEK",
      imageUrl: "",
      available: true,
      sortOrder: 0,
    },
  });

  const onFormSubmit = (data: InsertProduct) => {
    onSubmit(data);
    form.reset();
    setUploadedImageUrl("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button data-testid="add-product-button">
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Product</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input {...field} data-testid="product-name-input" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} data-testid="product-description-input" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.01"
                        {...field} 
                        data-testid="product-price-input" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Currency</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="product-currency-input" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="sortOrder"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sort Order</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      {...field} 
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                      data-testid="product-sort-input" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Image URL</FormLabel>
                  <FormControl>
                    <div className="space-y-2" data-testid="product-image-upload-section">
                      <Input 
                        {...field}
                        value={field.value || ""}
                        placeholder="https://example.com/image.jpg" 
                        data-testid="product-image-url-input"
                        onChange={(e) => {
                          field.onChange(e);
                          setUploadedImageUrl(e.target.value);
                        }}
                      />
                      <p className="text-sm text-gray-500">
                        Enter the URL of your product image (upload to Imgur, Cloudinary, or any image host)
                      </p>
                      {uploadedImageUrl && (
                        <div className="mt-4">
                          <img 
                            src={uploadedImageUrl} 
                            alt="Product preview" 
                            className="w-32 h-32 object-cover rounded-lg border"
                            data-testid="uploaded-product-image"
                            onError={(e) => {
                              e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" fill="%23999" text-anchor="middle" dy=".3em"%3EInvalid URL%3C/text%3E%3C/svg%3E';
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="save-product-button">
                Save Product
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// EditProductModal component for editing existing products
function EditProductModal({ product, onSubmit }: { product: Product; onSubmit: (productData: InsertProduct) => void }) {
  const [open, setOpen] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>(product.imageUrl || "");
  const { toast } = useToast();

  const form = useForm<InsertProduct>({
    resolver: zodResolver(insertProductSchema),
    defaultValues: {
      name: product.name,
      description: product.description,
      price: product.price,
      currency: product.currency,
      imageUrl: product.imageUrl || "",
      available: product.available,
      sortOrder: product.sortOrder,
    },
  });

  const onFormSubmit = (data: InsertProduct) => {
    onSubmit(data);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" data-testid={`edit-product-${product.id}`}>
          <Edit2 className="w-4 h-4 mr-2" />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input {...field} data-testid="edit-product-name-input" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={3} data-testid="edit-product-description-input" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.01"
                        {...field} 
                        data-testid="edit-product-price-input" 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Currency</FormLabel>
                    <FormControl>
                      <Input {...field} data-testid="edit-product-currency-input" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="sortOrder"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Sort Order</FormLabel>
                  <FormControl>
                    <Input 
                      type="number" 
                      {...field} 
                      onChange={(e) => field.onChange(parseInt(e.target.value))}
                      data-testid="edit-product-sort-input" 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Image URL</FormLabel>
                  <FormControl>
                    <div className="space-y-2">
                      <Input 
                        {...field}
                        value={field.value || ""}
                        placeholder="https://example.com/image.jpg" 
                        data-testid="edit-product-image-url-input"
                        onChange={(e) => {
                          field.onChange(e);
                          setUploadedImageUrl(e.target.value);
                        }}
                      />
                      <p className="text-sm text-gray-500">
                        Enter the URL of your product image (upload to Imgur, Cloudinary, or any image host)
                      </p>
                      {uploadedImageUrl && (
                        <div className="mt-4">
                          <img 
                            src={uploadedImageUrl} 
                            alt="Product preview" 
                            className="w-32 h-32 object-cover rounded-lg border"
                            data-testid="edit-uploaded-product-image"
                            onError={(e) => {
                              e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" fill="%23999" text-anchor="middle" dy=".3em"%3EInvalid URL%3C/text%3E%3C/svg%3E';
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end space-x-2 pt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" data-testid="update-product-button">
                Update Product
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}