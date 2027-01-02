import { Link, useLocation } from 'react-router'
import useAsync from '../../hooks/useAsync.js'
import * as orderService from '../../services/orderService.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import OrderCard from '../../components/OrderCard.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Spinner from '../../components/Spinner.jsx'

export default function MyOrders() {
  const location = useLocation()
  const { data, error, loading } = useAsync(() => orderService.getMyOrders(), [])

  return (
    <>
      <PageHeader title="My orders" description="Track your purchases from every seller." />

      {location.state?.placed && <Alert type="success">Your order has been placed.</Alert>}
      <div className="mt-4">
        <Alert>{error}</Alert>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        data && (data.checkouts.length === 0 ? (
          <EmptyState
            title="No orders yet"
            description="Your purchases will appear here."
            action={<Link to="/"><Button>Start shopping</Button></Link>}
          />
        ) : (
          <div className="mt-6 flex flex-col gap-5">
            {data.checkouts.map((checkout) => (
              <OrderCard key={checkout._id} checkout={checkout} />
            ))}
          </div>
        ))
      )}
    </>
  )
}
