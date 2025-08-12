import { useState } from 'react';
import './Search.css';
const users = [
  { name: 'James Anderson' },
  { name: 'Olivia Bennett' },
  { name: 'Ethan Collins' },
  { name: 'Sophia Davis' },
  { name: 'Liam Edwards' },
  { name: 'Ava Fisher' },
  { name: 'Noah Graham' },
  { name: 'Isabella Harris' },
  { name: 'Mason Johnson' },
  { name: 'Charlotte King' },
  { name: 'Logan Lewis' },
  { name: 'Amelia Moore' },
  { name: 'Benjamin Nelson' },
  { name: 'Mia Parker' },
  { name: 'Lucas Quinn' },
  { name: 'Harper Roberts' },
  { name: 'Elijah Scott' },
  { name: 'Evelyn Turner' },
  { name: 'Alexander White' },
  { name: 'Scarlett Young' },
];

export default function Search() {
  const [filterUsers, setfilterUsers] = useState(users);

  function searchInput(e: any) {
    const toFilter = users.filter((u) => {
      return u.name.toLowerCase().includes(e.target.value.toLowerCase());
    });

    setfilterUsers(toFilter);
  }

  return (
    <>
      <header>
        <nav>
          <input onChange={searchInput} placeholder="Search Here..." />
          <div className="user-list">
            {filterUsers.map((user) => (
              <p key={user.name}>{user.name}</p>
            ))}
          </div>
        </nav>
      </header>
    </>
  );
}
