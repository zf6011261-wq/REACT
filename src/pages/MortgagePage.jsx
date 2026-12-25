import MortgageCalculator from '../components/MortgageCalculator.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'

export default function MortgagePage() {
  usePageTitle('Калькулятор ипотеки')

  return (
    <div className="container page">
      <h1>Калькулятор ипотеки</h1>
      <p className="lead">Платёж одинаковый каждый месяц: сначала в нём больше процентов, к концу срока больше основного долга.</p>
      <MortgageCalculator />
    </div>
  )
}
