import React from 'react';
import { Link } from 'react-router-dom';
import { User as UserIcon, LogOut } from 'lucide-react';
import { AuthUserResponseDto as User } from '@/application/dtos/response/auth/auth-user.response.dto';
import { TFunction } from 'i18next';
import { UserRole } from '@/domain/enums/user-role.enum';

interface UserMenuProps {
  user: User | null;
  handleLogout: () => void;
  t: TFunction;
}

export const UserMenu: React.FC<UserMenuProps> = ({ user, handleLogout, t }) => {
  return (
    <div className="hidden lg:block relative group">
      {user ? (
        <div className="flex items-center gap-3 pl-4 border-l border-gray-100 cursor-pointer">
          <div className="text-right">
            <p className="text-[11px] text-gray-400 uppercase font-bold tracking-wider">{t('header.welcomeBack')}</p>
            <p className="text-sm font-bold text-gray-900">{user.email.split('@')[0]}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-orange-100 text-[#FF6A00] flex items-center justify-center font-bold">
            {user.email.charAt(0).toUpperCase()}
          </div>

          <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform origin-top-right">
            <div className="p-2 space-y-1">
              <Link to={user.role === UserRole.USER ? '/admin/orders' : '/admin'} className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg">
                <UserIcon size={16} className="text-gray-400" />
                {user.role === UserRole.USER ? t('header.myOrders', { defaultValue: 'My Orders' }) : t('header.adminPanel')}
              </Link>
              <button onClick={handleLogout} className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg">
                <LogOut size={16} />
                {t('header.signOut')}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-4 pl-4 border-l border-gray-100">
          <Link to="/login" className="text-sm font-bold text-gray-700 hover:text-[#FF6A00] transition-colors">
            {t('header.signIn')}
          </Link>
          <Link to="/register" className="text-sm font-bold bg-[#FF6A00] text-white px-5 py-2 rounded-full hover:bg-[#E65F00] transition-colors">
            {t('header.joinFree')}
          </Link>
        </div>
      )}
    </div>
  );
};
