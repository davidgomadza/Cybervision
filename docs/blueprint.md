# **App Name**: CyberVision

## Core Features:

- Threat Surface Visualization: Display an 84-sided polygon representing the threat surface and visualize active vulnerabilities as nodes on the polygon.
- Automated Threat Scanning: Automatically rotate the scan angle to analyze different sectors of the threat surface. Option to toggle automated scan on/off and adjust scan frequency.
- Vulnerability Mitigation: Simulate a decryption protocol when a scan cycle completes and remove one vulnerability from the threat surface.
- Cyber Agent Patrol: Visualize Cyber Agents patrolling the vector field, highlighting potential breaches and indicating security status with a summary log.
- Threat Likelihood Assesment: An LLM analyzes all current active vulnerabilities in order to gauge the likelihood of a major incident using a specialized tool.

## Style Guidelines:

- Primary color: Teal (#00FFC0) for a digital glow effect, emphasizing cyber activity.
- Background color: Dark navy blue (#0A0A1A) to emulate a cyber environment, providing contrast.
- Accent color: Magenta (#FF0077) to highlight critical alerts and high-priority elements.
- Font: 'Space Grotesk' sans-serif font for headers and titles, ensuring a modern and clean terminal-like appearance. Note: currently only Google Fonts are supported.
- Font: 'Inter' sans-serif font for body text, ensuring readability and a futuristic appearance. Note: currently only Google Fonts are supported.
- Use geometric and digital-inspired icons to represent different control functions.
- Split-screen layout with threat surface visualization on one side and control panel on the other.  Responsive design for smaller screens, stacking control panel below visualization.
- Subtle animations on data packet updates and cyber agent movements for a dynamic user experience.