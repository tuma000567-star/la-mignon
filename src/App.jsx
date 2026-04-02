import Header from './components/Header'
import BottomBar from './components/BottomBar'
import LandingPage from './pages/LandingPage'
import ReservationForm from './components/ReservationForm'

export default function App() {
  return (
    <>
      <Header salonName="ラ・ミニョン" />
      <LandingPage />
      <ReservationForm />
      <BottomBar />
    </>
  )
}
