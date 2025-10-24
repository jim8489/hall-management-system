export default function ApproveAccounts(){
    return (
      <div className="page">
        <div className="card">
          <h2 className="text-xl font-semibold mb-2">Approve Student Accounts</h2>
          <p className="text-slate-600">Use the Students page to approve/delete. You can also add a dedicated pending list here by hitting <code>/api/admin/students?status=pending</code>.</p>
        </div>
      </div>
    );
  }
  