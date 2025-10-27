
import AuthLayout from '@/layout/AuthLayout';
import UnifiedLayout from '@/layout/UnifiedLayout';
import ForgotPassword from '@/pages/Auth/ForgotPassword';
import OtpVerification from '@/pages/Auth/OtpVerification';
import SetPassword from '@/pages/Auth/SetPassword';
import SignIn from '@/pages/Auth/SignIn';
import SignUp from '@/pages/Auth/SignUp';
import Success from '@/pages/Auth/Success';
import ManagerHome from '@/pages/ManagerDashboard/home';
import CreateWorkOrder from '@/pages/ManagerDashboard/CreateWorkOrder';
import WorkOrder from '@/pages/ManagerDashboard/work-order';
import WorkOrderDetailsPage from '@/pages/ManagerDashboard/work-order/WorkOrderDetailsPage';
import EditWorkOrder from '@/pages/ManagerDashboard/work-order/EditWorkOrder';
import TechnicianHome from '@/pages/TechnicianDashboard/Home';
import TechnicianWorkOrder from '@/pages/TechnicianDashboard/workorder';
import TechnicianWorkOrderDetails from '@/pages/TechnicianDashboard/workorder/WorkOrderDetailsPage';
import TechnicianCompletedOrders from '@/pages/TechnicianDashboard/completed-orders';
import TechnicianCompletedOrderDetails from '@/pages/TechnicianDashboard/completed-orders/CompletedOrderDetailsPage';
import TechnicianInspection from '@/pages/TechnicianDashboard/inspection';
import TechnicianInspectionDetails from '@/pages/TechnicianDashboard/inspection/InspectionDetailsPage';
import TechnicianSettings from '@/pages/TechnicianDashboard/Settings';
import NotFound from '@/components/NotFound';
import { createBrowserRouter } from 'react-router-dom';
import CompleteOrder from '@/pages/ManagerDashboard/complete-order';
import CompleteOrderDetailsPage from '@/pages/ManagerDashboard/complete-order/CompleteOrderDetailsPage';
import BuildingOrder from '@/pages/ManagerDashboard/building-order';
import AddBuilding from '@/pages/ManagerDashboard/building-order/AddBuilding';
import Employee from '@/pages/ManagerDashboard/emplyee';
import Inspection from '@/pages/ManagerDashboard/insfictions';
import InspectionDetailsPage from '@/pages/ManagerDashboard/insfictions/InspectionDetailsPage';
import CreateInspection from '@/pages/ManagerDashboard/insfictions/CreateInspection';
import Settings from '@/pages/ManagerDashboard/settings';
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRoute from './RoleBasedRoute';

// ============================================================================
// MAIN ROUTER CONFIGURATION
// ============================================================================

const router = createBrowserRouter([
  // Authentication Routes
  // ===============================
  // AUTH ROUTES (public)
  // ===============================
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      {
        path: 'sign-in',
        element: <SignIn />,
      },
      {
        path: 'sign-up',
        element: <SignUp />,
      },
      {
        path: 'forgot-password',
        element: <ForgotPassword />,
      },
      {
        path: 'set-password',
        element: <SetPassword />,
      },
      {
        path: 'otp-verification',
        element: <OtpVerification />,
      },
      {
        path: 'success',
        element: <Success />,
      },
    ],
  },
  // ===============================
  // PROTECTED ROUTES
  // ===============================

  // Manager Dashboard Routes
  // {
  //   path: '/',
  //   element: <UnifiedLayout />,
  //   children: [
  //     {
  //       index: true,
  //       element: <ManagerHome />,
  //     },
  //     {
  //       path: 'work-order',
  //       element: <WorkOrder />,
  //     },
  //     {
  //       path: 'work-order/:id',
  //       element: <WorkOrderDetailsPage />,
  //     },
  //     {
  //       path: 'completed-orders',
  //       element: <CompleteOrder />,
  //     },
  //     {
  //       path: 'completed-orders/:id',
  //       element: <CompleteOrderDetailsPage />,
  //     },
  //     {
  //       path: 'buildings',
  //       element: <BuildingOrder />,
  //     },
  //     {
  //       path: 'buildings/add',
  //       element: <AddBuilding />,
  //     },
  //     {
  //       path: 'employees',
  //       element: <Employee />,
  //     },
  //     {
  //       path: 'inspection',
  //       element: <Inspection />,
  //     },
  //     {
  //       path: 'inspection/create',
  //       element: <CreateInspection />,
  //     },
  //     {
  //       path: 'inspection/:id',
  //       element: <InspectionDetailsPage />,
  //     },
  //     {
  //       path: 'settings',
  //       element: <Settings />,
  //     },
  //     {
  //       path: 'create-work-order',
  //       element: <CreateWorkOrder />,
  //     }
  //   ],
  // },

  {
    element: <ProtectedRoute />, // <--- check for token first
    children: [
      // MANAGER DASHBOARD (role-based)
      {
        element: <RoleBasedRoute allowedRoles={["manager"]} />,
        children: [
          {
            path: "/",
            element: <UnifiedLayout />,
            children: [
              { index: true, element: <ManagerHome /> },
              { path: "work-order", element: <WorkOrder /> },
              { path: "work-order/:id", element: <WorkOrderDetailsPage /> },
              { path: "work-order/:id/edit", element: <EditWorkOrder /> },
              { path: "completed-orders", element: <CompleteOrder /> },
              { path: "completed-orders/:id", element: <CompleteOrderDetailsPage /> },
              { path: "buildings", element: <BuildingOrder /> },
              { path: "buildings/add", element: <AddBuilding /> },
              { path: "employees", element: <Employee /> },
              { path: "inspection", element: <Inspection /> },
              { path: "inspection/create", element: <CreateInspection /> },
              { path: "inspection/:id", element: <InspectionDetailsPage /> },
              { path: "settings", element: <Settings /> },
              { path: "create-work-order", element: <CreateWorkOrder /> },
            ],
          },
        ],
      },

      // Technician Dashboard Routes
      // {
      //   path: '/technician',
      //   element: <UnifiedLayout />,
      //   children: [
      //     {
      //       index: true,
      //       element: <TechnicianHome />,
      //     },
      //     {
      //       path: 'work-order',
      //       element: <TechnicianWorkOrder />,
      //     },
      //     {
      //       path: 'work-order/:id',
      //       element: <TechnicianWorkOrderDetails />,
      //     },
      //     {
      //       path: 'completed-orders',
      //       element: <TechnicianCompletedOrders />,
      //     },
      //     {
      //       path: 'completed-orders/:id',
      //       element: <TechnicianCompletedOrderDetails />,
      //     },
      //     {
      //       path: 'inspection',
      //       element: <TechnicianInspection />,
      //     },
      //     {
      //       path: 'inspection/:id',
      //       element: <TechnicianInspectionDetails />,
      //     },
      //     {
      //       path: 'settings',
      //       element: <TechnicianSettings />,
      //     },
      //   ],
      // },
      {
        element: <RoleBasedRoute allowedRoles={["technician"]} />,
        children: [
          {
            path: "/technician",
            element: <UnifiedLayout />,
            children: [
              { index: true, element: <TechnicianHome /> },
              { path: "work-order", element: <TechnicianWorkOrder /> },
              { path: "work-order/:id", element: <TechnicianWorkOrderDetails /> },
              { path: "completed-orders", element: <TechnicianCompletedOrders /> },
              { path: "completed-orders/:id", element: <TechnicianCompletedOrderDetails /> },
              { path: "inspection", element: <TechnicianInspection /> },
              { path: "inspection/:id", element: <TechnicianInspectionDetails /> },
              { path: "settings", element: <TechnicianSettings /> },
            ],
          },
        ],
      },
    ],
  },

  // 404 Not Found Route
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
