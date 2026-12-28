/* Estate UI kit. Import `ui/ui.css` once at boot, then use components freely.
   Sports components additionally need `configureSports({...})` before first use. */
export { cn } from "./cn";
export { AwardCard } from "./primitives/AwardCard";
export { Assistant } from "./primitives/Assistant";
export { AutoLinkedText } from "./primitives/AutoLinkedText";
export { NAME_RE, normalizeName, matchKey, extractCandidates, resolveKnownPlayers } from "./sports/playerNames";
export { Avatar } from "./primitives/Avatar";
export { BasicTable } from "./primitives/BasicTable";
export { Box } from "./primitives/Box";
export { Button } from "./primitives/Button";
export { Card } from "./primitives/Card";
export { CardStrip } from "./primitives/CardStrip";
export { DataTable, HeatPill } from "./primitives/DataTable";
export { DateNav } from "./primitives/DateNav";
export { PeriodNav } from "./primitives/PeriodNav";
export { Drawer } from "./primitives/Drawer";
export { EmptyState } from "./primitives/EmptyState";
export { ErrorState, couldNotLoad, busyLine, useRetryCountdown } from "./primitives/ErrorState";
export { useScrollEdges, SCROLL_EDGE_TABLES, SCROLL_EDGE_STRIPS } from "./primitives/useScrollEdges";
export { ConfirmDialog } from "./primitives/ConfirmDialog";
export { useFocusTrap } from "./primitives/useFocusTrap";
export { useRovingSelect } from "./primitives/useRovingSelect";
export { IconButton } from "./primitives/IconButton";
export { NavSearch } from "./primitives/NavSearch";
export { ThemeSwitch } from "./primitives/ThemeSwitch";
export { IconSun, IconMoon, IconSignOut, IconSettings, IconSearch, IconRefresh, IconClose, IconBell, IconBellOff, IconMonitor, IconStar, IconDownload, IconTrophy, IconCrt, IconAlert, } from "./primitives/Icon";
export { ExpandableCard } from "./primitives/ExpandableCard";
export { FactGrid } from "./primitives/FactGrid";
export { HelpTip } from "./primitives/HelpTip";
export { InsightsCard } from "./primitives/InsightsCard";
export { PicksCard } from "./primitives/PicksCard";
export { OddsGrid } from "./sports/OddsGrid";
export { AiPanelHeader } from "./primitives/AiPanelHeader";
export { Loading } from "./primitives/Loading";
export { Skeleton } from "./primitives/Skeleton";
export { ListRow, ListRows } from "./primitives/ListRow";
export { LogStream, logLevelOf, parseLogBody } from "./primitives/LogStream";
export { MatchupCard } from "./primitives/MatchupCard";
export { NavBar } from "./primitives/NavBar";
export { PageHeader } from "./primitives/PageHeader";
export { SearchSelect } from "./primitives/SearchSelect";
export { SectionLabel } from "./primitives/SectionLabel";
export { SegmentedControl } from "./primitives/SegmentedControl";
export { SortMenu } from "./primitives/SortMenu";
export { NotificationBell, NotificationSheet } from "./notifications/NotificationBell";
export { Chip, SelectField, SettingRow, TextField, Toggle } from "./primitives/Settings";
export { SettingsGroup } from "./primitives/SettingsGroup";
export { UpdateToast, versionJsonBuild } from "./primitives/UpdateToast";
// Exported on its own for apps that cannot take ui.css yet. That file is not
// scoped — it sets :root, html, body and focus styles — so an app with its own
// design system cannot import it just to get one toast. Those apps keep their
// own markup and call this before reloading, which is where the bug was.
export { readyForNewBuild } from "./primitives/updateReady";
export { SortedList } from "./primitives/SortedList";
export { StatusDot, StatusGrid, SEVERITY_ORDER } from "./primitives/Status";
export { TriageList } from "./primitives/TriageList";
export { TimeRangePicker, DEFAULT_TIME_RANGES } from "./primitives/TimeRangePicker";
export { InlineStatRow, PercentileBar, StatCard, rampColor } from "./primitives/StatCard";
export { MetricCells } from "./primitives/MetricCells";
export { ThemeToggle, useTheme } from "./primitives/ThemeToggle";
export { Tabs } from "./primitives/Tabs";
export { Text } from "./primitives/Text";
export { ordinal } from "./lib/ordinal";
// Charts
export { DynamicChart, chartPalette } from "./charts/DynamicChart";
export { PercentileGauge } from "./charts/PercentileGauge";
export { RollingAverageChart } from "./charts/RollingAverageChart";
export { SparklineChart } from "./charts/SparklineChart";
// SQL workbench
export { FloatingAssistant, isMobileViewport, panelGeometry, clampPosition, tabBarInset, MOBILE_BREAKPOINT } from "./workbench/FloatingAssistant";
export { assistantMarkdown } from "./workbench/assistantMarkdown";
export { SandboxCell } from "./workbench/SandboxCell";
export { SandboxChart } from "./workbench/SandboxChart";
export { SandboxPivot } from "./workbench/SandboxPivot";
export { SandboxProvider, useSandbox } from "./workbench/SandboxContext";
// Model/experiment suite (shapes; the "ml" glossary is one content module)
export { ClassBreakdownChart } from "./models/ClassBreakdownChart";
export { LayerBuilder } from "./models/LayerBuilder";
export { GlossaryTip } from "./primitives/GlossaryTip";
export { ML_GLOSSARY } from "./models/glossary";
export { ModelResults } from "./models/ModelResults";
export { NNExplainer } from "./models/NNExplainer";
export { PredActualChart } from "./models/PredActualChart";
export { RunComparison } from "./models/RunComparison";
export { RunHistory } from "./models/RunHistory";
// Sports identity
export { configureSports, sportsIdentity, SportsSection, useSportsIdentity } from "./sports/config";
export { PlayerLink } from "./sports/PlayerLink";
export { TeamIcon } from "./sports/TeamIcon";
export { TeamLink } from "./sports/TeamLink";
export { LineScore } from "./sports/LineScore";
export { ProfileHero } from "./sports/ProfileHero";
export { RatingBar, ratingHeat, ratingTier } from "./sports/RatingBar";
export { PlayFeed, PlayTag } from "./sports/PlayFeed";
export { BoxScore } from "./sports/BoxScore";
export { NewsPanel } from "./sports/NewsPanel";
export { ArticleReader, opensOutside } from "./sports/ArticleReader";
export { PlayerLeaders } from "./sports/PlayerLeaders";
export { DivisionRaceChart } from "./sports/DivisionRaceChart";
export { Panel, PanelRow, PanelSplit, PanelEmpty, PANEL_HEIGHT } from "./panels/Panel";
export { age } from "./lib/age";
// Skin theme (light / dark / Phosphor), pixel icons and the Phosphor tab bar.
// The skin's CSS ships separately: import "@mukco/ui-kit/phosphor.css".
export { SKIN_THEMES, PHOSPHOR_FONTS_HREF, configureSkinTheme, applySkinTheme, setSkinTheme, nextSkinTheme, useSkinTheme } from "./primitives/skinTheme";
export { pixel, Skin, Glyph, registerGlyphs, configurePixel, StarFilled, Bandage, 
// Family Hub's drawings
Remote, Pot, SkipNext, SkipPrevious, Sunrise, PlantSprout, PlantSapling, PlantTree, PlantFlower, Takeout, Pan, PlayingCard, HeartFilled, TurnBack, TurnAhead, CheckBold, CheckDoubleBold, LinkBroken, Comic, StarFilledPointed, } from "./primitives/Pixel";
export { TabBar } from "./primitives/TabBar";
export { fitTabs, moreSections, shownTabs, slotWidth } from "./primitives/tabFit";
export { Basketball, Football, Baseball } from "./sports/pixelBalls";
// Device notifications: the push client every app shares, its settings card,
// the Follow button; and the standard settings cards.
export { createPushClient, pushSupported, isStandalone, isIos, PushApiError, pushErrorMessage, pushFetch } from "./primitives/push";
export { NotificationSettings } from "./primitives/NotificationSettings";
export { FollowButton } from "./primitives/FollowButton";
export { AppearanceCard, InstallAppCard } from "./primitives/AppCards";
export { NavSessionButtons, NavSessionDrawer } from "./primitives/NavSession";
export { useSectionSwipe, SwipeBand, useScrollToTop } from "./primitives/SectionSwipe";
export { PullDial } from "./primitives/PullDial";
export { FantasyTeamBar, FantasyLayout } from "./fantasy/FantasyFrame";
export { FantasyPlayerRow } from "./fantasy/FantasyPlayerRow";
export { MetricStrip } from "./fantasy/MetricStrip";
export { PlayerListButton, WatchButton, WatchList } from "./fantasy/PlayerListButton";
