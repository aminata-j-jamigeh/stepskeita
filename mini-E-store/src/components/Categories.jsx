import { useEffect, useState } from 'react'

const Categories = ({ onSelectCategory }) => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch(
        'https://fakestoreapi.com/products/categories'
      )
      const data = await res.json()
      setCategories(data)
    }

    fetchCategories()
  }, [])

  return (
    <div>
      {categories.map(categories => (
        <button
          key={categories}
          onClick={() => onSelectCategory(categories)}
        >
          {categories}
        </button>
      ))}
    </div>
  )
}

export default Categories