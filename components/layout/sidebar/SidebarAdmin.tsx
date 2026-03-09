"use client";
import Sidebar from "./Sidebar";
import { adminLinks } from "./links";

export default () => (
  <Sidebar links={adminLinks} profileHref="/admin/profile" />
);
