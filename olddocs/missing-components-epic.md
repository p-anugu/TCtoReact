## Missing Components Epic & Story Flow (Strict Parity from index.html + js/components.js)

Important guardrails:
- Only derive markup, behavior, and styling from `index.html`, `styles/`, and `js/components.js`.
- Preserve class names and DOM structure; no new styles or behavior unless explicitly requested in the story notes.
- When handing off to conversion, include the exact HTML snippet and the exact JS functions you found. Do not summarize.

### Global Workflow (applies to every story)
1) Locate HTML in `index.html`:
   - Search by the story’s keywords. Capture the smallest self-contained wrapper element (with its `id`/`class`).
   - Copy the full snippet including all nested elements and `data-*` attributes.
2) Locate logic in `js/components.js`:
   - Search for functions listed under each story. If not found, search for related keywords. Capture full function bodies.
3) Handoff packet (what to provide for conversion):
   - HTML snippet from `index.html`
   - JS function(s) from `js/components.js`
   - Any related styles/variables from `styles/` or tokens used by the snippet
   - Screenshot of the rendered feature in `index.html` (optional but recommended)
4) React deliverable (conversion target):
   - Create component(s) under `react-components/components/<category>/...`
   - Keep class names intact. Port JS to component state/effects or dedicated hooks.
5) Acceptance checklist:
   - Visual parity, matching classes/structure
   - Behavioral parity with keyboard/mouse/touch as applicable
   - A11y parity (aria, focus order, trap if modal, ESC behavior)
   - No new styling beyond what exists unless the story explicitly calls for a tweak

Note: Function names below are provided to minimize search ambiguity. If a named function is not present, share what you did find in the handoff packet and proceed with closest-matching logic.

---

### Epic A: Menus, Modals, Notifications

- Story A1: Context Menus
  - Find in `index.html`: section(s) demonstrating context menus; keywords: “context menu”
  - JS to extract: `initializeContextMenus`, `showContextMenu`, `hideContextMenu`, `contextMenuAction`
  - Deliverables: `react-components/components/advanced/ContextMenu.jsx`
  - Notes: Ensure right-click and keyboard invocation parity.

- Story A2: Toast Notifications (convert from auto-load to explicit triggers)
  - Find in `index.html`: toast container and examples; keywords: “toast”, “notification”
  - JS to extract: any toast/show notification helpers (search “toast”, “notification”, “show…Notification”)
  - Deliverables: `react-components/components/Toast.jsx`
  - Notes: Replace auto-on-load with button triggers from markup; keep variants and positions.

- Story A3: Modal Dialogs (buttons too wide → adjust per source)
  - Find in `index.html`: modal markup; keywords: “modal”
  - JS to extract: `openAccessibleModal`, `closeAccessibleModal`, `setupModalFocusTraps`, `setupFocusTrap`, `removeFocusTrap`
  - Deliverables: `react-components/components/advanced/Modal.jsx`
  - Notes: Preserve focus trap and ESC; correct button sizing to match source.

---

### Epic B: Data, Tables, and Scrolling

- Story B1: Responsive Data Tables
  - Find in `index.html`: responsive/advanced table sections; keywords: “table”, “responsive table”, “advanced table”
  - JS to extract: `initializeAdvancedTable`, `renderTable`, `sortColumn`, `toggleRowSelection`, `toggleAllRows`, `updateSelectionUI`, `clearSelection`, `setupColumnResizing`, `startResize`, `handleResize`, `stopResize`, `setupColumnDragDrop`, `handleDragStart`, `handleDragOver`, `handleDrop`, `handleDragEnd`, `reorderColumns`, `renderTableHeaders`, `toggleColumnPicker`, `pinColumn`, `resetColumns`, `editCell`, `editRow`, `saveInlineEdit`, `deleteRow`, `bulkEdit`, `exportTable`
  - Deliverables: `react-components/components/data/AdvancedTable.jsx`
  - Notes: Match sticky headers, column resize/drag, sort/filter, selection, and bulk actions.

- Story B2: Infinite Scroll
  - Find in `index.html`: infinite list demo; keywords: “infinite scroll”
  - JS to extract: `initializeInfiniteScroll`, `generateInitialData`, `createInfiniteScrollItem`, `renderInfiniteScrollItems`, `setupInfiniteScrollListener`, `loadMoreInfiniteItems`, `resetInfiniteScroll`, `updateInfiniteScrollStats`
  - Deliverables: `react-components/components/advanced/InfiniteScroll.jsx`
  - Notes: Use same thresholds and item template from HTML.

- Story B3: Virtual Scrolling
  - Find in `index.html`: virtual list demo; keywords: “virtual scroll”, “virtualized”
  - JS to extract: `initializeVirtualScrolling`, `generateVirtualData`, `setupVirtualScrollListener`, `updateVirtualScroll`, `updateVirtualScrollInfo`, `updateVirtualScrollStats`, `changeVirtualDatasetSize`
  - Deliverables: `react-components/components/advanced/VirtualScroll.jsx`
  - Notes: Preserve container heights, item sizes, and overscan if present.

---

### Epic C: Mobile & Gestures

- Story C1: Swipe Gestures
  - Find in `index.html`: swipe card demo; keywords: “swipe”, “gesture”
  - JS to extract: `initializeSwipeGestures`, `handleSwipeStart`, `handleSwipeMove`, `handleSwipeEnd`, `resetSwipeVisualFeedback`, `goToSwipeCard`, `updateSwipeCards`, `simulateSwipe`, `handleSwipeKeyboard`
  - Deliverables: `react-components/components/responsive/TouchControls.jsx`
  - Notes: Keep touch + mouse + keyboard parity and visual feedback.

- Story C2: Responsive Breakpoints (redo)
  - Find in `index.html`/`styles/design-tokens.css`: breakpoint tokens/usage; keywords: “breakpoint”, “media”
  - JS to extract: any JS using breakpoints; otherwise align with tokens
  - Deliverables: Ensure `react-components/hooks/useBreakpoint.js` aligns with tokens; update usages where needed
  - Notes: Do not change token values; only sync hook logic to match CSS breakpoints.

---

### Epic D: Commanding & Onboarding

- Story D1: Command Palette (recenter trigger button)
  - Find in `index.html`: command palette markup + trigger; keywords: “command palette”, “Cmd+K”
  - JS to extract: `initializeCommandPalette`, `openCommandPalette`, `closeCommandPalette`, `setupCommandPaletteListeners`, `searchCommands`, `handleCommandNavigation`, `updateCommandHighlight`, `executeCommand`
  - Deliverables: `react-components/components/advanced/CommandPalette.jsx`
  - Notes: Recenter the trigger button to match original; preserve keyboard shortcuts and focus behavior.

- Story D2: Onboarding Flows (+ add Setup Wizard button next to New Feature Tour)
  - Find in `index.html`: onboarding/progressive disclosure/tour; keywords: “onboarding”, “tour”, “wizard”
  - JS to extract: `initializeProgressiveDisclosure`, `updateProgressiveStep`, `updateFormNavigation`, `nextStep`, `previousStep`, `validateCurrentStep`, `setupFormValidation`, `updateReviewData`, `toggleExpandableSection`, `toggleAccordion`, `startProductTour`, `startFeatureTour`, `startTour`, `showTourStep`, `nextTourStep`, `previousTourStep`, `skipTour`, `endTour`, `startSetupWizard`, `updateWizardStep`, `updateWizardNavigation`, `nextWizardStep`, `previousWizardStep`, `finishWizard`
  - Deliverables: `react-components/components/advanced/Onboarding.jsx`
  - Notes: Insert the Setup Wizard trigger exactly where the markup indicates, next to “New Feature Tour”.

---

### Epic E: Timelines & Comparisons

- Story E1: Vertical Timeline
  - Find in `index.html`: timeline section; keywords: “timeline”, “vertical”
  - JS to extract: `initializeInteractiveTimeline`, `timelineNext`, `timelinePrevious`, `timelineGoTo`, `updateInteractiveTimeline`
  - Deliverables: `react-components/components/utility/Timeline.jsx` (vertical variant)
  - Notes: Keep markers/steps and transitions exactly as in HTML/CSS.

- Story E2: Horizontal Timeline
  - Same as E1; capture the horizontal variant markup and reuse logic where shared.

- Story E3: Product Features Comparison
  - Find in `index.html`: comparison tables; keywords: “comparison”, “features”
  - JS to extract: `initializeComparisonMatrix`, `toggleMatrixCategory`
  - Deliverables: `react-components/components/utility/ComparisonTables.jsx`

- Story E4: Quick Feature Matrix
  - Same section/JS as E3 if unified; otherwise capture its specific markup variant.

---

### Epic F: Status, Maintenance, Coming Soon

- Story F1: Network Status Widget
  - Find in `index.html`: network/connection widget; keywords: “offline”, “connection”, “network”
  - JS to extract: `initializeConnectionMonitoring`, `setConnectionStatus`, `checkConnection`, `dismissOfflineBanner`, `toggleOfflineOverlay`, `showCachedContent`, `updateLastSyncTime`, `startRetryCountdown`
  - Deliverables: `react-components/components/state/ConnectionStatus.jsx`

- Story F2: Maintenance Mode Alert Banner
  - Find in `index.html`: maintenance banner; keywords: “maintenance”, “banner”
  - JS to extract: `showMaintenanceDetails`, `dismissMaintenanceBanner`
  - Deliverables: `react-components/components/state/MaintenanceBanner.jsx`

- Story F3: Maintenance Mode Page
  - Find in `index.html`: dedicated maintenance page; keywords: “maintenance page”
  - JS to extract: `checkStatus`, `startRefreshCountdown`, `toggleAutoRefresh`
  - Deliverables: `react-components/components/state/MaintenancePage.jsx`

- Story F4: Maintenance Status Dashboard
  - Find in `index.html`: status dashboard; keywords: “status”, “maintenance dashboard”
  - JS to extract: reuse F1/F3 helpers if referenced; otherwise capture any dashboard-specific functions
  - Deliverables: `react-components/components/dashboard/StatusDashboard.jsx`

- Story F5: Coming Soon States / Landing / Feature Cards
  - Find in `index.html`: coming soon sections; keywords: “coming soon”, “early access”
  - JS to extract: `startLaunchCountdown`, `submitEarlyAccess`, `requestBetaAccess`, `joinEarlyAccess`, `showLaunchNotification`, `closeLaunchNotification`, `exploreNewFeatures`, `watchLaunchVideo`
  - Deliverables: `react-components/components/state/ComingSoon.jsx`

---

### Epic G: System & Error Pages

- Story G1: 404 Not Found
  - JS to extract: `performErrorPageSearch`, `goHome`, `goBack`, `reportBrokenLink`
  - Deliverables: `react-components/components/utility/Error404.jsx`

- Story G2: 500 Server Error
  - JS to extract: `retryRequest`, `copyErrorId`, `contactSupport`
  - Deliverables: `react-components/components/utility/Error500.jsx`

- Story G3: 403 Access Denied
  - JS to extract: `requestAccess`
  - Deliverables: `react-components/components/utility/Error403.jsx`

- Story G4: Order Confirmation Page
  - JS to extract: `copyOrderNumber`, `accessProduct`, `downloadReceipt`, `viewDashboard`, `addCoaching`, `shareOnTwitter`, `shareOnFacebook`, `shareOnLinkedIn`
  - Deliverables: `react-components/components/utility/OrderConfirmation.jsx`

- Story G5: Account Created Success
  - JS to extract: `completeProfile`, `addFirstProduct`, `setupPayments`, `goToDashboard`, `takeQuickTour`, `openGuide`, `watchTutorials`, `joinCommunity`, `showAchievementNotification`, `closeAchievement`, `shareAchievement`
  - Deliverables: `react-components/components/utility/AccountCreated.jsx`

---

### Epic H: Docs, A11y, and Guidelines

- Story H1: Animation & Transition Guidelines
  - JS to extract: `initializeAnimationExamples`, `playAnimation`
  - Deliverables: `react-components/components/documentation/AccessibilityDocs.jsx` (or create `AnimationDocs.jsx` if preferred)

- Story H2: Spacing System / Usage Guidelines / Elevation & Depth / Z-Index Hierarchy
  - Find in `index.html`: documentation sections; keywords: “spacing”, “usage”, “elevation”, “z-index”
  - JS to extract: none or minimal; copy static examples exactly
  - Deliverables: `react-components/components/documentation/DocsSection.jsx` variants

- Story H3: Focus Indicators
  - Find in `styles/`: focus styles; verify the HTML examples in `index.html`
  - JS to extract: none unless tied to keyboard examples
  - Deliverables: ensure examples render exactly; no new styling

- Story H4: Screen Reader Utilities & ARIA Patterns
  - Find in `index.html`: screen-reader classes and ARIA pattern examples
  - JS to extract: any interactive ARIA demos
  - Deliverables: `react-components/components/documentation/AccessibilityDocs.jsx`

- Story H5: Color Contrast & WCAG / Brand Color Compliance
  - Find in `index.html` and `styles/design-tokens.css`; extract examples
  - JS to extract: none unless a contrast checker demo exists
  - Deliverables: docs components matching original examples

- Story H6: Keyboard Shortcuts & Power User Features
  - JS to extract: `setupKeyboardShortcuts`, `navigateToSection`, `showShortcutsModal`, `closeShortcutsModal`
  - Deliverables: `react-components/components/advanced/KeyboardShortcuts.jsx`

- Story H7: Focus Trap Patterns / Modal Accessibility Pattern / Implementation Example / Accessibility Checklist
  - JS to extract: `setupModalFocusTraps`, `setupFocusTrap`, `removeFocusTrap`
  - Deliverables: ensure examples/components reflect original patterns; update checklist content as-is

---

### Handoff Packet Template (copy this per story)
```
Story: <name>

1) HTML from index.html
<paste exact snippet>

2) JS from js/components.js
<paste exact function(s)>

3) Styles/variables
<list relevant classes/tokens>

4) Target files (React)
<paths under react-components/components/...>

5) Behavior notes
- <note 1>
- <note 2>

6) Visual notes
- <note 1>
- <note 2>

7) Acceptance checklist
- Visual parity (classes/structure identical)
- Behavioral parity (mouse, keyboard, touch)
- A11y parity (aria, focus/ESC where relevant)
- No new styles/logic added
```

---

### Definition of Done (DoD) for each story
- Exact HTML structure/class names preserved
- Equivalent JS behavior running in React
- A11y and keyboard/touch parity
- Verified visually against `index.html`
- Storybook example or demo route under `react-components/`
- No linter/type errors introduced

### Recommended Implementation Order
1) A1, A3, C2 (unblocks others with modals/breakpoints)
2) D1, C1, B1 (command palette, gestures, tables)
3) B2, B3 (scrolling)
4) D2, E1, E2 (onboarding, timelines)
5) E3, E4 (comparison/matrix)
6) F1–F5 (status/maintenance/coming soon)
7) G1–G5 (system/error/success pages)
8) H1–H7 (docs/guidelines/a11y)


