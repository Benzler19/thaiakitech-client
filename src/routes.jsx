import { DarkMode } from "@mui/icons-material";
import React from "react";

const routes = [
  {
    path: "/about/*",
    key: "about",
    name: "about",
    component: React.lazy(() => import("./pages/about")),
  },
  {
    path: "/profile/*",
    key: "profile",
    name: "profile",
    component: React.lazy(() => import("./pages/profile")),
  },
  {
    path: "/admin/*",
    key: "admin",
    name: "admin",
    component: React.lazy(() => import("./pages/profile/admin")),
  },
  {
    path: "/categories/*",
    key: "categories",
    name: "categories",
    component: React.lazy(() => import("./pages/categories")),
  },
  {
    path: "/contact/view",
    key: "contact-view",
    name: "contact-view",
    component: React.lazy(() => import("./pages/contact/view")),
  },
  {
    path: "/categories/detail/:uuid",
    key: "contact-detail",
    name: "contact-detail",
    component: React.lazy(() => import("./pages/categories/detail")),
  },
  {
    path: "/contact/update/:code",
    key: "contact-view",
    name: "contact-view",
    component: React.lazy(() => import("./pages/contact/update")),
  },
  {
    path: "/selectcontact/*",
    key: "contact-selectcontact",
    name: "contact-selectcontact",
    component: React.lazy(() => import("./pages/contact/selectcontact")),
  },
  {
    path: "/contact/*",
    key: "contact",
    name: "contact",
    component: React.lazy(() => import("./pages/contact")),
  },
  {
    path: "/*",
    key: "dashboard",
    name: "dashboard",
    component: React.lazy(() => import("./pages/dashboard")),
  },
  {
    path: "/partner/*",
    key: "partner",
    name: "partner",
    component: React.lazy(() => import("./pages/partner")),
  },
  {
    path: "/datacontact/*",
    key: "datacontact",
    name: "datacontact",
    component: React.lazy(() => import("./pages/datacontact")),
  },
  {
    path: "/mycustomer/*",
    key: "mycustomer",
    name: "mycustomer",
    component: React.lazy(() => import("./pages/mycustomer")),
  },
  {
    path: "/viewcategories/*",
    key: "viewcategories",
    name: "viewcategories",
    component: React.lazy(() => import("./pages/viewcategories")),
  },
  {
    path: "/achievements",
    key: "achievements",
    name: "achievements",
    component: React.lazy(() => import("./pages/achievements")),
  },
  {
    path: "/product/:id/*",  // เส้นทางใหม่สำหรับรายละเอียดผลิตภัณฑ์
    key: "product-detail",
    name: "product-detail",
    component: React.lazy(() => import("./pages/categories")),  // ต้องตรงกับตำแหน่งของไฟล์ ProductDetail.js
  },
];

export default routes;
