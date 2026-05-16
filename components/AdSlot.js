// Ad slot component - ready for Google AdSense
// Replace PUBLISHER_ID with your actual AdSense ID

export default function AdSlot({ format = 'banner', className = '' }) {
  // When you get AdSense, uncomment the below and add your publisher ID
  // For now, shows a placeholder that can be easily replaced

  const styles = {
    banner: 'w-full h-24',
    rectangle: 'w-full h-64',
    sidebar: 'w-full h-72',
  }

  return (
    <div className={`bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200 rounded-xl flex items-center justify-center ${styles[format] || styles.banner} ${className}`}>
      <div className="text-center">
        <div className="text-2xl mb-1 opacity-30">📢</div>
        <p className="text-xs text-gray-400">
          Ad Space
        </p>
        <p className="text-[10px] text-gray-300 mt-0.5">
          {/* Replace with: <ins className="adsbygoogle" data-ad-client="ca-pub-XXXXX" data-ad-slot="YYYYY"></ins> */}
          Google AdSense here
        </p>
      </div>
    </div>
  )
}
