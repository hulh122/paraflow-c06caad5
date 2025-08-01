const StatusBar = () => {
  return (
    <div 
      className="text-sm flex justify-between items-center h-11 pr-6 pl-6 font-medium"
      style={{ color: 'rgba(61, 57, 72, 1)' }}
    >
      <div className="time">9:41</div>
      <div className="text-xs flex gap-1.5">
        <i className="fas fa-signal-perfect"></i>
        <i className="fas fa-wifi-strong"></i>
        <i className="fas fa-battery-three-quarters"></i>
      </div>
    </div>
  );
};

export default StatusBar;