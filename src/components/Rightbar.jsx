import { Bell, Settings, User, MessageSquare } from "lucide-react";
import RightBarBox from "./RightBarBox";
const Notifications = "Notifications";
const NotificationsArray = [
    { id: 1, content: "You have a bug that needs to be fixed.", sub:"Just Now", src: "./src/assets/BugBeetle.svg", alt: "PieChart" },
    { id: 2, content: "New user registered", sub:"59 minutes ago", src: "./src/assets/User.svg", alt: "ECommerce" },
    { id: 3, content: "You have a bug that needs to be fixed.", sub:"12 hours ago", src: "./src/assets/BugBeetle.svg", alt: "Projects" },
    { id: 4, content: "Andi Lane subscribed to you", sub:"Today: 11:59 AM", src: "./src/assets/Broadcast.svg", alt: "Online Courses" },
];
const Activities = "Activities";
const ActivitiesBox = [
    { id: 1, content: "You have a bug that needs to be fixed.", sub:"Just Now", src: "./src/assets/3D05.svg", alt: "User Image" },
    { id: 2, content: "Released a new version", sub:"59 minutes ago", src: "./src/assets/Female05.svg", alt: "User Image" },
    { id: 3, content: "Submitted a bug", sub:"12 hours ago", src: "./src/assets/3D08.svg", alt: "User Image" },
    { id: 4, content: "Modified A data in Page X", sub:"Today: 11:59 AM", src: "./src/assets/Male07.svg", alt: "User Image" },
    { id: 5, content: "Deleted a page in Project X", sub:"Feb 2 2023", src: "./src/assets/Male11.svg", alt: "User Image" },
];
const Contacts = "Contacts";
const ContactsBox = [
    { id: 1, content: "Natali Craig", src: "./src/assets/Female15.svg", alt: "User" },
    { id: 2, content: "Drew Cano", src: "./src/assets/Male08.svg", alt: "User" },
    { id: 3, content: "Orlando Diggs", src: "./src/assets/Male06.svg", alt: "User" },
    { id: 4, content: "Andi Lane", src: "./src/assets/Female08.svg", alt: "User" },
    { id: 5, content: "Kate Morrison", src: "./src/assets/Female09.svg", alt: "User" },
    { id: 6, content: "Koray Okumus", src: "./src/assets/3D03.svg", alt: "User" },
];
const Rightbar = () => {
  return (
    <aside
      className="max-w-[280px] absolute left-[1160px] border-l border-[#1C1C1C1A]
                 bg-[#FFFFFF] flex flex-col gap-6 p-5 opacity-100"
    >

      <RightBarBox Heading={Notifications} Box={NotificationsArray}/>
      <RightBarBox Heading={Activities} Box={ActivitiesBox}/>
      <RightBarBox Heading={Contacts} Box={ContactsBox}/>
    </aside>
  );
};

export default Rightbar;
