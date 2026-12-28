import { IoHomeSharp } from "react-icons/io5";
import { FaFolderOpen } from "react-icons/fa6";
import { FaUser, FaEnvelope } from "react-icons/fa";

export const NavbarMenu = [
  {
    id: 1,
    title: "Home",
    icon: IoHomeSharp,
    link: "#home",
  },
  {
    id: 2,
    title: "About",
    icon: FaUser,
    link: "#about",
  },
  {
    id: 3,
    title: "Product",
    icon: FaFolderOpen,
    link: "#product",
  },
  {
    id: 4,
    title: "Location",
    icon: FaEnvelope,
    link: "#location",
  },
  {
    id: 5,
    title: "Contact",
    icon: FaEnvelope,
    link: "#contact",
  },
];
