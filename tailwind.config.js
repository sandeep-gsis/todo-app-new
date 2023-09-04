export default {
    darkMode: 'class',
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                primary: ['Josefin Sans', 'sans-serif'],
            },
            colors: {
                /* Primary */
                primary: 'hsl(220, 98%, 61%)',
                'f-color': 'hsl(192, 100%, 67%)',
                't-color': 'hsl(280, 87%, 65%)',

                /* Light Theme Colors */
                'lm-vl-gray': 'hsl(0, 0%, 98%)',
                'lm-vl-blue-gray': 'hsl(236, 33%, 92%)',
                'lm-l-blue-gray': 'hsl(233, 11%, 84%)',
                'lm-d-blue-gray': 'hsl(236, 9%, 61%)',
                'lm-vd-blue-gray': 'hsl(235, 19%, 35%)',

                /* Dark theme colors */
                'dm-vd-blue': 'hsl(235, 21%, 11%)',
                'dm-vd-blue-desat': 'hsl(235, 24%, 19%)',
                'dm-l-blue-gray': 'hsl(234, 39%, 85%)',
                'dm-l-blue-gray-hover': 'hsl(236, 33%, 92%)',
                'dm-d-blue-gray': 'hsl(234, 11%, 52%',
                'dm-vd-blue-gray-a': 'hsl(233, 14%, 35%)',
                'dm-vd-blue-gray': 'hsl(237, 14%, 26%)',
            },
        },
    },
    plugins: [require('@tailwindcss/forms')],
}
