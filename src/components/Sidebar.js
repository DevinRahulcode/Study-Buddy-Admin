import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaTh, FaUserFriends, FaLaptopCode } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
    const menuItems = [
        { path: "/esad", name: "ESAD", icon: <FaTh /> },
        { path: "/em", name: "EM", icon: <FaUserFriends /> },
        { path: "/devops", name: "DevOps", icon: <FaLaptopCode /> }
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-top">
                <h1 className="logo">Admin Panel</h1>
            </div>
            <div className="menu-items">
                {menuItems.map((item, index) => (
                    <NavLink
                        to={item.path}
                        key={index}
                        className="link"
                        activeClassName="active"
                    >
                        <div className="icon">{item.icon}</div>
                        <div className="link-text">{item.name}</div>
                    </NavLink>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
