import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/context/CartContext";
import { QueueProvider } from "@/context/QueueContext";

import Home from "./pages/Home.tsx";
import Menu from "./pages/Menu.tsx";
import ProductDetails from "./pages/ProductDetails.tsx";
import Cart from "./pages/Cart.tsx";
import Checkout from "./pages/Checkout.tsx";
import Booking from "./pages/Booking.tsx";
import QrTable from "./pages/QrTable.tsx";
import QueueJoin from "./pages/QueueJoin.tsx";
import QueueStatus from "./pages/QueueStatus.tsx";

import AdminOverview from "./pages/admin/Overview.tsx";
import AdminOrders from "./pages/admin/Orders.tsx";
import AdminMenu from "./pages/admin/MenuAdmin.tsx";
import AdminTables from "./pages/admin/Tables.tsx";
import AdminBookings from "./pages/admin/Bookings.tsx";
import AdminInvoices from "./pages/admin/Invoices.tsx";
import AdminQueue from "./pages/admin/Queue.tsx";

import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <CartProvider>
         <QueueProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/menu/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/qr" element={<QrTable />} />
            <Route path="/queue" element={<QueueJoin />} />
            <Route path="/queue/status" element={<QueueStatus />} />

            <Route path="/admin" element={<AdminOverview />} />
            <Route path="/admin/queue" element={<AdminQueue />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/menu" element={<AdminMenu />} />
            <Route path="/admin/tables" element={<AdminTables />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/invoices" element={<AdminInvoices />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
         </QueueProvider>
        </CartProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
