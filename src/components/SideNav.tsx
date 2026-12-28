const items = ['Home', 'Jobs', 'Events', 'Inbox', 'Feed', 'Career center']

/** Only Jobs is part of this prototype, so the other items are plain text. */
export function SideNav() {
  return (
    <nav className="sidenav" aria-label="Main">
      <ul>
        {items.map((item) => (
          <li key={item} aria-current={item === 'Jobs' ? 'page' : undefined}>
            {item}
          </li>
        ))}
      </ul>
    </nav>
  )
}
