## Responsive design best practices

- **Mobile-First Development**: Start with mobile layout and progressively enhance for larger screens
- **Standard Breakpoints**: Consistently use standard breakpoints across the application (e.g., mobile, tablet, desktop)
- **Fluid Layouts**: Use percentage-based widths and flexible containers that adapt to screen size
- **Relative Units**: Prefer rem/em units over fixed pixels for better scalability and accessibility
- **Test Across Devices**: Test and verify UI changes across multiple screen sizes from mobile to tablet to desktop screen sizes and ensure a balanced, user-friendly viewing and reading experience on all
- **Touch-Friendly Design**: Ensure tap targets are appropriately sized (minimum 44x44px) for mobile users
- **Performance on Mobile**: Optimize images and assets for mobile network conditions and smaller screens
- **Readable Typography**: Maintain readable font sizes across all breakpoints without requiring zoom
- **Content Priority**: Show the most important content first on smaller screens through thoughtful layout decisions

### Modern responsive rules (must-do)

- **Breakpoints by content**: Choose breakpoints based on layout/content needs, not specific devices.
- **Component-level responsiveness**: Where helpful, use container-based strategies (component adapts to its container, not only the viewport).
- **Avoid horizontal scroll**: Ensure tables/charts have sensible overflow behavior on small screens (scroll containers, collapsing columns).
- **Touch interactions**: Ensure all interactive elements remain usable with touch (44x44 minimum, spacing, no hover-only affordances).
- **Readable line lengths**: Keep text readable (avoid very long lines on wide screens; constrain with max-width).
