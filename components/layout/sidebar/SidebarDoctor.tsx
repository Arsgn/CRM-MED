"use client";
import Sidebar from "./Sidebar";
import { doctorLinks } from "./links";

export default () => (
  <Sidebar links={doctorLinks} profileHref="/doctor/profile" />
);
