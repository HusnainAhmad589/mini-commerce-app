import { useEffect, useState } from "react";
import API from "../services/api";
import "./Orders.css";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="orders-page">
      <div className="orders-container">
        <h1>My Orders</h1>

        {orders.length === 0 ? (
          <h2>No Orders Found</h2>
        ) : (
          orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div>
                <h2>Order #{order.id}</h2>

                <p>
                  {new Date(order.created_at).toLocaleDateString()}
                </p>
              </div>

              <div>
                <span className="status pending">
                  Placed
                </span>
              </div>

              <div>
                <h2>Rs {order.total_amount}</h2>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}