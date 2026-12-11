export interface EventTicket {
  code: string
  checkedInAt: string | null
}

export interface DashboardTicket extends EventTicket {
  status: 'upcoming' | 'ongoing' | 'past' | 'undated'
  event: {
    id: string
    title: string
    location: string | null
    startDate: string | null
  }
}
