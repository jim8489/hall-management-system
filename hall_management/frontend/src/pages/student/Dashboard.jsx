import Card from '../../components/Card'
export default function Dashboard(){
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card title="Current Room">Room 204 · Block B</Card>
      <Card title="Unpaid Bills">৳ 1,200</Card>
      <Card title="Active Complaints">2 Open</Card>
    </div>
  )
}
