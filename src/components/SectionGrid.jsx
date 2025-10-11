// import React from "react";
// import SectionCard from "./SectionCard";

// /**
//  * simple sections data — add/change entries as needed
//  */
// const sections = [
//   {
//     id: "users",
//     title: "Users",
//     description: "Browse member profiles",
//     to: "/profiles",
//   },
//   {
//     id: "clubs",
//     title: "Clubs",
//     description: "Find clubs and events",
//     to: "/clubs",
//   },
//   {
//     id: "events",
//     title: "Events",
//     description: "See upcoming events",
//     to: "/events",
//   },
//   {
//     id: "settings",
//     title: "Settings",
//     description: "Manage your account",
//     to: "/settings",
//   },
// ];

// const SectionsGrid = ({ onSelect }) => {
//   return (
//     <ul className="sections-list">
//       {sections.map((s) => (
//         <li className="section-item" key={s.id}>
//           <button
//             type="button"
//             className="section-button"
//             onClick={() => onSelect?.(s)}
//           >
//             {/* avoid passing `to` here to prevent nested interactive elements (anchor inside button) */}
//             <SectionCard
//               title={s.title}
//               description={s.description}
//               onClick={() => onSelect?.(s)}
//             />
//           </button>
//         </li>
//       ))}
//     </ul>
//   );
// };

// export default SectionsGrid;
