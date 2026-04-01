# Himation Landing Page Implementation Plan

We are building a premium, white-themed landing page with a modern "Rainbow Glow" aesthetic for **Himation**. This design takes direct inspiration from your references, characterized by clean typography, glassmorphic or cleanly layered white cards, and vibrant multi-colored gradients glowing smoothly behind these layers. We'll also integrate interactive mouse particles and 3D Spline elements.

## Proposed Tech Stack
- **Framework**: Vite + React (TypeScript) for a lightweight and highly performant build. 
- **Styling**: Vanilla CSS (specifically conforming to instructions to avoid Tailwind CSS and instead use fully custom, highly optimized vanilla CSS) for complete control over the intricate "Rainbow Glow" animations and layout.
- **3D / Interactions**: 
  - `@splinetool/react-spline` for the 3D Spline implementations.
  - Custom HTML5 Canvas for the high-performance mouse motion particle effects.
- **Icons**: `lucide-react` for clean, premium iconography.

## User Review Required

> [!IMPORTANT]
> Because Spline exports involve specifically exported `.splinecode` files or URLs hosted on your Spline account, I will use a **placeholder 3D demo scene URL** provided by Spline for now. When you're ready, you can simply swap out the `scene.splinecode` URL with your own link! Does this approach work for you?

> [!NOTE]
> I will initialize a React app in the current empty directory `e:\Github\hiverse-client\Landing_Spline_AG_Exp` and build everything using Vanilla CSS.

## Proposed Changes

We will approach this in component-based progression:

### App Initialization & Styling System (Vanilla CSS)
- Set up CSS variables for clean layout layers (White backgrounds, slight off-white for depth) alongside vibrant colors (Cyan, Magenta, Yellow) to drive the soft glowing gradients.
- Configure global text typography to pull a modern sans-serif like `Inter` or `Outfit` from Google Fonts.

### Spline & Particle Components
- `SplineViewer`: Wrapper around `@splinetool/react-spline` embedding the 3D shapes.
- `MouseParticles`: A custom `<canvas>` component that listens to a `mousemove` event and draws highly fluid particles fading off from the cursor's path.

### Core Landing Page Components
- `Hero Section`: Clean, centered hero text overlaid onto our Particle Canvas and Spline Viewer, giving an immediate wow-factor.
- `Products Grid`:
  - Three distinct cards for **HiVerse**, **HiMirror**, and **HiSkill** leveraging a unique "Rainbow Glow" backing layer that rotates color softly on hover.
- `Services Section`: Highlight XR on-demand product development.
- `Footer`: Clean branding and simple links.

## Verification Plan

### Automated/Build Tests
- We will run `npm run dev` and ensure the application mounts without errors. 

### Manual Verification
- Verify the **Rainbow Glow** effect matches the premium modern vibe of the provided image.
- Test that the Spline 3D objects load properly (demo shapes) and can be interacted with.
- Test the mouse-particle effect across the hero canvas and verify that it remains highly performant (60 FPS).
