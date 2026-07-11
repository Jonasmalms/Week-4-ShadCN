import Link from "next/link"
import europeFlag from "../../Assets/europe.png"
import australiaFlag from "../../Assets/australia.png"
import canadaFlag from "../../Assets/canada.png"
import unitedKingdomFlag from "../../Assets/united-kingdom.png"
import { CurrencyCardCarousel } from "@/components/currency-card-carousel"
import { Button } from "@/components/ui/button"
import { ArrowUpCircle, PlusCircle } from "lucide-react"

/**
 * DESIGNER NOTE: Wise-style dashboard — layout and structure only.
 * All core sections use ShadCN components. Designers can restyle to match Wise UI (colours, typography, spacing).
 *
 * Sections:
 * — Total balance + action buttons (Send, Add money, Request)
 * — Currency account cards (EUR, AUD, CAD, GBP)
 * — Recent transactions list
 * — Footer (Provided by Wise Assets Europe)
 */

const CURRENCY_ACCOUNTS = [
  { code: "EUR", label: "EUR", accountId: "51568", balance: "10.00", flag: europeFlag },
  { code: "AUD", label: "AUD", accountId: "30779", balance: "02.00", flag: australiaFlag },
  { code: "CAD", label: "CAD", accountId: "15376", balance: "12.00", flag: canadaFlag },
  { code: "GBP", label: "GBP", accountId: "13159", balance: "25.00", flag: unitedKingdomFlag },
]

const RECENT_TRANSACTIONS = [
  { id: "1", icon: ArrowUpCircle, name: "Hannah Johnson", subtitle: "Sent - 18 Apr", amount: "49 EUR", isCredit: false },
  { id: "2", icon: PlusCircle, name: "To EUR", subtitle: "Added - 18 Apr", amount: "+ 50 EUR", subAmount: "50.44 EUR", isCredit: true },
  { id: "3", icon: ArrowUpCircle, name: "Brandon Bolt", subtitle: "Sent - 2 Apr", amount: "110 EUR", isCredit: false },
]

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-[976px] flex-1 flex-col px-6 pb-6 pt-14">
      <div className="flex flex-col gap-8">
        {/* Total balance + actions */}
        <section className="space-y-4">
          <p className="text-sm font-medium text-muted-foreground">Total balance</p>
          <h2 className="text-3xl font-bold tracking-tight">20.00 EUR</h2>
          <div className="flex flex-wrap gap-2 ">
            <Button size="sm" variant="default">
              Send
            </Button>
            <Button size="sm" variant="secondary">
              Add money
            </Button>
            <Button size="sm" variant="secondary">
              Request money
            </Button>
          </div>
        </section>

        <CurrencyCardCarousel accounts={CURRENCY_ACCOUNTS} />
      </div>

      {/* Recent transactions */}
      <section className="mt-14 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Transactions</h2>
          <Link
            href="/"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            See all
          </Link>
        </div>
        <ul className="divide-y divide-border rounded-lg">
          {RECENT_TRANSACTIONS.map((tx) => (
            <li key={tx.id} className="flex items-center gap-4 px-4 py-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                <tx.icon className="size-5 text-muted-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{tx.name}</p>
                <p className="text-sm text-muted-foreground">{tx.subtitle}</p>
                {tx.subAmount && (
                  <p className="text-xs text-muted-foreground">{tx.subAmount}</p>
                )}
              </div>
              <p className={`shrink-0 text-right font-medium ${tx.isCredit ? "text-primary" : ""}`}>
                {tx.amount}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Footer */}
      <footer className="mt-8 pt-4">
        <p className="text-xs text-muted-foreground">
          Provided by Wise Assets Europe
        </p>
      </footer>
    </div>
  )
}
