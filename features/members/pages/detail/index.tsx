"use client"

import { useCallback, useEffect, useState } from "react"
import { Stethoscope, ReceiptText, Ticket } from "lucide-react"

import { Card, CardContent } from "@/shared/components/ui/card"
import { formatDateToYMD } from "@/shared/utils"
import { Badge } from "@/shared/components/ui/badge"
import { Button } from "@/shared/components/ui/button"
import { LoadingSpinner } from "@/shared/components"
import { DetailHeader } from "@/shared/layout"
import { renderJson } from "@/shared/utils"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger
} from "@/shared/components/ui/tabs"

import { FetchMemberActivitiesQuery, MemberActivityStatus } from "@/features/activities/types"
import { useMemberActivityContext } from "@/features/activities/providers"
import { useTransactionContext } from "@/features/transactions/providers"
import { GetTransactionsQuery } from "@/features/transactions/types"
import { useVouchersContext } from "@/features/vouchers/providers"
import { GetVoucherQuery, VoucherStatus } from "@/features/vouchers/types"

import { CardStatus, MemberDetail, UserStatus } from "../../types"
import { memberService } from "../../services"
import { AdjustPointsModal } from "../../components/AdjustPointModal"

interface MemberDetailPageProps {
    id: string
}

export const MemberDetailPage: React.FC<MemberDetailPageProps> = ({ id }) => {
    const [memberDetail, setMemberDetail] = useState<MemberDetail>()
    const [loading, setLoading] = useState<boolean>(false)

    const [showAdjustModal, setShowAdjustModal] = useState<boolean>(false)

    const {
        memberActivities,
        loading: fetchMemberActivitiesLoading,
        fetchMemberActivities,
    } = useMemberActivityContext()

    const {
        transactions,
        loading: fetchTxsLoading,
        fetchTransactions
    } = useTransactionContext()

    const {
        vouchers,
        loading: fetchRedemtionsLoading,
        fetchVouchers
    } = useVouchersContext()

    const fetchMemberDetail = useCallback(async () => {
        try {
            setLoading(true)
            const response = await memberService.getMember(id)
            setMemberDetail(response)
        } catch (error) {
            console.log('Error while fetching member detail: ', error)
        } finally {
            setLoading(false)
        }
    }, [id])

    const renderStatus = (status: MemberActivityStatus) => {
        const color = status === 'processed' ? 'bg-green-500' : 'bg-gray-400'
        return (
            <span className={`px-3 py-1 text-sm rounded-full text-white ${color}`}>
                {status}
            </span>
        )
    }

    const renderVoucherStatus = (status: VoucherStatus) => {
        let colorClass = ""

        switch (status) {
            case "active":
                colorClass = "bg-green-500"
                break
            case "used":
                colorClass = "bg-yellow-500"
                break
            case "expired":
                colorClass = "bg-red-500"
                break
            default:
                colorClass = "bg-gray-400"
        }

        return (
            <span className={`px-3 py-1 text-sm rounded-full text-white ${colorClass}`}>
                {status}
            </span>
        )
    }

    const fetchData = useCallback(async () => {
        const fetchMemberActivitiesQuery: FetchMemberActivitiesQuery = {
            memberId: id,
            limit: 20
        }
        const fetchTransactionsQuery: GetTransactionsQuery = {
            memberId: id,
            limit: 20
        }
        const fetchVouchersQuery: GetVoucherQuery = {
            memberId: id,
            limit: 20
        }
        await Promise.all([
            fetchMemberActivities(fetchMemberActivitiesQuery),
            fetchTransactions(fetchTransactionsQuery),
            fetchVouchers(fetchVouchersQuery)
        ])
    }, [fetchMemberActivities, id])

    useEffect(() => {
        fetchMemberDetail()
        fetchData()
    }, [fetchMemberDetail])

    if (loading || !memberDetail) return <LoadingSpinner />

    const memberStatusBadgeVariant = memberDetail.status === UserStatus.active ? 'default' : 'destructive'
    const cardStatusBadgeVariant = !memberDetail.card_status
        ? "secondary"
        : memberDetail.card_status == CardStatus.active
            ? "default"
            : "destructive"

    return (
        <div className="space-y-6 p-4">
            <DetailHeader title="Member Detail" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="pt-6 space-y-2">
                        <h2 className="text-lg font-semibold">{memberDetail.full_name}</h2>
                        <p className="text-muted-foreground">{memberDetail.email}</p>
                        <div><span className="font-medium">Status:</span> <Badge variant={memberStatusBadgeVariant}>{memberDetail.status}</Badge></div>
                        <div><span className="font-medium">Tier:</span> {memberDetail.tier_name || '-'}</div>
                        <div><span className="font-medium">Phone:</span> {memberDetail.phone || '-'}</div>
                        <div><span className="font-medium">Join Date:</span> {formatDateToYMD(memberDetail.created_at)}</div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6 space-y-2">
                        <h2 className="text-lg font-semibold">Point Balance</h2>
                        <p className="text-2xl font-bold text-purple-600">
                            {memberDetail.points_balance.toLocaleString()}
                        </p>
                        <p className="text-muted-foreground text-sm">Available points</p>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowAdjustModal(true)}
                        >
                            Adjust Points
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6 space-y-2">
                        <h2 className="text-lg font-semibold">Card Details</h2>
                        <div><span className="font-medium">Card Number:</span> **** **** **** {memberDetail.last4_digits || '----'}</div>
                        <div><span className="font-medium">Status:</span> <Badge variant={cardStatusBadgeVariant}>{memberDetail.card_status || 'No card'}</Badge></div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardContent>
                    <div className="my-4 space-y-1">
                        <h2 className="text-2xl font-semibold leading-tight">Member Activity</h2>
                        <p className="text-sm text-muted-foreground">View member activities, transactions, and vouchers</p>
                    </div>
                    {fetchMemberActivitiesLoading || fetchTxsLoading || fetchRedemtionsLoading ? (
                        <LoadingSpinner />
                    ) : (
                        <Tabs defaultValue="activities" className="w-full">
                            <TabsList className="grid grid-cols-3 gap-1 w-full bg-muted p-1 rounded-md">
                                <TabsTrigger value="activities" className="flex items-center justify-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                                    <Stethoscope className="w-4 h-4" /> Activities
                                </TabsTrigger>
                                <TabsTrigger value="transactions" className="flex items-center justify-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                                    <ReceiptText className="w-4 h-4" /> Transactions
                                </TabsTrigger>
                                <TabsTrigger value="vouchers" className="flex items-center justify-center gap-2 data-[state=active]:bg-white data-[state=active]:shadow-sm">
                                    <Ticket className="w-4 h-4" /> Vouchers
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="activities">
                                <div className="pt-4 min-h-[200px]">
                                    <h3 className="text-lg font-medium mb-2">Recent Activities</h3>
                                    {memberActivities.length === 0 ? (
                                        <p className="text-sm text-muted-foreground">No activity records found.</p>
                                    ) : (
                                        <div className="border rounded-md overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="bg-muted text-muted-foreground">
                                                    <tr>
                                                        <th className="p-3 text-left">Event</th>
                                                        <th className="p-3 text-left">Description</th>
                                                        <th className="p-3 text-left">Data</th>
                                                        <th className="p-3 text-left">Status</th>
                                                        <th className="p-3 text-left">Date</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {memberActivities.map((e) => (
                                                        <tr key={e.id} className="border-t">
                                                            <td className="p-3 font-medium">{e.event_name}</td>
                                                            <td className="p-3">{e.event_description}</td>
                                                            <td className="p-3">{renderJson(e.member_activity_metadata) || '-'}</td>
                                                            <td className="p-3">{renderStatus(e.status)}</td>
                                                            <td className="p-3">{formatDateToYMD(e.created_at)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>

                            <TabsContent value="transactions">
                                <div className="pt-4 min-h-[200px]">
                                    <h3 className="text-lg font-medium mb-2">Recent Transactions</h3>
                                    {transactions.length === 0 ? (
                                        <p className="text-sm text-muted-foreground">No transaction records found.</p>
                                    ) : (
                                        <div className="border rounded-md overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="bg-muted text-muted-foreground">
                                                    <tr>
                                                        <th className="p-3 text-left">Type</th>
                                                        <th className="p-3 text-left">Source</th>
                                                        <th className="p-3 text-left">Description</th>
                                                        <th className="p-3 text-left">Points</th>
                                                        <th className="p-3 text-left">Date</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {transactions.map((t) => (
                                                        <tr key={t.id} className="border-t">
                                                            <td className="p-3 capitalize">{t.tx_type}</td>
                                                            <td className="p-3 capitalize">{t.source || '-'}</td>
                                                            <td className="p-3">
                                                                {t.tx_type === "earn"
                                                                    ? t.related_event_name
                                                                    : t.tx_type === "spend"
                                                                        ? t.related_reward_name
                                                                        : t.notes
                                                                }
                                                            </td>
                                                            <td className={`p-3 font-semibold`}>
                                                                <span
                                                                    style={{
                                                                        color:
                                                                            t.tx_type === "earn"
                                                                                ? "green"
                                                                                : t.tx_type === "spend"
                                                                                    ? "red"
                                                                                    : t.adjusted_points >= 0
                                                                                        ? "green"
                                                                                        : "red",
                                                                        fontWeight: 500,
                                                                    }}
                                                                >
                                                                    {t.tx_type === "earn" || (t.tx_type === "adjustment" && t.adjusted_points > 0)
                                                                        ? `+${t.adjusted_points}`
                                                                        : `-${Math.abs(t.adjusted_points)}`}
                                                                </span>
                                                            </td>
                                                            <td className="p-3">{formatDateToYMD(t.created_at)}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>

                            <TabsContent value="vouchers">
                                <div className="pt-4 min-h-[200px]">
                                    <h3 className="text-lg font-medium mb-2">Member Vouchers</h3>
                                    {vouchers.length === 0 ? (
                                        <p className="text-sm text-muted-foreground">No voucher records found.</p>
                                    ) : (
                                        <div className="border rounded-md overflow-x-auto">
                                            <table className="w-full text-sm">
                                                <thead className="bg-muted text-muted-foreground">
                                                    <tr>
                                                        <th className="p-3 text-left">Name</th>
                                                        <th className="p-3 text-left">Description</th>
                                                        <th className="p-3 text-left">Source</th>
                                                        <th className="p-3 text-left">Status</th>
                                                        <th className="p-3 text-left">Issued</th>
                                                        <th className="p-3 text-left">Expires</th>
                                                        <th className="p-3 text-left">Used At</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {vouchers.map((v, i) => (
                                                        <tr key={i} className="border-t">
                                                            <td className="p-3 font-medium">{v.name}</td>
                                                            <td className="p-3">{v.description}</td>
                                                            <td className="p-3">{v.source}</td>
                                                            <td className="p-3">{renderVoucherStatus(v.status)}</td>
                                                            <td className="p-3">{formatDateToYMD(v.created_at)}</td>
                                                            <td className="p-3">{formatDateToYMD(v.expiry_date)}</td>
                                                            <td className="p-3">{v.used_at ? formatDateToYMD(v.used_at) : '-'}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    )}
                                </div>
                            </TabsContent>
                        </Tabs>
                    )}
                </CardContent>
            </Card>

            <AdjustPointsModal
                open={showAdjustModal}
                onClose={() => setShowAdjustModal(false)}
                memberId={id}
                onSuccess={fetchMemberDetail}
            />
        </div>
    )
}
