import { NextApiRequest, NextApiResponse } from 'next'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()

  try {
    const schedule = req.body
    for (const week of schedule.weeks) {
      const { data: weekData, error: weekError } = await supabase
        .from('weeks')
        .insert({ number: week.number, start_date: week.start_date, end_date: week.end_date })
        .select()
        .single()

      if (weekError) throw weekError

      for (const game of week.games) {
        const { error: gameError } = await supabase.from('games').insert({
          week_id: weekData.id,
          home_team: game.home_team,
          away_team: game.away_team
        })
        if (gameError) throw gameError
      }
    }
    res.status(200).json({ message: 'Schedule imported successfully' })
  } catch (err: any) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
}