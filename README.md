# AI Website Builder - Universal Framework Support

A powerful AI-powered website builder that supports all major frameworks and integrations, inspired by Replit. Build websites and web applications with natural language, real-time code editing, and instant preview.

## 🚀 Features

### Multi-Framework Support
- **React** - Build with the most popular JavaScript library
- **Vue.js** - Progressive JavaScript framework
- **Svelte** - Cybernetically enhanced web apps
- **Angular** - Complete platform for web applications
- **Next.js** - The React framework for production
- **HTML/CSS/JS** - Pure vanilla web development

### AI-Powered Code Generation
- Natural language to code conversion
- Context-aware code generation
- Framework-specific best practices
- Intelligent code suggestions
- Quick prompt templates

### Rich Code Editor
- Monaco Editor (VS Code engine)
- Syntax highlighting for all languages
- IntelliSense and autocomplete
- Multi-file support
- Real-time code editing

### Live Preview
- Instant preview of changes
- Responsive iframe preview
- Automatic refresh on save
- Split-screen editing

### Comprehensive Integrations
Built-in support for popular services:

#### Databases
- Firebase
- Supabase
- MongoDB
- Redis

#### Authentication
- Auth0
- Clerk
- Firebase Auth

#### Storage
- AWS S3
- Firebase Storage

#### APIs & Services
- OpenAI
- SendGrid
- Twilio

#### Analytics
- Google Analytics

#### Payments
- Stripe

### Developer Tools
- File management system
- Code export functionality
- Project templates
- Multi-file editing
- Syntax highlighting

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-website-builder
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

### Creating a New Project

1. **Choose a Framework**
   - Select from React, Vue, Svelte, Angular, Next.js, or HTML/CSS/JS
   - Each framework comes with a starter template

2. **Edit Code**
   - Use the file tree to navigate between files
   - Edit code in the Monaco editor
   - Changes are saved automatically

3. **Use AI Assistant**
   - Click "AI Assistant" to open the AI chat
   - Describe what you want to build
   - AI generates code based on your description
   - Code is automatically inserted into your current file

4. **Add Integrations**
   - Click "Integrations" to browse available services
   - Select an integration to add it to your project
   - Configuration code is automatically generated

5. **Preview Your Work**
   - Toggle "Show Preview" to see live preview
   - Preview updates automatically as you edit
   - Test your application in real-time

6. **Export Your Project**
   - Click "Export" to download your files
   - Files are exported as JSON
   - Import into your local development environment

### AI Assistant Tips

Use natural language to describe what you want:
- "Create a responsive navbar with logo and menu items"
- "Add a contact form with name, email, and message fields"
- "Create a hero section with gradient background"
- "Add a footer with social media links"
- "Create a card grid layout for blog posts"

### Adding Custom Files

1. Click the "+" icon in the file tree
2. Enter the file name (e.g., `utils.js`, `components.css`)
3. The file type is automatically detected
4. Start editing your new file

## 🏗️ Architecture

### Tech Stack
- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Code Editor**: Monaco Editor
- **AI**: OpenAI GPT-4 via Vercel AI SDK
- **Icons**: Lucide React

### Project Structure
```
├── app/
│   ├── api/
│   │   └── generate/          # AI code generation endpoint
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main application page
├── components/
│   ├── editor/
│   │   ├── AIChat.tsx         # AI chat interface
│   │   ├── CodeEditor.tsx     # Monaco editor wrapper
│   │   ├── FileTree.tsx       # File navigation
│   │   └── Preview.tsx        # Live preview iframe
│   ├── templates/
│   │   ├── FrameworkSelector.tsx    # Framework selection
│   │   └── IntegrationSelector.tsx  # Integration browser
│   └── ui/
│       ├── Button.tsx         # Button component
│       ├── Card.tsx           # Card components
│       └── Input.tsx          # Input components
├── lib/
│   ├── frameworks.ts          # Framework templates
│   ├── integrations.ts        # Integration definitions
│   └── store.ts               # Zustand state management
└── public/                    # Static assets
```

## 🔧 Configuration

### Adding New Frameworks

Edit `lib/frameworks.ts`:
```typescript
{
  id: 'your-framework',
  name: 'Your Framework',
  description: 'Framework description',
  icon: '🎯',
  template: () => [
    {
      name: 'index.html',
      language: 'html',
      content: '...'
    }
  ]
}
```

### Adding New Integrations

Edit `lib/integrations.ts`:
```typescript
{
  id: 'your-service',
  name: 'Your Service',
  description: 'Service description',
  icon: '🔌',
  category: 'api',
  code: (config) => `// Integration code here`
}
```

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy!

### Deploy to Other Platforms

Build the production bundle:
```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by [Replit](https://replit.com)
- Powered by [OpenAI](https://openai.com)
- Built with [Next.js](https://nextjs.org)
- Editor by [Monaco Editor](https://microsoft.github.io/monaco-editor/)

## 🐛 Known Issues

- AI code generation requires OpenAI API key
- Preview is limited to HTML/CSS/JS (framework preview coming soon)
- Export currently outputs JSON (zip export coming soon)

## 🗺️ Roadmap

- [ ] Real-time collaboration
- [ ] Version control integration
- [ ] Advanced framework preview (React, Vue, etc.)
- [ ] Terminal access
- [ ] Package manager integration
- [ ] Deploy to production from UI
- [ ] Template marketplace
- [ ] Plugin system
- [ ] Mobile app
- [ ] Dark/light theme toggle

## 💬 Support

For support, please open an issue on GitHub or contact the maintainers.

---

Built with ❤️ by developers, for developers.
