import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import type { LabubuProduct, BlindBoxSeries } from '../types';

const Home = () => {
  const navigate = useNavigate();

  const newProducts: LabubuProduct[] = [
    {
      id: '1',
      name: '粉色限量Labubu',
      price: 299,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/e7c6142a-d9eb-4150-8706-3a0959a2977e.jpeg',
      status: 'available',
      statusText: '抢购中',
      statusColor: 'rgba(163, 136, 238, 1)'
    },
    {
      id: '2',
      name: '蓝水晶Labubu',
      price: 349,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/590c9e65-5640-4f62-a1a0-88c2a54d2a05.jpeg',
      status: 'presale',
      statusText: '预约',
      statusColor: 'rgba(255, 143, 171, 1)'
    },
    {
      id: '3',
      name: '夏日限定Labubu',
      price: 399,
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/f2ee33ec-e04c-43b6-9f59-d0ae8936c5e6.jpeg',
      status: 'limited',
      statusText: '即将售罄',
      statusColor: 'rgba(123, 204, 248, 1)'
    }
  ];

  const popularSeries: BlindBoxSeries[] = [
    {
      id: '1',
      name: '太空探险系列',
      description: '限量发售1000个，跨界宇宙探索主题',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/4664fd00-424b-4ff8-80a8-90920af38429.jpeg',
      price: 599
    },
    {
      id: '2',
      name: '万圣节限定系列',
      description: '专为节日设计，糖果色幽灵主题',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/7b8de5f9-fdb2-4974-8332-4e30ba7c228d.jpeg',
      price: 499
    }
  ];

  return (
    <div>
      <Header 
        title="Labubu潮玩" 
        icon="fas fa-dragon" 
        rightIcon="fas fa-search"
        onRightIconClick={() => console.log('Search clicked')}
      />
      
      <main className="flex flex-col pr-6 pl-6">
        {/* Banner */}
        <div className="relative w-full h-[180px] mt-4 mb-6 rounded-3xl overflow-hidden">
          <img 
            src="https://static-dev.paraflowcontent.com/public/resource/image/174aa162-5c06-47a7-b060-c68f4576bc82.jpeg"
            alt="Labubu最新限量版潮玩系列"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-0 flex justify-center w-full">
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}></div>
              <div className="w-2 h-2 rounded-full bg-white opacity-70"></div>
              <div className="w-2 h-2 rounded-full bg-white opacity-70"></div>
            </div>
          </div>
        </div>

        {/* New Products Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
              新品速递
            </h2>
            <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
              <span>查看全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          
          <div className="overflow-x-auto flex gap-4 pb-2">
            {newProducts.map(product => (
              <div key={product.id} className="bg-white min-w-[140px] rounded-3xl overflow-hidden">
                <div className="w-[140px] h-[140px] overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-3">
                  <h3 className="text-[14px] font-medium mb-1 truncate" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                    {product.name}
                  </h3>
                  <div className="flex justify-between items-center">
                    <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                      ¥{product.price}
                    </span>
                    <div 
                      className="px-2 py-0.5 rounded-full text-[10px] text-white"
                      style={{ backgroundColor: product.statusColor }}
                    >
                      {product.statusText}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Series Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
              热门系列
            </h2>
            <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
              <span>查看全部</span>
              <i className="fas fa-chevron-right text-xs ml-1"></i>
            </a>
          </div>
          
          {popularSeries.map(series => (
            <div key={series.id} className="bg-white mb-4 rounded-3xl overflow-hidden">
              <div className="w-full h-[200px] overflow-hidden">
                <img src={series.image} alt={series.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="text-[16px] font-medium mb-1" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                  {series.name}
                </h3>
                <p className="text-[12px] mb-3" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                  {series.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                    ¥{series.price}起
                  </span>
                  <button 
                    className="px-4 py-2 rounded-2xl text-[12px] text-white"
                    style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}
                    onClick={() => navigate('/draw')}
                  >
                    立即查看
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;