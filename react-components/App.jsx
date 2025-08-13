import React, { useEffect, useState } from "react";
import Navbar from "./navigation/Navbar";
import { ToastContainer } from "./components/Toast";
import { 
  Section, 
  Container, 
  SectionHeader, 
  Grid, 
  ComponentShowcase 
} from "./components/layout";
import { BrandLogo, BrandMark, BrandValues } from "./components/brand";
import { ColorPalette } from "./components/color";
import { TypeScale, FontWeights } from "./components/typography";
import { Button } from "./components/ui";
import { TextInput, Checkbox, Radio } from "./components/form";
import { SingleRange, DoubleRange, InteractiveRating, DisplayRating, TagInput, Chips, CopyText, CopyCode } from "./components/interactive";
import { DataTable, SearchFilter, AdvancedTable } from "./components/data";
import { Charts } from "./components/charts";
import { ListView } from "./components/lists";
import { Calendar } from "./components/calendar";
import { KPIGrid, MiniCharts, StatusDashboard, RealtimeDisplay, NotificationCenter } from "./components/dashboard";
import { PermissionStates, RoleIndicators, OrgTeamSelectors } from "./components/user";
import { Billing } from "./components/billing";
import { Dropzone, SortableList, Modal, ModalFooterActions, ContextMenu, CommandPalette, ProgressiveDisclosure, Onboarding } from "./components/advanced";
import { InfiniteScroll, VirtualScroll } from "./components/advanced";
import { AccessibilityDemo } from "./components/accessibility";
import { Dividers, Timeline as UtilityTimeline, TreeView, ComparisonTables } from "./components/utility";
import { Error404, Error500, Error403 } from "./components/utility";
import { CodeExample, DocsSection, AccessibilityDocs, AnimationDocs } from "./components/documentation";
import { ConnectionStatus, LoadingErrorSuccess, MaintenanceBanner, MaintenancePage, ComingSoon, NetworkStatusWidget, OrderConfirmation, AccountCreated } from "./components/state";
import { MobileDrawer, TouchControls, MobileLayouts, ResponsiveGrid, ResponsiveTypography, ResponsiveTable, ResponsiveBreakpoints } from "./components/responsive";
import "./styles/design-tokens.css";
import "./styles/base.css";

export default function App() {
  const [radioValue, setRadioValue] = useState('opt1');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [contextOpen, setContextOpen] = useState(false);
  const [contextPosition, setContextPosition] = useState({ x: 0, y: 0 });
  const [contextFileName, setContextFileName] = useState('');
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Remove auto-loaded toasts to match source behavior (triggered by buttons only)
  useEffect(() => {}, []);

  // Context menu opens from per-item onContextMenu handlers below to match index.html
  useEffect(() => {}, []);

  useEffect(() => {
    // Global shortcut Ctrl/Cmd + K opens command palette
    function onKeyDown(e) {
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;
      if (isCtrlOrMeta && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen(true);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div>
      <Navbar />
      <ToastContainer />
      
      <main id="main-content">
        {/* Brand */}
        <Section id="brand">
          <Container>
            <SectionHeader title="Brand" subtitle="Core identity components" />
            <ComponentShowcase title="Logo and Brand Mark">
              <Grid cols={2}>
                <div style={{ textAlign: 'center', padding: 'var(--space-6)', background: 'var(--neutral-white)', borderRadius: 'var(--radius-lg)' }}>
                  <BrandLogo />
                  <p style={{ marginTop: 'var(--space-2)', color: 'var(--neutral-grey-medium)' }}>Primary Logo</p>
                </div>
                <div style={{ textAlign: 'center', padding: 'var(--space-6)', background: 'var(--primary-deep-blue)', borderRadius: 'var(--radius-lg)' }}>
                  <BrandLogo />
                  <p style={{ marginTop: 'var(--space-2)', color: 'var(--neutral-white)', opacity: 0.8 }}>Dark Background</p>
                </div>
              </Grid>
              <div style={{ marginTop: 'var(--space-6)' }}>
                <Grid cols={4}>
                  <BrandMark size="sm" />
                  <BrandMark size="md" />
                  <BrandMark size="lg" />
                  <BrandMark size="xl" />
                </Grid>
              </div>
            </ComponentShowcase>
            <ComponentShowcase title="Brand Values">
              <BrandValues />
            </ComponentShowcase>
          </Container>
        </Section>

        {/* Color Palette */}
        <Section id="colors">
          <Container>
            <SectionHeader title="Color Palette" subtitle="Primary, accent, and semantic colors" />
            <ComponentShowcase title="Primary Colors"><ColorPalette /></ComponentShowcase>
            <ComponentShowcase title="Accent Colors"><ColorPalette /></ComponentShowcase>
            <ComponentShowcase title="Semantic Colors"><ColorPalette /></ComponentShowcase>
          </Container>
        </Section>

        {/* Typography */}
        <Section id="typography">
          <Container>
            <SectionHeader title="Typography" subtitle="Type scale and weights using Manrope" />
            <ComponentShowcase title="Type Scale"><TypeScale /></ComponentShowcase>
            <ComponentShowcase title="Font Weights"><FontWeights /></ComponentShowcase>
          </Container>
        </Section>

        {/* Components */}
        <Section id="components">
          <Container>
            <SectionHeader title="Components" subtitle="Buttons" />
            <ComponentShowcase title="Buttons">
              <div className="flex gap-4" style={{ flexWrap: 'wrap' }}>
                <Button onClick={() => window.showToast && window.showToast('success', 'Success!', 'Primary button clicked')}>Primary Button</Button>
                <Button variant="secondary" onClick={() => window.showToast && window.showToast('info', 'Info', 'Secondary button clicked')}>Secondary Button</Button>
                <Button variant="ghost" onClick={() => window.showToast && window.showToast('info', 'Info', 'Ghost button clicked')}>Ghost Button</Button>
              </div>
            </ComponentShowcase>
          </Container>
        </Section>

        {/* Form Components */}
        <Section id="forms">
          <Container>
            <SectionHeader title="Form Components" subtitle="Inputs, checkboxes, and radios" />
            <ComponentShowcase title="Input Fields">
              <Grid cols={2}>
                <TextInput label="Default Input" placeholder="Enter your text here" />
                <TextInput label="Focused Input" defaultValue="Focused state" state="focused" />
                <TextInput label="Success Input" defaultValue="Valid input" state="success" />
                <TextInput label="Error Input" defaultValue="Invalid input" state="error" />
                <TextInput label="Disabled Input" defaultValue="Disabled" disabled />
                <TextInput label="Warning Input" defaultValue="Warning state" state="warning" />
              </Grid>
            </ComponentShowcase>
            <ComponentShowcase title="Checkboxes & Radio Buttons">
              <Grid cols={2}>
                <div>
                  <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--primary-deep-blue)' }}>Checkboxes</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                    <Checkbox label="Default checked" checked onChange={() => {}} />
                    <Checkbox label="Default unchecked" onChange={() => {}} />
                    <Checkbox label="Disabled" disabled onChange={() => {}} />
                  </div>
                </div>
                <div>
                  <h3 style={{ marginBottom: 'var(--space-4)', color: 'var(--primary-deep-blue)' }}>Radio Buttons</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                    <Radio label="Option 1 (selected)" name="demo" checked={radioValue === 'opt1'} onChange={() => setRadioValue('opt1')} />
                    <Radio label="Option 2" name="demo" checked={radioValue === 'opt2'} onChange={() => setRadioValue('opt2')} />
                    <Radio label="Option 3 (disabled)" name="demo" disabled checked={false} onChange={() => {}} />
                  </div>
                </div>
              </Grid>
            </ComponentShowcase>
          </Container>
        </Section>

        {/* Data Display */}
        <Section id="data-display">
          <Container>
            <SectionHeader title="Data Display" subtitle="Tables, charts, lists, and calendars" />
            <ComponentShowcase title="Advanced Tables"><DataTable /></ComponentShowcase>
            <ComponentShowcase title="Charts & Data Visualization"><Charts /></ComponentShowcase>
            <ComponentShowcase title="Search & Filter Interface" description="Advanced search and filtering capabilities for large datasets.">
              <SearchFilter />
            </ComponentShowcase>
            <ComponentShowcase title="List Views with Bulk Actions">
              <p style={{ marginBottom: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--primary-light-turquoise)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }}>
                💡 <strong>Try it:</strong> Check the boxes next to team members to see bulk actions appear.
              </p>
              <ListView />
            </ComponentShowcase>
            <ComponentShowcase title="Advanced Table Features" description="Column resizing, reordering, pinning, inline editing, saved views, and export.">
              <AdvancedTable />
            </ComponentShowcase>
            <ComponentShowcase title="Calendar Components"><Calendar /></ComponentShowcase>
          </Container>
        </Section>

        {/* Dashboard Components */}
        <Section id="dashboard">
          <Container>
            <SectionHeader title="Dashboard Components" subtitle="KPIs and system status" />
            <ComponentShowcase title="KPI Cards with Trends"><KPIGrid /></ComponentShowcase>
            <ComponentShowcase title="Mini Charts & Sparklines">
              <MiniCharts />
            </ComponentShowcase>
            <ComponentShowcase title="Status Dashboard">
              <StatusDashboard />
            </ComponentShowcase>
            <ComponentShowcase title="Real-time Data Display">
              <RealtimeDisplay />
            </ComponentShowcase>
            <ComponentShowcase title="Notification Center">
              <NotificationCenter />
            </ComponentShowcase>
          </Container>
        </Section>

        {/* User Management */}
        <Section id="user-management">
          <Container>
            <SectionHeader title="User Management" subtitle="Permissions, roles, and org/team selection" />
            <ComponentShowcase title="Permission States"><PermissionStates /></ComponentShowcase>
            <ComponentShowcase title="User Role Indicators"><RoleIndicators /></ComponentShowcase>
            <ComponentShowcase title="Team and Organization Selectors"><OrgTeamSelectors /></ComponentShowcase>
            <ComponentShowcase title="Billing and Subscription Components"><Billing /></ComponentShowcase>
          </Container>
        </Section>

        {/* Interactive Components */}
        <Section id="interactive">
          <Container>
            <SectionHeader title="Interactive Components" subtitle="Sliders, rating, tags, copy, DnD, lists, context menus" />
            <ComponentShowcase title="Sliders and Range Inputs">
              <Grid cols={1}>
                <SingleRange label="Price Range" />
                <DoubleRange label="Date Range" />
              </Grid>
            </ComponentShowcase>
            <ComponentShowcase title="Rating Components">
              <Grid cols={2}>
                <InteractiveRating />
                <DisplayRating value={4.5} />
              </Grid>
            </ComponentShowcase>
            <ComponentShowcase title="Tags and Chips">
              <Grid cols={2}>
                <TagInput />
                <div><Chips /></div>
              </Grid>
            </ComponentShowcase>
            <ComponentShowcase title="Copy to Clipboard">
              <div>
                <CopyText text="https://thrivecart.com/design-system" />
                <CopyCode code={`function greet(name) {\n  return 'Hello, ' + name + '!';\n}\n`} />
              </div>
            </ComponentShowcase>
            <ComponentShowcase title="Drag & Drop"><Dropzone /></ComponentShowcase>
            <ComponentShowcase title="Sortable Lists"><SortableList /></ComponentShowcase>
            <ComponentShowcase title="Context Menus" description="Right-click context menus for additional actions and options.">
              <p style={{ marginBottom: 'var(--space-4)', padding: 'var(--space-3)', background: 'var(--primary-light-turquoise)', borderRadius: 'var(--radius-md)', fontSize: 'var(--text-sm)' }}>
                💡 <strong>Try it:</strong> Right-click on any file item below to see the context menu in action!
              </p>
              <div className="context-demo-area">
                <div className="context-items">
                  <div
                    className="context-item"
                    onContextMenu={(e) => {
                      e.preventDefault();
                      setContextPosition({ x: e.clientX, y: e.clientY });
                      setContextFileName('Document.pdf');
                      setContextOpen(true);
                    }}
                  >
                    <div className="item-icon">📄</div>
                    <div className="item-details">
                      <div className="item-name">Document.pdf</div>
                      <div className="item-meta">2.3 MB • Modified 2 hours ago</div>
                    </div>
                  </div>
                  <div
                    className="context-item"
                    onContextMenu={(e) => {
                      e.preventDefault();
                      setContextPosition({ x: e.clientX, y: e.clientY });
                      setContextFileName('Screenshot.png');
                      setContextOpen(true);
                    }}
                  >
                    <div className="item-icon">🖼️</div>
                    <div className="item-details">
                      <div className="item-name">Screenshot.png</div>
                      <div className="item-meta">1.1 MB • Modified 1 day ago</div>
                    </div>
                  </div>
                  <div
                    className="context-item"
                    onContextMenu={(e) => {
                      e.preventDefault();
                      setContextPosition({ x: e.clientX, y: e.clientY });
                      setContextFileName('Report.xlsx');
                      setContextOpen(true);
                    }}
                  >
                    <div className="item-icon">📊</div>
                    <div className="item-details">
                      <div className="item-name">Report.xlsx</div>
                      <div className="item-meta">856 KB • Modified 3 days ago</div>
                    </div>
                  </div>
                </div>
              </div>
              {contextOpen && (
                <ContextMenu
                  position={contextPosition}
                  items={[
                    { label: 'Open', icon: '👁️', onClick: () => window.showToast && window.showToast('info', 'Open', `Opening ${contextFileName}`) },
                    { label: 'Edit', icon: '✏️', onClick: () => window.showToast && window.showToast('info', 'Edit', `Editing ${contextFileName}`) },
                    { label: 'Download', icon: '⬇️', onClick: () => window.showToast && window.showToast('success', 'Download', `Downloading ${contextFileName}`) },
                    { type: 'separator' },
                    { label: 'Delete', icon: '🗑️', danger: true, onClick: () => window.showToast && window.showToast('error', 'Delete', `Deleting ${contextFileName}`) },
                  ]}
                  onClose={() => setContextOpen(false)}
                />
              )}
            </ComponentShowcase>
          </Container>
        </Section>

        {/* Feedback Components */}
        <Section id="feedback">
          <Container>
            <SectionHeader title="Feedback Components" subtitle="Toasts and modals" />
            <ComponentShowcase title="Toast Notifications">
              <div className="grid grid-cols-2">
                <div>
                  <button className="btn btn-primary" onClick={() => window.showToast && window.showToast('success', 'Success!', 'Your action was completed successfully.')}>Success Toast</button>
                </div>
                <div>
                  <button className="btn btn-primary" onClick={() => window.showToast && window.showToast('error', 'Error!', 'Something went wrong. Please try again.')}>Error Toast</button>
                </div>
                <div>
                  <button className="btn btn-primary" onClick={() => window.showToast && window.showToast('warning', 'Warning!', 'Please review your input before proceeding.')}>Warning Toast</button>
                </div>
                <div>
                  <button className="btn btn-primary" onClick={() => window.showToast && window.showToast('info', 'Info', 'Here is some helpful information.')}>Info Toast</button>
                </div>
              </div>
            </ComponentShowcase>
            <ComponentShowcase title="Modal Dialogs" description="Modal overlays for important actions and confirmations.">
              <div className="grid grid-cols-2" style={{ gap: 'var(--space-4)' }}>
                <div>
                  <button className="btn btn-primary" onClick={() => setConfirmOpen(true)}>Confirmation Modal</button>
                </div>
                <div>
                  <button className="btn btn-primary" onClick={() => setFormOpen(true)}>Form Modal</button>
                </div>
              </div>
              <Modal
                open={confirmOpen}
                onClose={() => setConfirmOpen(false)}
                title="Confirm Action"
                ariaLabelledById="confirm-title"
                footer={<ModalFooterActions onCancel={() => setConfirmOpen(false)} onConfirm={() => { setConfirmOpen(false); window.showToast && window.showToast('success', 'Deleted', 'Item deleted'); }} confirmLabel="Delete" />}
              >
                <p style={{ marginBottom: 'var(--space-6)' }}>Are you sure you want to delete this item? This action cannot be undone.</p>
              </Modal>
              <Modal
                open={formOpen}
                onClose={() => setFormOpen(false)}
                title="Add New Item"
                ariaLabelledById="form-title"
                footer={<div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}><button className="btn btn-ghost" onClick={() => setFormOpen(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { setFormOpen(false); window.showToast && window.showToast('success', 'Saved', 'Item saved'); }}>Save</button></div>}
              >
                <form className="modal-form" onSubmit={(e) => { e.preventDefault(); }}>
                  <label className="input-label">Name</label>
                  <input type="text" className="input-field" placeholder="Enter item name" />
                  <label className="input-label" style={{ marginTop: 'var(--space-3)' }}>Description</label>
                  <textarea className="input-field" rows={3} placeholder="Enter description" />
                </form>
              </Modal>
            </ComponentShowcase>
          </Container>
        </Section>

        {/* Responsive Patterns */}
        <Section id="responsive">
          <Container>
            <SectionHeader title="Responsive Patterns" subtitle="Mobile and responsive utilities" />
            <ComponentShowcase title="Mobile Drawer Navigation"><MobileDrawer /></ComponentShowcase>
            <ComponentShowcase title="Responsive Data Tables"><ResponsiveTable /></ComponentShowcase>
            <ComponentShowcase title="Touch Friendly Controls"><TouchControls /></ComponentShowcase>
            <ComponentShowcase title="Mobile-Specific Layouts"><MobileLayouts /></ComponentShowcase>
            <ComponentShowcase title="Responsive Breakpoints"><ResponsiveBreakpoints /></ComponentShowcase>
          </Container>
        </Section>

        {/* Advanced Interaction Patterns */}
        <Section id="advanced-interactions">
          <Container>
            <SectionHeader title="Advanced Interaction Patterns" subtitle="Command palette and progressive flows" />
            <ComponentShowcase title="Command Palette (Cmd+K interface)">
              <div className="grid grid-cols-1" style={{ gap: 'var(--space-4)' }}>
                <div>
                  <button className="btn btn-primary" onClick={() => setPaletteOpen(true)}>Open Command Palette <kbd style={{ marginLeft: 'var(--space-2)' }}>Ctrl + K</kbd></button>
                </div>
              </div>
              <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
            </ComponentShowcase>
            <ComponentShowcase title="Infinite Scroll"><InfiniteScroll /></ComponentShowcase>
            <ComponentShowcase title="Virtual Scrolling"><VirtualScroll /></ComponentShowcase>
            <ComponentShowcase title="Progressive Disclosure"><ProgressiveDisclosure /></ComponentShowcase>
            <ComponentShowcase title="Onboarding Flows"><Onboarding /></ComponentShowcase>
          </Container>
        </Section>

        {/* Utility Components */}
        <Section id="utility">
          <Container>
            <SectionHeader title="Utility Components" subtitle="Dividers, timelines, tree views, and comparison tables" />
            <ComponentShowcase title="Dividers & Separators"><Dividers /></ComponentShowcase>
            <ComponentShowcase title="Timeline Components"><UtilityTimeline /></ComponentShowcase>
            <ComponentShowcase title="Tree View"><TreeView /></ComponentShowcase>
            <ComponentShowcase title="Comparison Tables"><ComparisonTables /></ComponentShowcase>
          </Container>
        </Section>

        {/* State Management */}
        <Section id="state-management">
          <Container>
            <SectionHeader title="State Management" subtitle="Connection and result states" />
            <ComponentShowcase title="Offline Indicators"><ConnectionStatus /></ComponentShowcase>
            <ComponentShowcase title="Network Status Widget"><NetworkStatusWidget /></ComponentShowcase>
            <ComponentShowcase title="Maintenance Alert Banner"><MaintenanceBanner /></ComponentShowcase>
            <ComponentShowcase title="Maintenance Mode Page"><MaintenancePage /></ComponentShowcase>
            <ComponentShowcase title="Coming Soon States"><ComingSoon /></ComponentShowcase>
            <ComponentShowcase title="404 & Error Pages">
              <div className="grid grid-cols-1" style={{ gap: 'var(--space-6)' }}>
                <Error404 />
                <Error500 />
                <Error403 />
              </div>
            </ComponentShowcase>
            <ComponentShowcase title="Success Confirmation Pages">
              <div className="grid grid-cols-1" style={{ gap: 'var(--space-6)' }}>
                <OrderConfirmation />
                <AccountCreated />
              </div>
            </ComponentShowcase>
          </Container>
        </Section>

        {/* Documentation and Governance */}
        <Section id="documentation">
          <Container>
            <SectionHeader title="Documentation & Governance" subtitle="Design tokens and accessibility standards" />
            <ComponentShowcase title="Design Tokens"><AnimationDocs /></ComponentShowcase>
            <ComponentShowcase title="Accessibility Standards"><AccessibilityDocs /></ComponentShowcase>
            <ComponentShowcase title="Code Examples">
              <CodeExample label="Copy Code" language="js" code={`const button = document.querySelector('.btn-primary');\nbutton.addEventListener('click', () => {\n  console.log('Button clicked!');\n});`} />
            </ComponentShowcase>
          </Container>
        </Section>
      </main>
    </div>
  );
}
