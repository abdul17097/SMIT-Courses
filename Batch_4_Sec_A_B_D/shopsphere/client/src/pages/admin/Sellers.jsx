import { useState } from 'react'
import useAsync from '../../hooks/useAsync.js'
import * as userService from '../../services/userService.js'
import Alert from '../../components/Alert.jsx'
import Button from '../../components/Button.jsx'
import EmptyState from '../../components/EmptyState.jsx'
import PageHeader from '../../components/PageHeader.jsx'
import Spinner from '../../components/Spinner.jsx'
import { getErrorMessage } from '../../utils/helpers.js'

export default function AdminSellers() {
  const { data, error, loading, reload } = useAsync(
    async () => (await userService.getSellers({ status: 'pending' })).sellers,
    []
  )
  const [busyId, setBusyId] = useState(null)
  const [actionError, setActionError] = useState('')
  const [success, setSuccess] = useState('')

  const handleApprove = async (seller) => {
    setActionError('')
    setSuccess('')
    setBusyId(seller._id)
    try {
      await userService.approveSeller(seller._id)
      setSuccess(`${seller.name} has been approved.`)
      reload()
    } catch (err) {
      setActionError(getErrorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <PageHeader title="Seller approvals" description="Managers who are waiting to start selling." />

      <Alert>{error}</Alert>
      <Alert>{actionError}</Alert>
      <Alert type="success">{success}</Alert>

      {loading ? (
        <Spinner />
      ) : (
        data && (data.length === 0 ? (
          <EmptyState title="No pending sellers" description="New seller sign-ups will appear here." />
        ) : (
          <div className="overflow-x-auto rounded-xl bg-white shadow-sm ring-1 ring-slate-200">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Store</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((seller) => (
                  <tr key={seller._id}>
                    <td className="px-4 py-3 font-medium text-slate-900">{seller.name}</td>
                    <td className="px-4 py-3 text-slate-600">{seller.email}</td>
                    <td className="px-4 py-3 text-slate-600">{seller.storeName}</td>
                    <td className="px-4 py-3">
                      <Button disabled={busyId === seller._id} onClick={() => handleApprove(seller)}>
                        {busyId === seller._id ? 'Approving...' : 'Approve'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))
      )}
    </>
  )
}
