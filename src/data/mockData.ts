export interface Title {
  id: string
  title: string
  thumbnail: string        // URL to a placeholder image
  year: number
  maturityRating: string
  genre: string
  watchedPercent: number   // 0–100
  runtimeMinutes: number
  synopsis: string
}

export const MOCK_TITLES: Title[] = [
  { id: 't1', title: 'Sacred Games', thumbnail: 'https://picsum.photos/seed/sg/320/180', year: 2018, maturityRating: 'A', genre: 'Thriller', watchedPercent: 72, runtimeMinutes: 52, synopsis: 'A link between a gangster and a police officer leads to a conspiracy that could destroy Mumbai.' },
  { id: 't2', title: 'Delhi Crime', thumbnail: 'https://picsum.photos/seed/dc/320/180', year: 2019, maturityRating: 'A', genre: 'Crime Drama', watchedPercent: 45, runtimeMinutes: 48, synopsis: 'Delhi police investigate a brutal crime in this Emmy-winning Indian series.' },
  { id: 't3', title: 'Scam 1992', thumbnail: 'https://picsum.photos/seed/s92/320/180', year: 2020, maturityRating: '16+', genre: 'Biography', watchedPercent: 88, runtimeMinutes: 55, synopsis: 'The story of Harshad Mehta, a stockbroker who took the stock market to dizzying heights.' },
  { id: 't4', title: 'Mirzapur', thumbnail: 'https://picsum.photos/seed/mzp/320/180', year: 2018, maturityRating: 'A', genre: 'Crime', watchedPercent: 33, runtimeMinutes: 50, synopsis: 'A ruthless crime boss and his son rule a lawless region of India with terror.' },
  { id: 't5', title: 'Panchayat', thumbnail: 'https://picsum.photos/seed/pnc/320/180', year: 2020, maturityRating: 'U', genre: 'Comedy Drama', watchedPercent: 61, runtimeMinutes: 28, synopsis: 'A city-bred engineering graduate unwillingly takes up a job in a rural panchayat office.' },
  { id: 't6', title: 'The Family Man', thumbnail: 'https://picsum.photos/seed/tfm/320/180', year: 2019, maturityRating: 'A', genre: 'Action Thriller', watchedPercent: 20, runtimeMinutes: 42, synopsis: 'A middle-class man who secretly works as an intelligence officer for a special cell of the NIA.' },
  { id: 't7', title: 'Rocket Boys', thumbnail: 'https://picsum.photos/seed/rb/320/180', year: 2022, maturityRating: '13+', genre: 'Biographical Drama', watchedPercent: 55, runtimeMinutes: 45, synopsis: 'The story of India\'s nuclear and space programme through the lives of Homi Bhabha and Vikram Sarabhai.' },
  { id: 't8', title: 'Aspirants', thumbnail: 'https://picsum.photos/seed/asp/320/180', year: 2021, maturityRating: '13+', genre: 'Drama', watchedPercent: 90, runtimeMinutes: 30, synopsis: 'Three UPSC aspirants navigate friendships, ambitions, and heartbreak in Delhi.' },
]
