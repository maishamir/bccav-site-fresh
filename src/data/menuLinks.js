import {Home, BookOpen, Calendar, Newspaper, GraduationCap, Users, Bookmark, Mail} from "lucide-react";

export const menuLinks = [
  {
    id: 1,
    title: "Home",
    url: "/",
    category: "explore",
    icon: Home
  },
  {
    id: 2,
    title: "About",
    url: "/about",
    category: "explore",
    icon: BookOpen
  },
  {
    id: 3,
    title: "Events",
    url: "/events",
    category: "explore",
    icon: Calendar
  },
  {
    id: 4,
    title: "News",
    url: "/news",
    category: "explore",
    icon: Newspaper
  },
  {
    id: 5,
    title: "Bangla School",
    url: "/bangla-school",
    category: "community",
    icon: GraduationCap
  },
  {
    id: 6,
    title: "Team",
    url: "/team",
    category: "community",
    icon: Users
  },
  {
    id: 7,
    title: "Resources",
    url: "/resources",
    category: "community",
    icon: Bookmark
  },
  {
    id: 8,
    title: "Contact",
    url: "/contact",
    category: "community",
    icon: Mail
  },
];
