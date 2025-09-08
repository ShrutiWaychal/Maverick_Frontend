// import React, { useState, useMemo } from "react";
// import PropTypes from "prop-types";

// export default function DataTable({
//   columns,
//   data,
//   rowsPerPage = 10,
//   emptyMessage = "No records found",
//   className = "",
// }) {
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(1);
//   const [sortKey, setSortKey] = useState(null);
//   const [sortAsc, setSortAsc] = useState(true);

//   const filteredData = useMemo(
//     () =>
//       data.filter((row) =>
//         Object.values(row).some(
//           (val) =>
//             val && val.toString().toLowerCase().includes(search.toLowerCase())
//         )
//       ),
//     [data, search]
//   );

//   const sortedData = useMemo(() => {
//     if (!sortKey) return filteredData;
//     return [...filteredData].sort((a, b) => {
//       const v1 = a[sortKey];
//       const v2 = b[sortKey];
//       if (v1 === v2) return 0;
//       if (v1 == null) return 1;
//       if (v2 == null) return -1;
//       return sortAsc
//         ? v1.toString().localeCompare(v2.toString())
//         : v2.toString().localeCompare(v1.toString());
//     });
//   }, [filteredData, sortKey, sortAsc]);

//   const totalPages = Math.ceil(sortedData.length / rowsPerPage);
//   const paginatedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

//   const handleSort = (key) => {
//     if (!key) return; // Don't sort columns without a key (like Actions)
//     if (sortKey === key) {
//       setSortAsc(!sortAsc);
//     } else {
//       setSortKey(key);
//       setSortAsc(true);
//     }
//   };

//   return (
//     <div className={className}>
//       <div className="input-group mb-3" style={{ maxWidth: "400px" }}>
//         <span className="input-group-text"><i className="bi bi-search"></i></span>
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Search in table..."
//           value={search}
//           onChange={(e) => {
//             setSearch(e.target.value);
//             setPage(1);
//           }}
//         />
//       </div>

//       <div className="table-responsive">
//         <table className="table table-striped table-hover align-middle">
//           <thead>
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col.header}
//                   role={col.key ? "button" : "default"}
//                   onClick={() => handleSort(col.key)}
//                 >
//                   {col.header}
//                   {sortKey === col.key && (
//                     <i className={`bi ms-1 ${sortAsc ? "bi-caret-up-fill" : "bi-caret-down-fill"}`} />
//                   )}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {paginatedData.length > 0 ? (
//               paginatedData.map((row, idx) => (
//                 <tr key={row.id || idx}>
//                   {columns.map((col) => (
//                     <td key={col.header}>
//                       {col.render ? col.render(row) : row[col.accessor]}
//                     </td>
//                   ))}
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan={columns.length} className="text-center py-4">
//                   {emptyMessage}
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {totalPages > 1 && (
//         <nav>
//           <ul className="pagination justify-content-end mb-0">
//             <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
//               <button className="page-link" onClick={() => setPage((p) => p - 1)}>Prev</button>
//             </li>
//             <li className="page-item disabled">
//                 <span className="page-link">Page {page} of {totalPages}</span>
//             </li>
//             <li className={`page-item ${page ===totalPages ? "disabled" : ""}`}>
//               <button className="page-link" onClick={() => setPage((p) => p + 1)}>Next</button>
//             </li>
//           </ul>
//         </nav>
//       )}
//     </div>
//   );
// }

// DataTable.propTypes = {
//   columns: PropTypes.array.isRequired,
//   data: PropTypes.array.isRequired,
//   rowsPerPage: PropTypes.number,
//   emptyMessage: PropTypes.string,
//   className: PropTypes.string,
// };

import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";

export default function DataTable({
  columns,
  data,
  rowsPerPage = 10,
  emptyMessage = "No records found",
  className = "",
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState(null);
  const [sortAsc, setSortAsc] = useState(true);

  const filteredData = useMemo(
    () =>
      data.filter((row) =>
        Object.values(row).some(
          (val) =>
            val && val.toString().toLowerCase().includes(search.toLowerCase())
        )
      ),
    [data, search]
  );

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const v1 = a[sortKey];
      const v2 = b[sortKey];
      if (v1 === v2) return 0;
      if (v1 == null) return 1;
      if (v2 == null) return -1;
      return sortAsc
        ? v1.toString().localeCompare(v2.toString())
        : v2.toString().localeCompare(v1.toString());
    });
  }, [filteredData, sortKey, sortAsc]);

  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const paginatedData = sortedData.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  const handleSort = (key) => {
    if (!key) return; // Don't sort columns without a key (like Actions)
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div className={className}>
      <div className="input-group mb-3" style={{ maxWidth: "400px" }}>
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="text"
          className="form-control"
          placeholder="Search in table..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.header}
                  role={col.key ? "button" : "default"}
                  onClick={() => handleSort(col.key)}
                >
                  {col.header}
                  {sortKey === col.key && (
                    <i className={`bi ms-1 ${sortAsc ? "bi-caret-up-fill" : "bi-caret-down-fill"}`} />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, idx) => (
                <tr key={row.id || idx}>
                  {columns.map((col) => (
                    <td key={col.header}>
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="text-center py-4">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <nav>
          <ul className="pagination justify-content-end mb-0">
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => p - 1)}>Prev</button>
            </li>
            <li className="page-item disabled">
                <span className="page-link">Page {page} of {totalPages}</span>
            </li>
            <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
              <button className="page-link" onClick={() => setPage((p) => p + 1)}>Next</button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}