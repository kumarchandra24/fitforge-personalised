# FitForge Personalised Dashboard

## Included
- Signup and login using your existing Supabase Auth project
- Separate private dashboard per signed-in user
- Weekly recurring work schedule (days, start/end, break)
- Daily actual work-hour entries that can override the normal schedule
- Workout entry and history
- Fitness goals, weekly progress and simple goal-based workout suggestions

## Windows setup
1. Extract this ZIP.
2. Open the extracted `fitforge-personalised` folder in VS Code.
3. Open Terminal > New Terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Visit http://localhost:3000.

Configure `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in a local `.env.local` file. Never put a Supabase service-role/secret key in frontend code.

## Database
Required tables: `user_preferences`, `work_schedules`, `work_logs`, `workout_logs`.
RLS policies should restrict each row to its owner via `auth.uid()`.

Weekly dashboard totals use the current Sunday-Saturday calendar week. Recommendations are simple scheduling suggestions, not medical advice.