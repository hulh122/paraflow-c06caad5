import { useNavigate, useLocation } from 'react-router-dom';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: 'fas fa-house', label: '首页' },
    { path: '/draw', icon: 'fas fa-gift', label: '抽盒' },
    { path: '/profile', icon: 'fas fa-user', label: '我的' },
  ];

  return (
    <div className="flex flex-col mt-6">
      <nav className="flex justify-around items-center pt-6 pr-6 pb-6 pl-6 bg-white">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className="flex flex-col grow shrink items-center"
              style={{ flexBasis: '0%' }}
            >
              <div className="flex justify-center items-center w-6 h-6">
                <i 
                  className={item.icon} 
                  style={{ 
                    color: isActive ? 'rgba(163, 136, 238, 1)' : 'rgba(122, 120, 129, 1)' 
                  }}
                />
              </div>
              <span 
                className={`mt-1 text-[12px] ${isActive ? 'font-medium' : ''}`}
                style={{ 
                  color: isActive ? 'rgba(163, 136, 238, 1)' : 'rgba(122, 120, 129, 1)' 
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
      <div className="flex justify-center items-center h-[34px] bg-white">
        <div className="w-[134px] h-[5px] rounded-[3px] bg-black opacity-20"></div>
      </div>
    </div>
  );
};

export default Navigation;