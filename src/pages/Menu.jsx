// 任務：完成 Menu 頁面的實作
// 位置：src/pages/Menu.jsx

import React from 'react'
import MenuCard from '../components/ui/MenuCard'

function Menu() {
  const menuItems = [
    {
      id: 1,
      title: '經典漢堡',
      description: '新鮮牛肉排配生菜番茄，經典美味不變',
      price: 120,
      category: '漢堡類',
      image: '/images/burger-classic.jpg'
    },
    {
      id: 2, 
      title: '起司蛋餅',
      description: '香濃起司搭配嫩滑雞蛋，台式早餐首選',
      price: 45,
      category: '蛋餅類',
      image: '/images/egg-pancake-cheese.jpg'
    },
    // ... 更多菜單項目
  ]

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">精選菜單</h1>
        <p className="text-lg text-base-content/70">
          嚴選新鮮食材，為您呈現最美味的早餐選擇
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map(item => (
          <MenuCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  )
}

export default Menu
