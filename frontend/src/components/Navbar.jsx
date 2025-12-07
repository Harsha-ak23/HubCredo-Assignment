import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import authStore from "../store/authStore";
import UserProfile from "../pages/UserProfile";
import EditUserModal from "../pages/EditUser";
import { Link } from "react-router-dom";
import userAvatar from "../assets/userAvatar.webp";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const user = authStore((s) => s.user);

  const logout = authStore((s) => s.logout);

  const handleLogout = () => {
    logout();
  };

  return (
    <Disclosure as="nav" className="relative bg-gray-800">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          {/* Mobile Menu Button */}
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <Bars3Icon className="block size-6 group-data-open:hidden" />
              <XMarkIcon className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>

          {/* Logo + Nav */}
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center">
              <h2 className="text-center font-bold text-2xl text-blue-400">
                HubCredo
              </h2>
            </div>

            {/* Desktop Nav */}
            <div className="hidden sm:ml-6 sm:block">
              <div className="flex space-x-4">
                <Link
                  to="/"
                  aria-current="page"
                  className="bg-gray-900 text-white rounded-md px-3 py-2 text-sm font-medium"
                >
                  Dashboard
                </Link>
              </div>
            </div>
          </div>

          {/* Right Icons */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            {/* User dropdown */}
            <Menu as="div" className="relative ml-3">
              <MenuButton className="relative flex rounded-full focus:outline-none">
                <img
                  src={user?.avatar || userAvatar}
                  alt="User"
                  className="size-10 rounded-full bg-gray-700 object-cover"
                />
              </MenuButton>

              <MenuItems className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg">
                <MenuItem>
                  <button
                    onClick={() => setIsOpen(true)}
                    className="block w-full px-4 py-2 text-start text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Your Profile
                  </button>
                </MenuItem>
                <MenuItem>
                  <button
                    onClick={() => setIsEditOpen(true)}
                    className="block w-full px-4 py-2 text-start text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Edit Profile
                  </button>
                </MenuItem>

                <MenuItem>
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-2 text-start text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Log Out
                  </button>
                </MenuItem>
              </MenuItems>
            </Menu>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          <DisclosureButton
            as="a"
            to="/"
            aria-current="page"
            className="bg-gray-900 text-white rounded-md px-3 py-2 text-sm font-medium"
          >
            Dashboard
          </DisclosureButton>
        </div>
      </DisclosurePanel>

      {/* User Profile Modal */}
      <UserProfile isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <EditUserModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} />
    </Disclosure>
  );
};

export default Navbar;
