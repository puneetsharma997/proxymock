import { useState } from "react";
import { Layout, Menu, type MenuProps } from "antd";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  LayoutDashboard,
  Zap,
  Activity,
  Shield,
  Settings,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import "./sidebar.scss";

const { Sider } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

// helper function to create menu items easily
const getItem = (label: React.ReactNode, key: React.Key, icon?: React.ReactNode,
): MenuItem => {
  return {
    key,
    icon,
    label,
  } as MenuItem;
}

// Sidebar component
const Sidebar = () => {
  const location = useLocation();
  const params = useParams();
  const [collapsed, setCollapsed] = useState(false);
  const projectId = params?.projectId

  // menu configuration mapping to routes and lucide icons
  const menuItems: MenuItem[] = [
    getItem(
      <Link to={`/project/${projectId}/overview`}>Overview</Link>,
      `/project/${projectId}/overview`,
      <LayoutDashboard size={20} />
    ),
    getItem(
      <Link to={`/project/${projectId}/rules`}>Mock Endpoints</Link>,
      `/project/${projectId}/rules`,
      <Zap size={20} />
    ),
    getItem(
      <Link to={`/project/${projectId}/logs`}>Live Traffic</Link>,
      `/project/${projectId}/logs`,
      <Activity size={20} />
    ),
    getItem(
      <Link to={`/project/${projectId}/chaos`}>Chaos Mode</Link>,
      `/project/${projectId}/chaos`,
      <Shield size={20} />
    ),
    getItem(
      <Link to={`/project/${projectId}/settings`}>Settings</Link>,
      `/project/${projectId}/settings`,
      <Settings size={20} />
    ),
  ];

  // Helper to determine the currently active menu key based on URL path
  const getSelectedKey = () => {
    const path = location.pathname;
    // matches the base route (e.g., if on /rules/new, it still highlights /rules)
    const activeItem = menuItems.find((item) =>
      path.startsWith(item?.key as string)
    );
    return activeItem ? (activeItem.key as string) : `/project/${projectId}/overview`;
  };

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      breakpoint="lg"
      onCollapse={() => setCollapsed(!collapsed)}
      width={256}
      collapsedWidth={80}
      className="app-sidebar"
      theme="light"
      trigger={null}
    >

      <button
        type="button"
        className="custom-collapse-btn"
        onClick={() => setCollapsed(!collapsed)}
        aria-label="Toggle Sidebar"
      >
        {collapsed ? <ChevronRight size={20} style={{ marginLeft: "0.2rem"}} /> : <ChevronLeft size={20} style={{ marginRight: "0.2rem"}} />}
      </button>

      <div className="sidebar-menu-wrapper">
        <Menu
          mode="inline"
          selectedKeys={[getSelectedKey()]}
          items={menuItems}
          className="sidebar-menu"
        />
      </div>
    </Sider>
  );
};

export default Sidebar;