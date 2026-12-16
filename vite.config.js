//1. Import the necessary modules
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

//2. Export the default config
export default defineConfig({
    //3. settings, inside the object
    plugins: [
        tailwindcss(),
    ],
});