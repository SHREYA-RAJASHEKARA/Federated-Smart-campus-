import { useEffect, useState } from 'react';

type Department = { id: number; name: string; head: string };
type RoleEntry = { id: number; name: string; scope: string };

const departmentsStorageKey = 'smart-campus-departments';
const rolesStorageKey = 'smart-campus-roles';

const AdminBoard = () => {
  const stats = [
    { title: 'Active Users', value: '4,812' },
    { title: 'Departments', value: '18' },
    { title: 'Placement Drives', value: '67' },
    { title: 'Federated Nodes', value: '12' }
  ];

  const governanceItems = [
    'Review role changes',
    'Sync department status',
    'Inspect federated training rounds'
  ];

  const initialDepartments: Department[] = [
    { id: 1, name: 'Computer Science', head: 'Dr. Rao' },
    { id: 2, name: 'Electronics', head: 'Prof. Mehta' }
  ];

  const initialRoles: RoleEntry[] = [
    { id: 1, name: 'Admin', scope: 'Full control' },
    { id: 2, name: 'Faculty', scope: 'Academic workflows' },
    { id: 3, name: 'Placement', scope: 'Recruitment workflows' },
    { id: 4, name: 'Student', scope: 'Personal dashboard' }
  ];

  const [departments, setDepartments] = useState<Department[]>(() => {
    if (typeof window === 'undefined') return initialDepartments;
    const saved = window.localStorage.getItem(departmentsStorageKey);
    return saved ? JSON.parse(saved) : initialDepartments;
  });
  const [roles, setRoles] = useState<RoleEntry[]>(() => {
    if (typeof window === 'undefined') return initialRoles;
    const saved = window.localStorage.getItem(rolesStorageKey);
    return saved ? JSON.parse(saved) : initialRoles;
  });
  const [form, setForm] = useState({ id: null as number | null, name: '', head: '' });
  const [roleForm, setRoleForm] = useState({ id: null as number | null, name: '', scope: '' });

  useEffect(() => {
    window.localStorage.setItem(departmentsStorageKey, JSON.stringify(departments));
  }, [departments]);

  useEffect(() => {
    window.localStorage.setItem(rolesStorageKey, JSON.stringify(roles));
  }, [roles]);

  const resetForm = () => setForm({ id: null, name: '', head: '' });
  const resetRoleForm = () => setRoleForm({ id: null, name: '', scope: '' });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.head.trim()) return;

    if (form.id) {
      setDepartments((current) => current.map((item) => (item.id === form.id ? { ...item, name: form.name.trim(), head: form.head.trim() } : item)));
    } else {
      setDepartments((current) => [...current, { id: Date.now(), name: form.name.trim(), head: form.head.trim() }]);
    }

    resetForm();
  };

  const handleRoleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!roleForm.name.trim() || !roleForm.scope.trim()) return;

    if (roleForm.id) {
      setRoles((current) => current.map((item) => (item.id === roleForm.id ? { ...item, name: roleForm.name.trim(), scope: roleForm.scope.trim() } : item)));
    } else {
      setRoles((current) => [...current, { id: Date.now(), name: roleForm.name.trim(), scope: roleForm.scope.trim() }]);
    }

    resetRoleForm();
  };

  return (
    <div className="page">
      <section className="section">
        <h1 className="section-title">Admin Dashboard</h1>
        <p className="section-intro">Oversee users, departments, placement operations, reporting, and federated learning networks.</p>
        <div className="feature-grid">
          {stats.map((stat) => (
            <article key={stat.title} className="feature-card">
              <h3>{stat.title}</h3>
              <div className="big-number">{stat.value}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section panel-split">
        <div className="panel crud-shell">
          <h3>Department Management</h3>
          <p className="section-intro">Create, update, or remove academic departments in the platform.</p>
          <form className="crud-form" onSubmit={handleSubmit}>
            <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Department name" />
            <input value={form.head} onChange={(event) => setForm((current) => ({ ...current, head: event.target.value }))} placeholder="Department head" />
            <button type="submit">{form.id ? 'Update' : 'Add'}</button>
            {form.id ? <button type="button" className="btn-secondary" onClick={resetForm}>Cancel</button> : null}
          </form>
          <div className="crud-list">
            {departments.map((department) => (
              <div key={department.id} className="crud-item">
                <div>
                  <div className="crud-title">{department.name}</div>
                  <div className="crud-meta"><span className="status-pill">Head</span><span>{department.head}</span></div>
                </div>
                <div className="crud-actions">
                  <button type="button" onClick={() => setForm({ id: department.id, name: department.name, head: department.head })}>Edit</button>
                  <button type="button" className="danger" onClick={() => setDepartments((current) => current.filter((item) => item.id !== department.id))}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <h3>Role Management</h3>
          <p>Configure the permission groups that appear across the platform.</p>
          <ul className="feature-list">
            {governanceItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <form className="crud-form" onSubmit={handleRoleSubmit}>
            <input value={roleForm.name} onChange={(event) => setRoleForm((current) => ({ ...current, name: event.target.value }))} placeholder="Role name" />
            <input value={roleForm.scope} onChange={(event) => setRoleForm((current) => ({ ...current, scope: event.target.value }))} placeholder="Scope" />
            <button type="submit">{roleForm.id ? 'Update' : 'Add'}</button>
            {roleForm.id ? <button type="button" className="btn-secondary" onClick={resetRoleForm}>Cancel</button> : null}
          </form>
          <div className="crud-list">
            {roles.map((role) => (
              <div key={role.id} className="crud-item">
                <div>
                  <div className="crud-title">{role.name}</div>
                  <div className="crud-meta"><span className="status-pill">Scope</span><span>{role.scope}</span></div>
                </div>
                <div className="crud-actions">
                  <button type="button" onClick={() => setRoleForm({ id: role.id, name: role.name, scope: role.scope })}>Edit</button>
                  <button type="button" className="danger" onClick={() => setRoles((current) => current.filter((item) => item.id !== role.id))}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminBoard;
