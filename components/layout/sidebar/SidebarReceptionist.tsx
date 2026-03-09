"use client";
import Sidebar from "./Sidebar";
import { receptionistLinks } from "./links";

export default () => <Sidebar links={receptionistLinks} profileHref="/receptionist/profile" />;