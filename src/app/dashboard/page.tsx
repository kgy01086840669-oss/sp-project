'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

type SupplyPlan = {
  id: string
  so: string
  revision: string
  code: string
  item: string
  quantity: number
}

export default function Dashboard() {
  const [plans, setPlans] = useState<SupplyPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPlans = async () => {
      const { data, error } = await supabase
        .from('supply_plans')
        .select('*')
        .order('so', { ascending: true })

      if (error) {
        console.error(error)
      } else {
        setPlans(data || [])
      }
      setLoading(false)
    }

    fetchPlans()
  }, [])

  const totalQuantity = plans.reduce((sum, p) => sum + p.quantity, 0)
  const uniqueSO = [...new Set(plans.map((p) => p.so))].length
  const uniqueItems = [...new Set(plans.map((p) => p.item))].length

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: 'white', padding: '32px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>OEM 공급계획 대시보드</h1>
      <p style={{ color: '#94a3b8', marginBottom: '32px' }}>이번 달 공급계획 현황</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
        <div style={{ background: '#1e293b', borderRadius: '12px', padding: '24px' }}>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>총 SO 수</p>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#3b82f6' }}>{uniqueSO}</p>
        </div>
        <div style={{ background: '#1e293b', borderRadius: '12px', padding: '24px' }}>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>총 품목 수</p>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#10b981' }}>{uniqueItems}</p>
        </div>
        <div style={{ background: '#1e293b', borderRadius: '12px', padding: '24px' }}>
          <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px' }}>총 수량</p>
          <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#f59e0b' }}>{totalQuantity.toLocaleString()}</p>
        </div>
      </div>

      <div style={{ background: '#1e293b', borderRadius: '12px', padding: '24px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>공급계획 목록</h2>
        {loading ? (
          <p style={{ color: '#94a3b8' }}>불러오는 중...</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155' }}>
                {['SO', '차수', '코드', '품목', '수량'].map((h) => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#94a3b8', fontSize: '14px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #334155' }}>
                  <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.so}</td>
                  <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.revision}</td>
                  <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.code}</td>
                  <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.item}</td>
                  <td style={{ padding: '12px 16px', fontSize: '14px' }}>{p.quantity.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}