import StatusBar from './StatusBar';
import Navigation from './Navigation';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="font-[-apple-system,BlinkMacSystemFont,'Segoe UI'] flex relative flex-col justify-between w-[390px] min-h-[844px] mx-auto bg-gray-50" style={{ lineHeight: 1.4 }}>
      <div>
        <StatusBar />
        {children}
      </div>
      <Navigation />
    </div>
  );
};

export default Layout;