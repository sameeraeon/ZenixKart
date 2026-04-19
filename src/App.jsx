import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import DashboardLayout from "./components/layout/DashboardLayout";
import ProtectedRoute from "./components/routing/ProtectedRoute";
import RoleRoute from "./components/routing/RoleRoute";
import CartPage from "./pages/CartPage";
import CategoriesPage from "./pages/CategoriesPage";
import CheckoutPage from "./pages/CheckoutPage";
import CustomerOrdersPage from "./pages/CustomerOrdersPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import AccountPage from "./pages/AccountPage";
import DropshipperAddProductPage from "./pages/dropshipper/DropshipperAddProductPage";
import DropshipperDashboardPage from "./pages/dropshipper/DropshipperDashboardPage";
import DropshipperEarningsPage from "./pages/dropshipper/DropshipperEarningsPage";
import DropshipperOrdersPage from "./pages/dropshipper/DropshipperOrdersPage";
import DropshipperProductsPage from "./pages/dropshipper/DropshipperProductsPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ProductPage from "./pages/ProductPage";
import RegisterPage from "./pages/RegisterPage";
import RoleAuthPage from "./pages/RoleAuthPage";
import SellerAddProductPage from "./pages/seller/SellerAddProductPage";
import SellerDashboardPage from "./pages/seller/SellerDashboardPage";
import SellerEarningsPage from "./pages/seller/SellerEarningsPage";
import SellerOrdersPage from "./pages/seller/SellerOrdersPage";
import SellerProductsPage from "./pages/seller/SellerProductsPage";

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/account/orders" element={<CustomerOrdersPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/seller/auth" element={<RoleAuthPage role="seller" />} />
        <Route path="/dropshipper/auth" element={<RoleAuthPage role="dropshipper" />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route
          path="/seller/dashboard"
          element={
            <RoleRoute allowedRoles={["seller"]}>
              <SellerDashboardPage />
            </RoleRoute>
          }
        />
        <Route
          path="/seller/products"
          element={
            <RoleRoute allowedRoles={["seller"]}>
              <SellerProductsPage />
            </RoleRoute>
          }
        />
        <Route
          path="/seller/add-product"
          element={
            <RoleRoute allowedRoles={["seller"]}>
              <SellerAddProductPage />
            </RoleRoute>
          }
        />
        <Route
          path="/seller/orders"
          element={
            <RoleRoute allowedRoles={["seller"]}>
              <SellerOrdersPage />
            </RoleRoute>
          }
        />
        <Route
          path="/seller/earnings"
          element={
            <RoleRoute allowedRoles={["seller"]}>
              <SellerEarningsPage />
            </RoleRoute>
          }
        />

        <Route
          path="/dropshipper/dashboard"
          element={
            <RoleRoute allowedRoles={["dropshipper"]}>
              <DropshipperDashboardPage />
            </RoleRoute>
          }
        />
        <Route
          path="/dropshipper/products"
          element={
            <RoleRoute allowedRoles={["dropshipper"]}>
              <DropshipperProductsPage />
            </RoleRoute>
          }
        />
        <Route
          path="/dropshipper/add-product"
          element={
            <RoleRoute allowedRoles={["dropshipper"]}>
              <DropshipperAddProductPage />
            </RoleRoute>
          }
        />
        <Route
          path="/dropshipper/orders"
          element={
            <RoleRoute allowedRoles={["dropshipper"]}>
              <DropshipperOrdersPage />
            </RoleRoute>
          }
        />
        <Route
          path="/dropshipper/earnings"
          element={
            <RoleRoute allowedRoles={["dropshipper"]}>
              <DropshipperEarningsPage />
            </RoleRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
