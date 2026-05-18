import { Route, Routes } from "react-router-dom";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { Problem } from "@/components/landing/problem";
import { Ecosystem } from "@/components/landing/ecosystem";
import { Features } from "@/components/landing/features";
import { AIEngine } from "@/components/landing/ai-engine";
import { DashboardShowcase } from "@/components/landing/dashboard-showcase";
import { Analytics } from "@/components/landing/analytics";
import { Alumni } from "@/components/landing/alumni";
import { CampusFeed } from "@/components/landing/campus-feed";
import { Testimonials } from "@/components/landing/testimonials";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";
import { ModuleLanding } from "@/src/pages/ModuleLanding";
import { RoleSelection } from "@/src/pages/RoleSelection";
import { Signin } from "@/src/pages/Signin";
import { Signup } from "@/src/pages/Signup";
import { WelcomeRole } from "@/src/pages/WelcomeRole";
import { AdminLayout } from "@/src/pages/dashboard/AdminLayout";
import { AdminOverviewPage } from "@/src/pages/dashboard/AdminOverviewPage";
import { AdminStudentPage } from "@/src/pages/dashboard/AdminStudentPage";
import { AdminCampusPage } from "@/src/pages/dashboard/AdminCampusPage";
import { AdminCompanyPage } from "@/src/pages/dashboard/AdminCompanyPage";
import { AdminPublishAnnouncementPage } from "@/src/pages/dashboard/AdminPublishAnnouncementPage";
import { AdminPublishAdvertisementPage } from "@/src/pages/dashboard/AdminPublishAdvertisementPage";
import { CampusLayout } from "@/src/pages/dashboard/CampusLayout";
import { CampusOverviewPage } from "@/src/pages/dashboard/CampusOverviewPage";
import { CampusProfilePage } from "@/src/pages/dashboard/CampusProfilePage";
import { CampusStudentsPage } from "@/src/pages/dashboard/CampusStudentsPage";
import { CampusDrivesPage } from "@/src/pages/dashboard/CampusDrivesPage";
import { CampusRecruitersPage } from "@/src/pages/dashboard/CampusRecruitersPage";
import {
  CampusPortfolioPage,
  CampusVaultPage,
  CampusDepartmentAnalyticsPage,
  CampusFacultyPage,
  CampusBulkOperationsPage,
  CampusPlacementHistoryPage,
  CampusHeatmapsPage,
  CampusAIRiskPage,
  CampusInternalFeedPage,
  CampusGalleryPage,
  CampusAIReportsPage,
} from "@/src/pages/dashboard/CampusFeaturePages";
import { StudentLayout } from "@/src/pages/dashboard/StudentLayout";
import { StudentOverviewPage } from "@/src/pages/dashboard/StudentOverviewPage";
import { StudentAssessmentsPage } from "@/src/pages/dashboard/StudentAssessmentsPage";
import { StudentProfilePage } from "@/src/pages/dashboard/StudentProfilePage";
import { CompanyLayout } from "@/src/pages/dashboard/CompanyLayout";
import { CompanyOverviewPage } from "@/src/pages/dashboard/CompanyOverviewPage";
import { CompanyProfilePage } from "@/src/pages/dashboard/CompanyProfilePage";
import {
  CompanyHiringNeedsPage,
  CompanyDiscoverPage,
  CompanyPipelinePage,
  CompanyDrivesPage,
  CompanyInterviewsPage,
  CompanyCampusesPage,
  CompanyAnalyticsPage,
  CompanyAIMatchingPage,
  CompanyMessagesPage,
  CompanySettingsPage,
} from "@/src/pages/dashboard/CompanyFeaturePages";

function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Problem />
      <Ecosystem />
      <Features />
      <AIEngine />
      <DashboardShowcase />
      <Analytics />
      <Alumni />
      <CampusFeed />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/student" element={<ModuleLanding type="student" />} />
      <Route path="/campus" element={<ModuleLanding type="campus" />} />
      <Route path="/company" element={<ModuleLanding type="company" />} />
      <Route path="/role-selection" element={<RoleSelection />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/welcome/:role" element={<WelcomeRole />} />
      <Route path="/dashboard/admin" element={<AdminLayout />}>
        <Route index element={<AdminOverviewPage />} />
        <Route path="student" element={<AdminStudentPage />} />
        <Route path="campus" element={<AdminCampusPage />} />
        <Route path="company" element={<AdminCompanyPage />} />
        <Route path="publish/announcements" element={<AdminPublishAnnouncementPage />} />
        <Route path="publish/advertisements" element={<AdminPublishAdvertisementPage />} />
      </Route>
      <Route path="/dashboard/student" element={<StudentLayout />}>
        <Route index element={<StudentOverviewPage />} />
        <Route path="profile" element={<StudentProfilePage />} />
        <Route path="assessments" element={<StudentAssessmentsPage />} />
      </Route>
      <Route path="/dashboard/campus" element={<CampusLayout />}>
        <Route index element={<CampusOverviewPage />} />
        <Route path="profile" element={<CampusProfilePage />} />
        <Route path="portfolio" element={<CampusPortfolioPage />} />
        <Route path="vault" element={<CampusVaultPage />} />
        <Route path="gallery" element={<CampusGalleryPage />} />
        <Route path="students" element={<CampusStudentsPage />} />
        <Route path="faculty" element={<CampusFacultyPage />} />
        <Route path="departments" element={<CampusDepartmentAnalyticsPage />} />
        <Route path="bulk" element={<CampusBulkOperationsPage />} />
        <Route path="drives" element={<CampusDrivesPage />} />
        <Route path="recruiters" element={<CampusRecruitersPage />} />
        <Route path="history" element={<CampusPlacementHistoryPage />} />
        <Route path="heatmaps" element={<CampusHeatmapsPage />} />
        <Route path="risk" element={<CampusAIRiskPage />} />
        <Route path="reports" element={<CampusAIReportsPage />} />
        <Route path="feed" element={<CampusInternalFeedPage />} />
      </Route>
      <Route path="/dashboard/company" element={<CompanyLayout />}>
        <Route index element={<CompanyOverviewPage />} />
        <Route path="profile" element={<CompanyProfilePage />} />
        <Route path="hiring-needs" element={<CompanyHiringNeedsPage />} />
        <Route path="discover" element={<CompanyDiscoverPage />} />
        <Route path="pipeline" element={<CompanyPipelinePage />} />
        <Route path="drives" element={<CompanyDrivesPage />} />
        <Route path="interviews" element={<CompanyInterviewsPage />} />
        <Route path="campuses" element={<CompanyCampusesPage />} />
        <Route path="analytics" element={<CompanyAnalyticsPage />} />
        <Route path="ai" element={<CompanyAIMatchingPage />} />
        <Route path="messages" element={<CompanyMessagesPage />} />
        <Route path="settings" element={<CompanySettingsPage />} />
      </Route>
    </Routes>
  );
}
