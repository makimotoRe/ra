import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CustomRoutes } from "react-admin";
import { Route, createBrowserRouter, RouterProvider } from "react-admin/node_modules/react-router";
import { BrowserRouter } from "react-router-dom";
import AuthLogin from "./features/login/pages/AuthLogin";


// QueryClientのインスタンスを作成
const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path:"/auth-login",
    element: <AuthLogin />
  },
  {
    path: '',
    element: <App/>
  }
])

ReactDOM.createRoot(document.getElementById("root")!).render(
  // <React.StrictMode>
    // <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <App />
      <CustomRoutes noLayout>
        <Route path="/auth-login" element={<AuthLogin />} />
      </CustomRoutes>
    </BrowserRouter>
        // <RouterProvider router={router} />
    // </QueryClientProvider>
  // </React.StrictMode>
);
