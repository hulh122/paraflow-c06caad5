import { useState } from 'react';
import Header from '../components/Header';
import type { BlindBoxSeries, DrawResult } from '../types';

const Draw = () => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawResult, setDrawResult] = useState<DrawResult | null>(null);
  
  const blindBoxSeries: BlindBoxSeries[] = [
    {
      id: '1',
      name: '星空梦境系列',
      description: '',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/0bbcaba2-69ec-4c32-a568-7947044fbe3f.jpeg',
      price: 69,
      rareRate: '稀有款5%',
      rareColor: 'rgba(163, 136, 238, 1)'
    },
    {
      id: '2',
      name: '海洋世界系列',
      description: '',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/7bef08e3-8f94-4ca3-9a06-1f68ee8dd953.jpeg',
      price: 79,
      rareRate: '限量款',
      rareColor: 'rgba(123, 204, 248, 1)'
    },
    {
      id: '3',
      name: '糖果仙境系列',
      description: '',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/ecd23712-dd92-4b8f-a42b-1f7559f386c1.jpeg',
      price: 59,
      rareRate: '预售中',
      rareColor: 'rgba(255, 143, 171, 1)'
    }
  ];

  const popularSeries: BlindBoxSeries[] = [
    {
      id: '4',
      name: '太空探险系列',
      description: '限量发售1000个，含金色特殊款',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/5503032d-89d7-4dec-86de-00ca7955f623.jpeg',
      price: 69
    },
    {
      id: '5',
      name: '万圣节限定系列',
      description: '南瓜主题，隐藏荧光款概率10%',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/768729d3-fb5a-4946-af44-16583fdc0435.jpeg',
      price: 59
    },
    {
      id: '6',
      name: '春日花园系列',
      description: '四种花色可集齐，稀有款概率15%',
      image: 'https://static-dev.paraflowcontent.com/public/resource/image/cc960a4a-03b8-4a09-94bb-4c77fbe744e9.jpeg',
      price: 69
    }
  ];

  const simulateDraw = () => {
    setIsDrawing(true);
    
    // Simulate drawing animation
    setTimeout(() => {
      const results = [
        {
          id: '1',
          name: '星空限定Labubu',
          image: 'https://static-dev.paraflowcontent.com/public/resource/image/0bbcaba2-69ec-4c32-a568-7947044fbe3f.jpeg',
          rarity: 'rare' as const
        },
        {
          id: '2',
          name: '普通款Labubu',
          image: 'https://static-dev.paraflowcontent.com/public/resource/image/7bef08e3-8f94-4ca3-9a06-1f68ee8dd953.jpeg',
          rarity: 'common' as const
        },
        {
          id: '3',
          name: '特殊款Labubu',
          image: 'https://static-dev.paraflowcontent.com/public/resource/image/ecd23712-dd92-4b8f-a42b-1f7559f386c1.jpeg',
          rarity: 'special' as const
        }
      ];
      
      const randomResult = results[Math.floor(Math.random() * results.length)];
      setDrawResult(randomResult);
      setIsDrawing(false);
    }, 2000);
  };

  const resetDraw = () => {
    setDrawResult(null);
  };

  return (
    <div>
      <Header 
        title="盲盒抽盒" 
        icon="fas fa-gift" 
        rightIcon="fas fa-history"
        onRightIconClick={() => console.log('History clicked')}
      />
      
      <main className="flex flex-col pr-6 pl-6">
        {!drawResult ? (
          <>
            {/* New Series Section */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-[16px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                  新品系列
                </h2>
                <a href="#" className="flex items-center text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                  <span>查看全部</span>
                  <i className="fas fa-chevron-right text-xs ml-1"></i>
                </a>
              </div>
              
              <div className="overflow-x-auto flex gap-4 pb-2">
                {blindBoxSeries.map(series => (
                  <div key={series.id} className="bg-white min-w-[140px] rounded-3xl overflow-hidden">
                    <div className="w-[140px] h-[140px] overflow-hidden">
                      <img src={series.image} alt={series.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3">
                      <h3 className="text-[14px] font-medium mb-1 truncate" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                        {series.name}
                      </h3>
                      <div className="flex justify-between items-center">
                        <span className="text-[14px] font-medium" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                          ¥{series.price}
                        </span>
                        {series.rareRate && (
                          <div 
                            className="px-2 py-0.5 rounded-full text-[10px] text-white"
                            style={{ backgroundColor: series.rareColor }}
                          >
                            {series.rareRate}
                          </div>
                        )}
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
                        onClick={simulateDraw}
                        disabled={isDrawing}
                      >
                        {isDrawing ? '抽取中...' : '立即抽盒'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Draw Result */
          <div className="text-center py-8">
            <div className="mb-6">
              <h2 className="text-[24px] font-bold mb-4" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                🎉 欧气爆发！
              </h2>
              <div className="w-[200px] h-[200px] mx-auto mb-4 rounded-3xl overflow-hidden bg-white">
                <img src={drawResult.image} alt={drawResult.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-[20px] font-medium mb-2" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                {drawResult.name}
              </h3>
              <div className="inline-block px-4 py-1 rounded-full text-[14px] text-white mb-6"
                   style={{ 
                     backgroundColor: 
                       drawResult.rarity === 'special' ? 'rgba(255, 215, 0, 1)' :
                       drawResult.rarity === 'rare' ? 'rgba(163, 136, 238, 1)' :
                       'rgba(123, 204, 248, 1)'
                   }}
              >
                {drawResult.rarity === 'special' ? '超级稀有' : 
                 drawResult.rarity === 'rare' ? '稀有款' : '普通款'}
              </div>
            </div>
            
            <div className="flex gap-4 justify-center">
              <button 
                className="px-6 py-3 rounded-2xl text-[14px] text-white"
                style={{ backgroundColor: 'rgba(163, 136, 238, 1)' }}
                onClick={resetDraw}
              >
                再抽一次
              </button>
              <button 
                className="px-6 py-3 rounded-2xl text-[14px] border border-purple-400"
                style={{ color: 'rgba(163, 136, 238, 1)' }}
                onClick={() => console.log('Add to collection')}
              >
                加入收藏
              </button>
            </div>
          </div>
        )}

        {/* Drawing Animation */}
        {isDrawing && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 animate-spin">
                <i className="fas fa-gift text-6xl" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
              </div>
              <p className="text-[18px] font-medium" style={{ color: 'rgba(61, 57, 72, 1)' }}>
                正在为你开启神秘盲盒...
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Draw;