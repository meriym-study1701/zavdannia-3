function Loader({ text = 'Завантаження...' }) {
    return (
        <div className="loader-container">
            <div className="loader-spinner">
                <div className="loader-ring"></div>
            </div>
            <p className="loader-text">{text}</p>
        </div>
    );
}

export function SkeletonRow({ columns = 5 }) {
    return (
        <tr className="skeleton-row">
            {Array.from({ length: columns }).map((_, i) => (
                <td key={i}>
                    <div className="skeleton-cell"></div>
                </td>
            ))}
        </tr>
    );
}

export function SkeletonCard() {
    return (
        <div className="skeleton-card">
            <div className="skeleton-line skeleton-line-short"></div>
            <div className="skeleton-line skeleton-line-long"></div>
        </div>
    );
}

export default Loader;
