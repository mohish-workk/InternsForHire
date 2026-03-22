import React, { useState } from 'react';
import { 
  Users, 
  CheckSquare, 
  TrendingUp, 
  Search, 
  Bell, 
  Mail, 
  MoreVertical, 
  ChevronDown,
  LayoutDashboard,
  Settings,
  LogOut,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';

const statsData = [
  { title: 'Total Applicants', value: '1,245', change: '+12%', icon: Users },
  { title: 'Active Listings', value: '34', change: '+5%', icon: CheckSquare },
  { title: 'Monthly Revenue', value: '$45.2k', change: '+18.5%', icon: TrendingUp },
];

const mockUsers = [
  { id: 1, name: 'Alice Johnson', email: 'alice.j@example.com', role: 'Student', appliedFor: 'Frontend Developer', status: 'Shortlisted', date: 'Oct 24, 2026' },
  { id: 2, name: 'TechFlow Inc.', email: 'hr@techflow.com', role: 'Employer', appliedFor: 'N/A', status: 'Verified', date: 'Oct 23, 2026' },
  { id: 3, name: 'Catherine Lee', email: 'cat.lee@example.com', role: 'Student', appliedFor: 'Backend Engineer', status: 'Interviewing', date: 'Oct 21, 2026' },
  { id: 4, name: 'Nova Studio', email: 'careers@novastudio.com', role: 'Employer', appliedFor: 'N/A', status: 'Pending Review', date: 'Oct 20, 2026' },
  { id: 5, name: 'Emily Davis', email: 'emily.d@example.com', role: 'Student', appliedFor: 'Data Scientist', status: 'Shortlisted', date: 'Oct 19, 2026' },
];

const mockJobsPending = [
  { id: 101, title: 'Senior React Developer', company: 'TechFlow Inc.', type: 'Full-time', submittedAt: 'Oct 24, 2026', status: 'Pending' },
  { id: 102, title: 'Marketing Lead', company: 'Nova Studio', type: 'Contract', submittedAt: 'Oct 23, 2026', status: 'Pending' },
  { id: 103, title: 'Backend Engineer', company: 'DataSync', type: 'Full-time', submittedAt: 'Oct 22, 2026', status: 'Pending' },
];

const mockTransactions = [
  { id: 'TXN-A1B2C3', employer: 'TechFlow Inc.', plan: 'Enterprise', amount: '$999', date: 'Oct 24, 2026', status: 'Completed' },
  { id: 'TXN-X9Y8Z7', employer: 'Nova Studio', plan: 'Pro', amount: '$299', date: 'Oct 22, 2026', status: 'Completed' },
  { id: 'TXN-L5M6N7', employer: 'DataSync', plan: 'Basic', amount: '$99', date: 'Oct 20, 2026', status: 'Completed' },
];

const statusColors = {
  'Pending': 'bg-yellow-100 text-yellow-800',
  'Shortlisted': 'bg-blue-100 text-blue-800',
  'Interviewing': 'bg-purple-100 text-purple-800',
  'Rejected': 'bg-red-100 text-red-800',
  'Verified': 'bg-green-100 text-green-800',
  'Pending Review': 'bg-orange-100 text-orange-800'
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState(mockUsers);
  const [jobs, setJobs] = useState(mockJobsPending);
  const [toastMessage, setToastMessage] = useState(null);

  const handleStatusChange = (id, newStatus) => {
    setUsers(users.map(user => user.id === id ? { ...user, status: newStatus } : user));
  };

  const handleJobAction = (id, action) => {
    setJobs(jobs.map(job => job.id === id ? { ...job, status: action === 'approve' ? 'Approved' : 'Rejected' } : job));
    setToastMessage(`Job listing has been ${action === 'approve' ? 'approved' : 'rejected'}.`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const sendEmail = (user) => {
    setToastMessage(`Email notification sent to ${user.name} (${user.email})`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'users':
        return (
          <div className="bg-white border border-dark-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-dark-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-dark-900">User Management</h2>
              <button className="text-sm font-semibold text-brand-600 hover:text-brand-700 bg-brand-50 px-4 py-2 rounded-lg">Export CSV</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-dark-50 text-dark-800/60 text-xs uppercase font-bold tracking-wider">
                  <tr>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">User</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">Role</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">Status</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">Joined Date</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-dark-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user.name}`} alt="" className="w-10 h-10 rounded-full border border-dark-200 bg-white" />
                          <div>
                            <p className="font-bold text-dark-900 text-sm">{user.name}</p>
                            <p className="text-xs text-dark-800/60">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-md ${user.role === 'Employer' ? 'bg-brand-100 text-brand-800' : 'bg-dark-100 text-dark-800'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`appearance-none px-3 py-1 text-xs font-bold rounded-full ${statusColors[user.status] || 'bg-dark-100 text-dark-800'}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-dark-800/70">{user.date}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => sendEmail(user)} className="p-2 text-dark-800 hover:text-brand-600 bg-white hover:bg-brand-50 rounded-lg transition-colors border border-transparent shadow-sm hover:border-brand-100" title="Send Email">
                            <Mail className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-dark-800/50 hover:text-dark-900 transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'jobs':
        return (
          <div className="bg-white border border-dark-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-dark-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-dark-900">Pending Job Approvals</h2>
            </div>
            <div className="p-6 grid gap-4">
              {jobs.map(job => (
                <div key={job.id} className="border border-dark-100 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-brand-200 transition-colors bg-dark-50/30">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-bold text-dark-900">{job.title}</h3>
                      <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${job.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : job.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {job.status}
                      </span>
                    </div>
                    <p className="text-sm text-dark-800/70">{job.company} • {job.type} • Submitted {job.submittedAt}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => handleJobAction(job.id, 'reject')}
                      disabled={job.status !== 'Pending'}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-lg font-semibold text-sm transition-colors disabled:opacity-50"
                    >
                      <XCircle className="w-4 h-4" /> Reject
                    </button>
                    <button 
                      onClick={() => handleJobAction(job.id, 'approve')}
                      disabled={job.status !== 'Pending'}
                      className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white hover:bg-brand-700 rounded-lg font-semibold text-sm transition-colors shadow-md shadow-brand-500/20 disabled:opacity-50"
                    >
                      <CheckCircle className="w-4 h-4" /> Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'revenue':
        return (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-dark-100 shadow-sm">
                <p className="text-sm font-semibold text-dark-800/60 mb-1">Monthly Recurring</p>
                <p className="text-3xl font-bold text-dark-900">$45,200</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-dark-100 shadow-sm">
                <p className="text-sm font-semibold text-dark-800/60 mb-1">Active Subscriptions</p>
                <p className="text-3xl font-bold text-dark-900">142</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-dark-100 shadow-sm">
                <p className="text-sm font-semibold text-dark-800/60 mb-1">Avg Revenue / Account</p>
                <p className="text-3xl font-bold text-dark-900">$318.30</p>
              </div>
            </div>

            <div className="bg-white border border-dark-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="px-6 py-5 border-b border-dark-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-dark-900">Recent Transactions</h2>
                <button className="text-sm font-semibold text-dark-800 hover:text-dark-900">Download Report</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left whitespace-nowrap">
                  <thead className="bg-dark-50 text-dark-800/60 text-xs uppercase font-bold tracking-wider">
                    <tr>
                      <th className="px-6 py-4 border-b border-dark-100 font-semibold">Transaction ID</th>
                      <th className="px-6 py-4 border-b border-dark-100 font-semibold">Employer</th>
                      <th className="px-6 py-4 border-b border-dark-100 font-semibold">Plan</th>
                      <th className="px-6 py-4 border-b border-dark-100 font-semibold">Amount</th>
                      <th className="px-6 py-4 border-b border-dark-100 font-semibold">Date</th>
                      <th className="px-6 py-4 border-b border-dark-100 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-100">
                    {mockTransactions.map((txn, idx) => (
                      <tr key={idx} className="hover:bg-dark-50/50 transition-colors">
                        <td className="px-6 py-4 font-mono text-sm text-dark-800">{txn.id}</td>
                        <td className="px-6 py-4 font-semibold text-dark-900 text-sm">{txn.employer}</td>
                        <td className="px-6 py-4 text-sm text-dark-800">{txn.plan}</td>
                        <td className="px-6 py-4 font-bold text-dark-900">{txn.amount}</td>
                        <td className="px-6 py-4 text-sm text-dark-800/70">{txn.date}</td>
                        <td className="px-6 py-4">
                          <span className="flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full w-fit">
                            <CheckCircle className="w-3 h-3" /> {txn.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'dashboard':
      default:
        return (
          <>
            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {statsData.map((stat, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-6 border border-dark-100 shadow-sm flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-dark-800/60 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-dark-900">{stat.value}</p>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${idx === 0 ? 'bg-blue-50 text-blue-600' : idx === 1 ? 'bg-brand-50 text-brand-600' : 'bg-green-50 text-green-600'}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">{stat.change}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Dashboard Recent Applicants Table */}
            <div className="bg-white border border-dark-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="px-6 py-5 border-b border-dark-100 flex items-center justify-between">
                <h2 className="text-lg font-bold text-dark-900">Recent Applicants</h2>
                <button onClick={() => setActiveTab('users')} className="text-sm font-semibold text-brand-600 hover:text-brand-700">View All Users</button>
              </div>
              <div className="overflow-x-auto">
              <table className="w-full text-left whitespace-nowrap">
                <thead className="bg-dark-50 text-dark-800/60 text-xs uppercase font-bold tracking-wider">
                  <tr>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">Applicant</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">Role Applied</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">Date</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold">Status</th>
                    <th className="px-6 py-4 border-b border-dark-100 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-100">
                  {users.filter(u => u.role === 'Student').slice(0, 4).map((user) => (
                    <tr key={user.id} className="hover:bg-dark-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user.name}`} alt="" className="w-10 h-10 rounded-full border border-dark-200 bg-white" />
                          <div>
                            <p className="font-bold text-dark-900 text-sm">{user.name}</p>
                            <p className="text-xs text-dark-800/60">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-dark-800">{user.appliedFor}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-dark-800/70">
                        {user.date}
                      </td>
                      <td className="px-6 py-4">
                        <div className="relative inline-block group">
                          <select 
                            value={user.status}
                            onChange={(e) => handleStatusChange(user.id, e.target.value)}
                            className={`appearance-none pl-3 pr-8 py-1 text-xs font-bold rounded-full outline-none cursor-pointer border-r-8 border-transparent mix-blend-multiply ${statusColors[user.status] || 'bg-dark-100'}`}
                            style={{ backgroundImage: 'none' }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Interviewing">Interviewing</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                          <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-current opacity-70 pointer-events-none" />
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => sendEmail(user)}
                            className="p-2 text-dark-800 hover:text-brand-600 bg-white hover:bg-brand-50 rounded-lg transition-colors border border-transparent shadow-sm hover:border-brand-100"
                            title="Send Email"
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-dark-800/50 hover:text-dark-900 transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="flex h-screen bg-dark-50 text-dark-800 font-sans font-medium overflow-hidden">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-brand-600 text-white px-6 py-3 rounded-lg shadow-xl z-50 flex items-center gap-2 animate-in slide-in-from-bottom">
          <Mail className="w-5 h-5" />
          {toastMessage}
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-dark-100 flex-shrink-0 flex flex-col hidden md:flex">
        <div className="h-20 flex items-center px-6 border-b border-dark-100">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center mr-3">
            <span className="text-white text-lg font-bold">C</span>
          </div>
          <span className="font-bold text-xl text-dark-900 tracking-tight">Admin Flow</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold transition-colors ${activeTab === 'dashboard' ? 'bg-brand-50 text-brand-700' : 'text-dark-800/70 hover:bg-dark-50 hover:text-dark-900'}`}
          >
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold transition-colors ${activeTab === 'users' ? 'bg-brand-50 text-brand-700' : 'text-dark-800/70 hover:bg-dark-50 hover:text-dark-900'}`}
          >
            <Users className="w-5 h-5" /> User Management
          </button>
          <button 
            onClick={() => setActiveTab('jobs')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold transition-colors ${activeTab === 'jobs' ? 'bg-brand-50 text-brand-700' : 'text-dark-800/70 hover:bg-dark-50 hover:text-dark-900'}`}
          >
            <CheckSquare className="w-5 h-5" /> Job Approvals
          </button>
          <button 
            onClick={() => setActiveTab('revenue')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold transition-colors ${activeTab === 'revenue' ? 'bg-brand-50 text-brand-700' : 'text-dark-800/70 hover:bg-dark-50 hover:text-dark-900'}`}
          >
            <TrendingUp className="w-5 h-5" /> Revenue Analytics
          </button>
        </nav>
        
        <div className="p-4 border-t border-dark-100">
          <button className="w-full flex items-center gap-3 px-3 py-2 text-dark-800/70 hover:text-dark-900 font-semibold text-left">
            <Settings className="w-5 h-5" /> Settings
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2 text-red-600 hover:text-red-700 mt-2 font-semibold text-left">
            <LogOut className="w-5 h-5" /> Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-dark-100 flex items-center justify-between px-6 lg:px-10 shrink-0">
          <div className="flex-1 flex w-full">
            <div className="relative w-full max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <Search className="w-5 h-5 text-dark-800/40" />
              </span>
              <input 
                type="text" 
                className="w-full bg-dark-50 border border-transparent focus:border-brand-500 focus:bg-white rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none transition-colors" 
                placeholder="Search users, jobs, or companies..." 
              />
            </div>
          </div>
          <div className="flex items-center gap-5 ml-4">
            <button className="relative p-2 text-dark-800/60 hover:text-dark-900 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-px h-8 bg-dark-100"></div>
            <div className="flex items-center gap-3 cursor-pointer">
              <img src="https://api.dicebear.com/7.x/notionists/svg?seed=admin" alt="Admin avatar" className="w-10 h-10 rounded-full bg-brand-100 border border-brand-200" />
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-dark-900 leading-tight">Admin User</p>
                <p className="text-xs text-dark-800/60 leading-tight">Superadmin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content Area */}
        <div className="flex-1 overflow-auto p-6 lg:p-10">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
