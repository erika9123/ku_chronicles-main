
export default function LotusLogo({ className = "", style = {}, color = "currentColor" }) {
    return (
        <svg
            className={className}
            style={style}
            viewBox="0 0 100 80"
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Abstract Lotus representation based on the design PDF */}
            <path d="M50 70 C 30 70, 20 50, 20 40 C 20 20, 40 10, 50 20 C 60 10, 80 20, 80 40 C 80 50, 70 70, 50 70 Z" />
            <path d="M50 70 C 40 50, 40 30, 50 10 C 60 30, 60 50, 50 70 Z" />
            <path d="M20 40 C 10 35, 10 25, 20 20" />
            <path d="M80 40 C 90 35, 90 25, 80 20" />
        </svg>
    );
}
