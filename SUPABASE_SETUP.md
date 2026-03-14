# Supabase Setup Guide

Follow these steps to configure your Supabase project for the profile app.

## 1. Update Existing Profiles Table
Ensure your `profiles` table has Row Level Security (RLS) disabled for development as requested:

```sql
-- Ensure Row Level Security (RLS) is disabled for development
alter table public.profiles disable row level security;
```

## 2. Enable Realtime
For notifications to work, you must enable Realtime for the `profiles` table:
1. Go to the **Database** tab in your Supabase dashboard.
2. Select **Replication** from the sidebar.
3. Find the **supabase_realtime** publication and click the number in the "Tables" column.
4. Toggle the switch for the **profiles** table to **ON**.

