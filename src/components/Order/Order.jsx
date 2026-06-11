import React from 'react';
import './Order.css';

const ORDER_DATA = [
  { id: '#ORD-1023', date: '14 May 2026, 11:30 AM', customer: 'Rahul Kumar', items: '2x Margherita Pizza, 1x Coke', total: '₹550', status: 'Preparing' },
  { id: '#ORD-1022', date: '14 May 2026, 11:15 AM', customer: 'Sneha Patel', items: '1x Chicken Burger, 1x Fries', total: '₹280', status: 'Ready' },
  { id: '#ORD-1021', date: '14 May 2026, 10:45 AM', customer: 'Amit Singh', items: '1x Veg Hakka Noodles', total: '₹150', status: 'Delivered' },
];

function Order() {
  return (
    <div className="order-ui-container">
      <div className="order-header">
        <h2>Recent Orders</h2>
        <div className="order-filters">
          <button className="active">All Orders</button>
          <button>Preparing</button>
          <button>Ready</button>
          <button>Delivered</button>
        </div>
      </div>
      <div className="order-list">
        {ORDER_DATA.map(order => (
          <div key={order.id} className="order-card-ui">
            <div className="order-card-header">
              <span className="order-id">{order.id}</span>
              <span className={`order-status-badge ${order.status.toLowerCase()}`}>{order.status}</span>
            </div>
            <div className="order-card-body">
              <div className="order-info-item">
                <span className="label">Customer:</span>
                <span className="value">{order.customer}</span>
              </div>
              <div className="order-info-item">
                <span className="label">Date:</span>
                <span className="value">{order.date}</span>
              </div>
              <div className="order-info-item">
                <span className="label">Items:</span>
                <span className="value">{order.items}</span>
              </div>
            </div>
            <div className="order-card-footer">
              <span className="order-total">Total: {order.total}</span>
              <button className="action-btn">Update Status</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Order;
