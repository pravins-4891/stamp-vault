import { useState } from 'react'

const collections = [
  { name: 'Aviation', count: 48, color: '#b8d3c2' },
  { name: 'Wildlife', count: 36, color: '#d9c49c' },
  { name: 'Architecture', count: 27, color: '#b4c3d4' },
]

function StampIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="6" width="48" height="52" rx="3" />
      <circle cx="32" cy="29" r="12" />
      <path d="M22 50c1-8 19-8 20 0" />
    </svg>
  )
}

export default function App() {
  const [active, setActive] = useState('All stamps')

  return (
    <div className="app-shell">
      <aside>
        <div className="brand"><span className="brand-mark"><StampIcon /></span><span>Stamp Vault</span></div>
        <nav aria-label="Main navigation">
          {['All stamps', 'Collections', 'Albums', 'Unsorted'].map((item) => (
            <button
              key={item}
              className={active === item ? 'nav-item active' : 'nav-item'}
              onClick={() => setActive(item)}
            >
              {item}
            </button>
          ))}
        </nav>
        <button className="add-button">+ Add stamps</button>
      </aside>

      <main>
        <header>
          <div>
            <p className="eyebrow">Personal archive</p>
            <h1>{active}</h1>
          </div>
          <button className="profile" aria-label="Open profile">PV</button>
        </header>

        <section className="stats" aria-label="Collection summary">
          <article><strong>214</strong><span>Total stamps</span></article>
          <article><strong>18</strong><span>Countries</span></article>
          <article><strong>12</strong><span>Albums</span></article>
        </section>

        <section className="collections">
          <div className="section-heading">
            <h2>Recent collections</h2>
            <button>View all</button>
          </div>
          <div className="collection-grid">
            {collections.map((collection) => (
              <article className="collection-card" key={collection.name}>
                <div className="stamp-preview" style={{ backgroundColor: collection.color }}>
                  <div className="mini-stamp"><StampIcon /></div>
                </div>
                <h3>{collection.name}</h3>
                <p>{collection.count} stamps</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
