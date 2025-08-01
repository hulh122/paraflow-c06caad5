import Header from '../components/Header';

const Profile = () => {
  return (
    <div>
      <Header 
        title="我的" 
        icon="fas fa-user" 
        rightIcon="fas fa-cog"
        onRightIconClick={() => console.log('Settings clicked')}
      />
      
      <main className="flex flex-col pr-6 pl-6">
        {/* User Profile Section */}
        <div className="bg-white rounded-3xl p-6 mb-6 text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 flex items-center justify-center">
            <i className="fas fa-user text-3xl text-white"></i>
          </div>
          <h2 className="text-[18px] font-medium mb-2" style={{ color: 'rgba(61, 57, 72, 1)' }}>
            Labubu收藏家
          </h2>
          <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
            收藏等级：初级玩家
          </p>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-3xl p-6 mb-6">
          <h3 className="text-[16px] font-medium mb-4" style={{ color: 'rgba(61, 57, 72, 1)' }}>
            我的统计
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-[24px] font-bold mb-1" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                12
              </div>
              <div className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                拥有玩偶
              </div>
            </div>
            <div className="text-center">
              <div className="text-[24px] font-bold mb-1" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                36
              </div>
              <div className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                抽盒次数
              </div>
            </div>
            <div className="text-center">
              <div className="text-[24px] font-bold mb-1" style={{ color: 'rgba(163, 136, 238, 1)' }}>
                3
              </div>
              <div className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
                稀有款
              </div>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="bg-white rounded-3xl p-6 mb-6">
          <h3 className="text-[16px] font-medium mb-4" style={{ color: 'rgba(61, 57, 72, 1)' }}>
            我的服务
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center">
                <i className="fas fa-heart text-lg mr-3" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>我的收藏</span>
              </div>
              <i className="fas fa-chevron-right text-xs" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center">
                <i className="fas fa-clock text-lg mr-3" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>抽盒记录</span>
              </div>
              <i className="fas fa-chevron-right text-xs" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center">
                <i className="fas fa-bell text-lg mr-3" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>预约提醒</span>
              </div>
              <i className="fas fa-chevron-right text-xs" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center">
                <i className="fas fa-share text-lg mr-3" style={{ color: 'rgba(163, 136, 238, 1)' }}></i>
                <span className="text-[14px]" style={{ color: 'rgba(61, 57, 72, 1)' }}>分享给朋友</span>
              </div>
              <i className="fas fa-chevron-right text-xs" style={{ color: 'rgba(122, 120, 129, 1)' }}></i>
            </div>
          </div>
        </div>

        <div className="text-center py-4">
          <p className="text-[12px]" style={{ color: 'rgba(122, 120, 129, 1)' }}>
            Labubu潮玩小程序 v1.0.0
          </p>
        </div>
      </main>
    </div>
  );
};

export default Profile;