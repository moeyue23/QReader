/** @type {import('tailwindcss').Config} */
export default {
    theme: {
        extend: {},
    },
    plugins: [
        function({ addUtilities }) {
            addUtilities({
                '.no-scrollbar': {
                    '-ms-overflow-style': 'none',
                    'scrollbar-width': 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                },
            });
        },
    ],
};