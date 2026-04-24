import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FaShieldAlt, FaUser } from "react-icons/fa";

const RoleModal = ({ isOpen, onSelectRole, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="glass-panel relative w-full max-w-md rounded-[2rem] p-8 mx-4">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 transition hover:bg-white/10"
        >
          <AiOutlineClose size={18} className="text-white/70" />
        </button>

        <h2 className="font-display text-3xl font-bold text-white">Choose your role</h2>
        <p className="mt-2 text-sm text-zinc-400">Select whether you're an admin or customer to get started.</p>

        <div className="mt-8 space-y-3">
          {/* Customer Option */}
          <button
            onClick={() => onSelectRole("customer")}
            className="w-full rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:bg-white/10 hover:border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white">
                <FaUser size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-white">Customer</h3>
                <p className="mt-1 text-xs text-zinc-400">Browse products, shop, and manage orders</p>
              </div>
              <div className="text-2xl text-pink-400">→</div>
            </div>
          </button>

          {/* Admin Option */}
          <button
            onClick={() => onSelectRole("admin")}
            className="w-full rounded-xl border border-white/10 bg-white/5 p-6 text-left transition hover:bg-white/10 hover:border-white/20"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white">
                <FaShieldAlt size={20} />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-white">Admin</h3>
                <p className="mt-1 text-xs text-zinc-400">Manage products, orders, users, and analytics</p>
              </div>
              <div className="text-2xl text-cyan-400">→</div>
            </div>
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-zinc-500">
          You can switch roles later in your account settings.
        </p>
      </div>
    </div>
  );
};

export default RoleModal;
