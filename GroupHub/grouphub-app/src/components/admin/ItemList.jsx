// Список вже доданих записів із кнопкою видалення.
export default function ItemList({ title, items, describe, onDelete }) {
  if (!items.length) return null
  return (
    <>
      <div className="section-title">{title}</div>
      <div className="group">
        {items.map((item) => {
          const { primary, secondary } = describe(item)
          return (
            <div className="row" key={item.id}>
              <div className="row-main">
                <div className="row-title">{primary}</div>
                <div className="row-sub">{secondary}</div>
              </div>
              <button className="row-danger" onClick={() => onDelete(item.id)}>Видалити</button>
            </div>
          )
        })}
      </div>
    </>
  )
}
