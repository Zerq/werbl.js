import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
      reporters: ['verbose'],
      "environment":"happy-dom",
      


 
     "environmentOptions":{
      "happyDOM": {
              width: 1920,
                height: 1080,
                url: "http://localhost:3000",
           
      }
     },
      
      "globals":true,
        setupFiles: ["./src/globalSetup.ts"],
        
  },
})
