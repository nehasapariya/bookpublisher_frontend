import { createSlice } from '@reduxjs/toolkit';

const MOCK_INVENTORY = [
  { id: 1, title: 'The Art of Clean Code', author: 'Robert C. Martin', genre: 'Technology', price: 29.99, stock: 142, sold: 310, cover: 'https://picsum.photos/seed/book1/300/420', sku: 'BK-1001', status: 'in_stock' },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', genre: 'Self-Help', price: 19.99, stock: 8, sold: 520, cover: 'https://picsum.photos/seed/book2/300/420', sku: 'BK-1002', status: 'low_stock' },
  { id: 3, title: 'Dune', author: 'Frank Herbert', genre: 'Science Fiction', price: 14.99, stock: 0, sold: 280, cover: 'https://picsum.photos/seed/book3/300/420', sku: 'BK-1003', status: 'out_of_stock' },
  { id: 4, title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'History', price: 17.99, stock: 95, sold: 190, cover: 'https://picsum.photos/seed/book4/300/420', sku: 'BK-1004', status: 'in_stock' },
  { id: 5, title: 'The Pragmatic Programmer', author: 'David Thomas', genre: 'Technology', price: 34.99, stock: 3, sold: 145, cover: 'https://picsum.photos/seed/book5/300/420', sku: 'BK-1005', status: 'low_stock' },
  { id: 6, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Fiction', price: 9.99, stock: 210, sold: 430, cover: 'https://picsum.photos/seed/book6/300/420', sku: 'BK-1006', status: 'in_stock' },
  { id: 7, title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', genre: 'Psychology', price: 16.99, stock: 67, sold: 220, cover: 'https://picsum.photos/seed/book7/300/420', sku: 'BK-1007', status: 'in_stock' },
  { id: 8, title: 'The Alchemist', author: 'Paulo Coelho', genre: 'Fiction', price: 12.99, stock: 0, sold: 380, cover: 'https://picsum.photos/seed/book8/300/420', sku: 'BK-1008', status: 'out_of_stock' },
];

const MOCK_VENDOR_ORDERS = [
  { id: 'VO-2001', customer: 'Alice Johnson', email: 'alice@example.com', items: [{ title: 'Atomic Habits', qty: 2, price: 19.99 }, { title: 'Sapiens', qty: 1, price: 17.99 }], total: 57.97, status: 'pending', date: '2024-12-20', address: '45 Oak Ave, Boston, MA 02101', shipping: 'Standard' },
  { id: 'VO-2002', customer: 'Bob Martinez', email: 'bob@example.com', items: [{ title: 'The Art of Clean Code', qty: 1, price: 29.99 }], total: 29.99, status: 'processing', date: '2024-12-19', address: '12 Pine St, Chicago, IL 60601', shipping: 'Express' },
  { id: 'VO-2003', customer: 'Carol White', email: 'carol@example.com', items: [{ title: 'The Great Gatsby', qty: 3, price: 9.99 }, { title: 'The Alchemist', qty: 2, price: 12.99 }], total: 55.95, status: 'shipped', date: '2024-12-18', address: '78 Elm Rd, Seattle, WA 98101', shipping: 'Standard', trackingId: 'TRK-88291' },
  { id: 'VO-2004', customer: 'David Kim', email: 'david@example.com', items: [{ title: 'Dune', qty: 1, price: 14.99 }, { title: 'Thinking, Fast and Slow', qty: 1, price: 16.99 }], total: 31.98, status: 'delivered', date: '2024-12-15', address: '33 Maple Dr, Austin, TX 78701', shipping: 'Express', trackingId: 'TRK-77182' },
  { id: 'VO-2005', customer: 'Emma Davis', email: 'emma@example.com', items: [{ title: 'Atomic Habits', qty: 5, price: 19.99 }], total: 99.95, status: 'pending', date: '2024-12-21', address: '90 Cedar Ln, Miami, FL 33101', shipping: 'Bulk' },
  { id: 'VO-2006', customer: 'Frank Lee', email: 'frank@example.com', items: [{ title: 'The Pragmatic Programmer', qty: 2, price: 34.99 }], total: 69.98, status: 'delivered', date: '2024-12-10', address: '55 Birch Blvd, Denver, CO 80201', shipping: 'Standard', trackingId: 'TRK-66073' },
];

const MOCK_VENDOR_EARNINGS = [
  { id: 1, month: 'Jul 2024', revenue: 3240, orders: 58, status: 'paid' },
  { id: 2, month: 'Aug 2024', revenue: 4820, orders: 86, status: 'paid' },
  { id: 3, month: 'Sep 2024', revenue: 3960, orders: 71, status: 'paid' },
  { id: 4, month: 'Oct 2024', revenue: 6140, orders: 110, status: 'paid' },
  { id: 5, month: 'Nov 2024', revenue: 5380, orders: 96, status: 'paid' },
  { id: 6, month: 'Dec 2024', revenue: 7920, orders: 142, status: 'pending' },
];

const MOCK_SHIPMENTS = [
  { id: 'SHP-3001', orderId: 'VO-2003', customer: 'Carol White', carrier: 'FedEx', trackingId: 'TRK-88291', status: 'in_transit', origin: 'Boston, MA', destination: 'Seattle, WA', estimatedDelivery: '2024-12-23', lastUpdate: 'Package in transit - Chicago hub' },
  { id: 'SHP-3002', orderId: 'VO-2004', customer: 'David Kim', carrier: 'UPS', trackingId: 'TRK-77182', status: 'delivered', origin: 'Boston, MA', destination: 'Austin, TX', estimatedDelivery: '2024-12-16', lastUpdate: 'Delivered to front door' },
  { id: 'SHP-3003', orderId: 'VO-2006', customer: 'Frank Lee', carrier: 'USPS', trackingId: 'TRK-66073', status: 'delivered', origin: 'Boston, MA', destination: 'Denver, CO', estimatedDelivery: '2024-12-12', lastUpdate: 'Delivered to mailbox' },
];

const vendorSlice = createSlice({
  name: 'vendor',
  initialState: {
    inventory: MOCK_INVENTORY,
    orders: MOCK_VENDOR_ORDERS,
    earnings: MOCK_VENDOR_EARNINGS,
    shipments: MOCK_SHIPMENTS,
    selectedOrder: null,
  },
  reducers: {
    updateStock(state, { payload: { id, stock } }) {
      const item = state.inventory.find((i) => i.id === id);
      if (item) {
        item.stock = stock;
        item.status = stock === 0 ? 'out_of_stock' : stock <= 10 ? 'low_stock' : 'in_stock';
      }
    },
    addInventoryItem(state, { payload }) {
      state.inventory.unshift({ ...payload, id: Date.now(), sold: 0, status: payload.stock > 10 ? 'in_stock' : payload.stock > 0 ? 'low_stock' : 'out_of_stock' });
    },
    updateOrderStatus(state, { payload: { id, status } }) {
      const order = state.orders.find((o) => o.id === id);
      if (order) order.status = status;
    },
    setSelectedOrder(state, { payload }) {
      state.selectedOrder = state.orders.find((o) => o.id === payload) || null;
    },
    addShipment(state, { payload }) {
      state.shipments.unshift({ ...payload, id: `SHP-${Date.now()}` });
    },
  },
});

export const { updateStock, addInventoryItem, updateOrderStatus, setSelectedOrder, addShipment } = vendorSlice.actions;
export default vendorSlice.reducer;
