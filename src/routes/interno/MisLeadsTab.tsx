import { Card } from '@/components/ui/card'
import { useAuth } from '@/stores/auth'
import { LeadsTab } from '@/routes/comercial/LeadsTab'
import { EmptyList } from '@/routes/comercial/SaleRow'

/** Los leads que trabaja el CEO en persona (los de comerciales dados de baja). Misma lista y
 *  botones que ve un comercial: marcar contactado o descartar. */
export function MisLeadsTab() {
  const seller = useAuth((s) => s.seller)

  if (!seller) {
    return <EmptyList>Tu usuario no tiene ficha de comercial, así que no hay leads a tu nombre.</EmptyList>
  }

  return (
    <div>
      <Card className="mb-4 p-4 text-sm text-muted-foreground">
        Leads a tu nombre para contactar tú. Cuando hables con uno, márcalo como contactado; si no
        sirve, descártalo con el motivo.
      </Card>
      <LeadsTab comercialId={seller.id} />
    </div>
  )
}
