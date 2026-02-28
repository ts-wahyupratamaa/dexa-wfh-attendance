import { ChevronLeft } from 'lucide-react';
import { DashboardHeader } from '@/features/dashboard/ui/DashboardHeader';
import { DashboardSidebar } from '@/features/dashboard/ui/DashboardSidebar';
import { EmployeeMasterSection } from '@/features/dashboard/ui/organisms/EmployeeMasterSection';
import { EmployeesDataSection } from '@/features/dashboard/ui/organisms/EmployeesDataSection';
import { EmployeeSelfServiceSection } from '@/features/dashboard/ui/organisms/EmployeeSelfServiceSection';
import { MonitoringAttendanceSection } from '@/features/dashboard/ui/organisms/MonitoringAttendanceSection';
import { useDashboardController } from '@/features/dashboard/hooks';

export function DashboardPage() {
  const {
    user,
    isMini,
    busyAction,
    error,
    success,
    activeView,
    latestAttendance,
    loadingMyAttendances,
    myAttendances,
    checkInNote,
    checkOutNote,
    loadingEmployees,
    employees,
    loadingMonitor,
    monitorAttendances,
    departmentOptions,
    filterFrom,
    filterTo,
    filterEmployeeId,
    filterDepartment,
    setIsMini,
    handleNavigate,
    setCheckInNote,
    setCheckOutNote,
    setCheckInPhoto,
    setCheckOutPhoto,
    handleCheckIn,
    handleCheckOut,
    handleCreateEmployee,
    handleToggleEmployeeStatus,
    handleDeleteEmployee,
    setFilterFrom,
    setFilterTo,
    setFilterEmployeeId,
    setFilterDepartment,
    loadMonitoring,
    handleLogout,
  } = useDashboardController();

  return (
    <div className='min-h-screen bg-black text-white flex '>
      <DashboardSidebar
        isMini={isMini}
        busyAction={busyAction}
        onLogout={handleLogout}
        onNavigate={handleNavigate}
        active={activeView}
        role={user?.role}
      />

      <div className='flex min-h-screen flex-1 flex-col'>
        <DashboardHeader onToggleSidebar={() => setIsMini((prev) => !prev)} />

        <main className='flex-1 overflow-y-auto px-6 py-6 lg:px-10'>
          <div className='flex items-center gap-2 text-sm text-white/50'>
            <span>Beranda</span>
            <ChevronLeft className='h-3 w-3 rotate-180' />
            <span className='text-white'>
              {activeView === 'employees'
                ? 'Data Karyawan'
                : activeView === 'monitoring'
                  ? 'Monitoring Absensi'
                  : 'Dashboard'}
            </span>
          </div>

          <div className='mt-3 text-xs text-white/60'>
            Login sebagai: {user?.email} ({user?.role})
          </div>

          <div className='mt-6 h-[calc(100vh-170px)] rounded-xl border border-white/10 bg-white/5 p-5 lg:p-6 overflow-y-auto'>
            {error ? (
              <div className='mb-4 rounded-lg border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-200'>
                {error}
              </div>
            ) : null}
            {success ? (
              <div className='mb-4 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-3 text-sm text-emerald-200'>
                {success}
              </div>
            ) : null}

            {user?.role === 'EMPLOYEE' ? (
              <EmployeeSelfServiceSection
                latestAttendance={latestAttendance}
                checkInNote={checkInNote}
                checkOutNote={checkOutNote}
                loadingMyAttendances={loadingMyAttendances}
                myAttendances={myAttendances}
                busyAction={busyAction}
                onCheckInNoteChange={setCheckInNote}
                onCheckOutNoteChange={setCheckOutNote}
                onCheckInPhotoChange={setCheckInPhoto}
                onCheckOutPhotoChange={setCheckOutPhoto}
                onCheckInSubmit={handleCheckIn}
                onCheckOutSubmit={handleCheckOut}
              />
            ) : null}

            {user?.role === 'HR_ADMIN' && activeView === 'dashboard' ? (
              <div className='grid gap-5'>
                <EmployeeMasterSection
                  departmentOptions={departmentOptions}
                  busyAction={busyAction}
                  onSubmit={handleCreateEmployee}
                />
              </div>
            ) : null}

            {user?.role === 'HR_ADMIN' && activeView === 'employees' ? (
              <div className='grid gap-5'>
                <EmployeesDataSection
                  loadingEmployees={loadingEmployees}
                  employees={employees}
                  busyAction={busyAction}
                  onToggleStatus={handleToggleEmployeeStatus}
                  onDelete={handleDeleteEmployee}
                />
              </div>
            ) : null}

            {user?.role === 'HR_ADMIN' && activeView === 'monitoring' ? (
              <div className='grid gap-5'>
                <MonitoringAttendanceSection
                  loadingMonitor={loadingMonitor}
                  monitorAttendances={monitorAttendances}
                  employees={employees}
                  departmentOptions={departmentOptions}
                  filterFrom={filterFrom}
                  filterTo={filterTo}
                  filterEmployeeId={filterEmployeeId}
                  filterDepartment={filterDepartment}
                  setFilterFrom={setFilterFrom}
                  setFilterTo={setFilterTo}
                  setFilterEmployeeId={setFilterEmployeeId}
                  setFilterDepartment={setFilterDepartment}
                  loadMonitoring={loadMonitoring}
                />
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
