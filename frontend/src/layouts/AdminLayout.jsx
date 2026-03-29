import React from 'react';
import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
    return (
        <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh' }}>
            <aside style={{ width: '250px', background: '#333', color: '#fff', padding: '1rem' }}>
                <h2>Admin Panel</h2>
                <ul>
                    <li><a href="/admin" style={{ color: '#fff' }}>Dashboard</a></li>
                    <li><a href="/" style={{ color: '#fff' }}>Back to Site</a></li>
                </ul>
            </aside>
            <main style={{ flex: 1, padding: '2rem' }}>
                <Outlet />
            </main>
        </div>
    );
};

export default AdminLayout;
