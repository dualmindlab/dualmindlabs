# Project media

Screenshots are connected in `src/components/Work.tsx`. The portrait is used in
`src/components/About.tsx`. The dedicated sharing image is configured in
`src/app/layout.tsx`.

| Asset | Used for |
|---|---|
| `ashwin.jpg` | About portrait |
| `og-image.jpg` | GitHub profile banner and social sharing preview (1672×941) |
| `smart-shaadi.jpg` | Smart Shaadi (featured) |
| `spaceautotech.jpg` | WebSCADA / SpaceAutoTech (featured) |
| `pmstore.jpg` | PMStore (featured) |
| `taptifs.jpg` | TaptiFS |
| `colonels-pickle.jpg` | Colonel's Pickle |
| `pulselogic.jpg` | Pulse Logic |
| `marksmanspro.jpg` | Marksman |
| `gulaabi-clean.jpg` | Gulaabi Clean |
| `deployment-corner.jpg` | Deployment Corner |

## Dedicated sharing image

The GitHub profile README, Open Graph and Twitter link previews all use
`og-image.jpg`. The original banner is a 1672×941 PNG served at this existing URL.
The About section continues to use `ashwin.jpg`.

## Screenshots

The display frames are 16:10 and normally crop images to fill. Smart Shaadi
uses the complete original landing capture with `contain` and a link to open
the full-resolution screenshot, preserving the text at the image edges.
For future replacements, use JPEG quality 80–85 and preserve meaningful content. Images are served without automatic
optimization because this site uses Next.js static export.
