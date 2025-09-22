# Node.js Upgrade Guide for WSL

## Issue
The project requires Node.js version 20.19+ or 22.12+, but your WSL environment has Node.js 18.19.1 installed.

## Error Message
```
You are using Node.js 18.19.1. Vite requires Node.js version 20.19+ or 22.12+. Please upgrade your Node.js version.
error when starting dev server:
TypeError: crypto.hash is not a function
```

## Solutions

### Option 1: Use Windows Environment (Current Working Solution)
Since you already have Node.js v22.18.0 in your Windows environment, simply run the project from Windows PowerShell:

```bash
# From Windows PowerShell (currently working)
cd C:\tinder_clone\tinder-clone-frontend
npm run dev
```

✅ **This is working and ready to use!**

### Option 2: Upgrade Node.js in WSL

If you prefer to use WSL, upgrade Node.js using one of these methods:

#### Method A: Using Node Version Manager (nvm) - Recommended

1. **Install/Update nvm in WSL:**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
```

2. **Install the latest Node.js version:**
```bash
nvm install 22
nvm use 22
nvm alias default 22
```

3. **Verify the installation:**
```bash
node --version  # Should show v22.x.x
npm --version
```

4. **Reinstall dependencies in WSL:**
```bash
cd /mnt/c/tinder_clone/tinder-clone-frontend
rm -rf node_modules package-lock.json
npm install
```

5. **Run the dev server:**
```bash
npm run dev
```

#### Method B: Using NodeSource Binary Distributions

1. **Update package list:**
```bash
sudo apt update
```

2. **Install Node.js 22.x:**
```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. **Verify installation:**
```bash
node --version  # Should show v22.x.x
```

#### Method C: Using Snap (Ubuntu/WSL2)

```bash
sudo snap install node --classic --channel=22
```

## Current Project Status

✅ **Ready to develop:** Your project is fully set up and working in Windows environment  
✅ **TypeScript:** All type declarations are properly configured  
✅ **Apollo GraphQL:** Ready for backend integration  
✅ **Vue 3:** Using Composition API with proper setup  
✅ **Vite:** Development server configured and working  

## Development Commands

Once Node.js is properly set up, you can use these commands:

```bash
# Development server
npm run dev

# Type checking
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview

# Linting
npm run lint
```

## Browser Access

When the dev server starts, you can access your Tinder clone app at:
- **Local:** http://localhost:5173/
- **Vue DevTools:** http://localhost:5173/__devtools__/

## Next Steps

1. ✅ Node.js environment is ready (using Windows)
2. 🚀 Start implementing Tinder clone features:
   - Authentication (Login/Register)
   - User profiles with photo management
   - Swiping interface
   - Match system
   - Real-time messaging
   - Admin dashboard

The Vue 3 + Apollo GraphQL foundation is solid and ready for feature development!