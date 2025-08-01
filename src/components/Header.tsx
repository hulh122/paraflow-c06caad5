interface HeaderProps {
  title: string;
  icon: string;
  rightIcon?: string;
  onRightIconClick?: () => void;
}

const Header = ({ title, icon, rightIcon, onRightIconClick }: HeaderProps) => {
  return (
    <header className="flex justify-between items-center h-14 pr-6 pl-6 py-1.5">
      <div className="flex items-center">
        <div className="flex justify-center items-center w-8 h-8 mr-2">
          <i 
            className={`${icon} text-2xl`}
            style={{ color: 'rgba(163, 136, 238, 1)' }}
          />
        </div>
        <h1 
          className="text-[20px] font-medium"
          style={{ color: 'rgba(61, 57, 72, 1)' }}
        >
          {title}
        </h1>
      </div>
      {rightIcon && (
        <button 
          className="bg-transparent flex justify-center items-center w-8 h-8"
          onClick={onRightIconClick}
        >
          <i 
            className={rightIcon}
            style={{ color: 'rgba(122, 120, 129, 1)' }}
          />
        </button>
      )}
    </header>
  );
};

export default Header;