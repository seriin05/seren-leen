import ManagerLogin, { meta as ManagerLoginMeta } from "./pages/ManagerLogin.jsx";
import EmployeeLogin, { meta as EmployeeLoginMeta } from "./pages/EmployeeLogin.jsx";
import SecurityLogin, { meta as SecurityLoginMeta } from "./pages/SecurityLogin.jsx";
import AIEvaluation, { meta as AIEvaluationMeta } from "./pages/AIEvaluation.jsx";
import AddLabelledMessageDialog, { meta as AddLabelledMessageDialogMeta } from "./pages/AddLabelledMessageDialog.jsx";
import TrainingDashboard, { meta as TrainingDashboardMeta } from "./pages/TrainingDashboard.jsx";
import TrainingProgress, { meta as TrainingProgressMeta } from "./pages/TrainingProgress.jsx";
import Campaigns, { meta as CampaignsMeta } from "./pages/Campaigns.jsx";
import EmployeeAccountView, { meta as EmployeeAccountViewMeta } from "./pages/EmployeeAccountView.jsx";
import EmployeesAccess, { meta as EmployeesAccessMeta } from "./pages/EmployeesAccess.jsx";
import RegisterAccountDialog, { meta as RegisterAccountDialogMeta } from "./pages/RegisterAccountDialog.jsx";
import AISecurityCenter, { meta as AISecurityCenterMeta } from "./pages/AISecurityCenter.jsx";
import SenderInvestigation, { meta as SenderInvestigationMeta } from "./pages/SenderInvestigation.jsx";
import EmailSettings, { meta as EmailSettingsMeta } from "./pages/EmailSettings.jsx";
import CreateCampaignDialog, { meta as CreateCampaignDialogMeta } from "./pages/CreateCampaignDialog.jsx";
import AssignTrainingDialog, { meta as AssignTrainingDialogMeta } from "./pages/AssignTrainingDialog.jsx";
import ActiveCampaign, { meta as ActiveCampaignMeta } from "./pages/ActiveCampaign.jsx";
import ScheduledCampaign, { meta as ScheduledCampaignMeta } from "./pages/ScheduledCampaign.jsx";
import ScheduledCampaignDetails, { meta as ScheduledCampaignDetailsMeta } from "./pages/ScheduledCampaignDetails.jsx";
import PausedCampaign, { meta as PausedCampaignMeta } from "./pages/PausedCampaign.jsx";
import CompletedCampaign, { meta as CompletedCampaignMeta } from "./pages/CompletedCampaign.jsx";
import CampaignAnalytics, { meta as CampaignAnalyticsMeta } from "./pages/CampaignAnalytics.jsx";
import TemplateLibrary, { meta as TemplateLibraryMeta } from "./pages/TemplateLibrary.jsx";
import AddTemplateDialog, { meta as AddTemplateDialogMeta } from "./pages/AddTemplateDialog.jsx";
import CampaignTemplates, { meta as CampaignTemplatesMeta } from "./pages/CampaignTemplates.jsx";
import TrainingTemplates, { meta as TrainingTemplatesMeta } from "./pages/TrainingTemplates.jsx";
import EmployeeDashboard, { meta as EmployeeDashboardMeta } from "./pages/EmployeeDashboard.jsx";
import EmployeeEmailSecurity, { meta as EmployeeEmailSecurityMeta } from "./pages/EmployeeEmailSecurity.jsx";
import AIComparison, { meta as AIComparisonMeta } from "./pages/AIComparison.jsx";
import EmployeeSenderResults, { meta as EmployeeSenderResultsMeta } from "./pages/EmployeeSenderResults.jsx";
import EmployeeTraining, { meta as EmployeeTrainingMeta } from "./pages/EmployeeTraining.jsx";
import AddTestMessageDialog, { meta as AddTestMessageDialogMeta } from "./pages/AddTestMessageDialog.jsx";
import ManagerDashboard, { meta as ManagerDashboardMeta } from "./pages/ManagerDashboard.jsx";

export const screens = [
  { ...ManagerLoginMeta, Component: ManagerLogin },
  { ...EmployeeLoginMeta, Component: EmployeeLogin },
  { ...SecurityLoginMeta, Component: SecurityLogin },
  { ...AIEvaluationMeta, Component: AIEvaluation },
  { ...AddLabelledMessageDialogMeta, Component: AddLabelledMessageDialog },
  { ...TrainingDashboardMeta, Component: TrainingDashboard },
  { ...TrainingProgressMeta, Component: TrainingProgress },
  { ...CampaignsMeta, Component: Campaigns },
  { ...EmployeeAccountViewMeta, Component: EmployeeAccountView },
  { ...EmployeesAccessMeta, Component: EmployeesAccess },
  { ...RegisterAccountDialogMeta, Component: RegisterAccountDialog },
  { ...AISecurityCenterMeta, Component: AISecurityCenter },
  { ...SenderInvestigationMeta, Component: SenderInvestigation },
  { ...EmailSettingsMeta, Component: EmailSettings },
  { ...CreateCampaignDialogMeta, Component: CreateCampaignDialog },
  { ...AssignTrainingDialogMeta, Component: AssignTrainingDialog },
  { ...ActiveCampaignMeta, Component: ActiveCampaign },
  { ...ScheduledCampaignMeta, Component: ScheduledCampaign },
  { ...ScheduledCampaignDetailsMeta, Component: ScheduledCampaignDetails },
  { ...PausedCampaignMeta, Component: PausedCampaign },
  { ...CompletedCampaignMeta, Component: CompletedCampaign },
  { ...CampaignAnalyticsMeta, Component: CampaignAnalytics },
  { ...TemplateLibraryMeta, Component: TemplateLibrary },
  { ...AddTemplateDialogMeta, Component: AddTemplateDialog },
  { ...CampaignTemplatesMeta, Component: CampaignTemplates },
  { ...TrainingTemplatesMeta, Component: TrainingTemplates },
  { ...EmployeeDashboardMeta, Component: EmployeeDashboard },
  { ...EmployeeEmailSecurityMeta, Component: EmployeeEmailSecurity },
  { ...AIComparisonMeta, Component: AIComparison },
  { ...EmployeeSenderResultsMeta, Component: EmployeeSenderResults },
  { ...EmployeeTrainingMeta, Component: EmployeeTraining },
  { ...AddTestMessageDialogMeta, Component: AddTestMessageDialog },
  { ...ManagerDashboardMeta, Component: ManagerDashboard },
];
export const byPath = Object.fromEntries(screens.map(screen => [screen.path, screen]));
