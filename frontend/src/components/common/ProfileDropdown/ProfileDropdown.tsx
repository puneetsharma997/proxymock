import { Avatar, Dropdown, type MenuProps } from "antd";
import "./profile-dropdown.scss";
import { LogOut, User } from "lucide-react";

interface ProfileDropdownProps {
  onLogout: () => void;
}

const ProfileDropdown = ({ onLogout }: ProfileDropdownProps) => {

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: "Profile",
      icon: <User size={18} />,
      disabled: true
    },
    {
      type: 'divider',
    },
    {
      key: '2',
      label: "Logout",
      icon: <LogOut size={18} />,
      onClick: onLogout,
    },
  ]

  return (
    <div className="profile-dropdown">
      <Dropdown menu={{ items }} trigger={["click"]}>
        <Avatar className="avatar" size={"large"}>
          PS
        </Avatar>
      </Dropdown>
    </div>
  )
}

export default ProfileDropdown;
