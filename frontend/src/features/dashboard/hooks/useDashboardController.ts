import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth';
import { clearSessionStorage } from '@/features/auth/session/storage';
import { dashboardApi } from '@/features/dashboard/api/dashboard.api';
import { extractDashboardErrorMessage, normalizeDashboardListData } from '@/features/dashboard/lib/dashboard-utils';
import { DEFAULT_DEPARTMENTS } from '@/features/dashboard/model/dashboard.constants';
import { newEmployeeFormSchema } from '@/features/dashboard/model/dashboard.form.schema';
import {
  dashboardAttendanceEnvelopeSchema,
  dashboardAttendancesEnvelopeSchema,
  dashboardEmployeeEnvelopeSchema,
  dashboardEmployeesEnvelopeSchema,
} from '@/features/dashboard/model/dashboard.schemas';
import type { DashboardView, NewEmployeeForm } from '@/features/dashboard/types';
import { type Attendance, type Employee } from '@/entities/workforce/model/workforce.schema';
import { parseWithSchema } from '@/lib/zod-parse';

export function useDashboardController() {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const [isMini, setIsMini] = useState(false);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<DashboardView>('dashboard');

  const handleNavigate = (target: DashboardView) => {
    setActiveView(target);
  };

  useEffect(() => {
    if (user?.role === 'EMPLOYEE' && activeView !== 'dashboard') {
      setActiveView('dashboard');
    }
  }, [user?.role, activeView]);

  const [myAttendances, setMyAttendances] = useState<Attendance[]>([]);
  const [loadingMyAttendances, setLoadingMyAttendances] = useState(false);

  const [monitorAttendances, setMonitorAttendances] = useState<Attendance[]>([]);
  const [loadingMonitor, setLoadingMonitor] = useState(false);

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loadingEmployees, setLoadingEmployees] = useState(false);

  const [checkInNote, setCheckInNote] = useState('');
  const [checkOutNote, setCheckOutNote] = useState('');
  const [checkInPhoto, setCheckInPhoto] = useState<File | null>(null);
  const [checkOutPhoto, setCheckOutPhoto] = useState<File | null>(null);

  const [filterFrom, setFilterFrom] = useState('');
  const [filterTo, setFilterTo] = useState('');
  const [filterEmployeeId, setFilterEmployeeId] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');

  const loadMyAttendances = useCallback(async () => {
    if (user?.role !== 'EMPLOYEE') return;

    setLoadingMyAttendances(true);
    try {
      const res = await dashboardApi.listMineAttendances({ page: 1, limit: 20 });
      const envelope = dashboardAttendancesEnvelopeSchema.safeParse(res.data);
      const listPayload = envelope.success ? envelope.data.data : res.data;
      const normalized = normalizeDashboardListData<Attendance>(listPayload);
      setMyAttendances(normalized.data);
    } catch (loadError) {
      setError(
        extractDashboardErrorMessage(loadError, 'Gagal memuat riwayat absensi pribadi.'),
      );
    } finally {
      setLoadingMyAttendances(false);
    }
  }, [user?.role]);

  const loadEmployees = useCallback(async () => {
    if (user?.role !== 'HR_ADMIN') return;

    setLoadingEmployees(true);
    try {
      const res = await dashboardApi.listEmployees({ page: 1, limit: 50 });
      const envelope = dashboardEmployeesEnvelopeSchema.safeParse(res.data);
      const listPayload = envelope.success ? envelope.data.data : res.data;
      const normalized = normalizeDashboardListData<Employee>(listPayload);
      setEmployees(normalized.data);
    } catch (loadError) {
      setError(extractDashboardErrorMessage(loadError, 'Gagal memuat data karyawan.'));
    } finally {
      setLoadingEmployees(false);
    }
  }, [user?.role]);

  const loadMonitoring = useCallback(async () => {
    if (user?.role !== 'HR_ADMIN') return;

    setLoadingMonitor(true);
    try {
      const res = await dashboardApi.listMonitoringAttendances({
        page: 1,
        limit: 30,
        from: filterFrom || undefined,
        to: filterTo || undefined,
        employeeId: filterEmployeeId || undefined,
        department: filterDepartment || undefined,
      });
      const envelope = dashboardAttendancesEnvelopeSchema.safeParse(res.data);
      const listPayload = envelope.success ? envelope.data.data : res.data;
      const normalized = normalizeDashboardListData<Attendance>(listPayload);
      setMonitorAttendances(normalized.data);
    } catch (loadError) {
      setError(
        extractDashboardErrorMessage(loadError, 'Gagal memuat data monitoring absensi.'),
      );
    } finally {
      setLoadingMonitor(false);
    }
  }, [user?.role, filterFrom, filterTo, filterEmployeeId, filterDepartment]);

  useEffect(() => {
    setError(null);
    setSuccess(null);
    if (!user) return;

    if (user.role === 'EMPLOYEE') {
      loadMyAttendances();
      return;
    }

    loadEmployees();
    loadMonitoring();
  }, [user, loadMyAttendances, loadEmployees, loadMonitoring]);

  useEffect(() => {
    if (user?.role !== 'HR_ADMIN') return;
    if (activeView === 'employees') {
      loadEmployees();
    }
    if (activeView === 'monitoring') {
      loadMonitoring();
    }
  }, [activeView, user?.role, loadEmployees, loadMonitoring]);

  useEffect(() => {
    if (!success) return;
    const timeoutId = window.setTimeout(() => {
      setSuccess(null);
    }, 2500);
    return () => window.clearTimeout(timeoutId);
  }, [success]);

  const latestAttendance = useMemo(() => {
    if (myAttendances.length === 0) return null;
    return myAttendances.reduce((latest, current) => {
      const latestTime = latest.checkInAt
        ? new Date(latest.checkInAt).getTime()
        : new Date(latest.date).getTime();
      const currentTime = current.checkInAt
        ? new Date(current.checkInAt).getTime()
        : new Date(current.date).getTime();
      return currentTime > latestTime ? current : latest;
    }, myAttendances[0]);
  }, [myAttendances]);

  const departmentOptions = useMemo(() => {
    const fromEmployees = employees
      .map((employee) => employee.department?.trim())
      .filter((value): value is string => Boolean(value));
    const merged = new Set<string>([...DEFAULT_DEPARTMENTS, ...fromEmployees]);
    return Array.from(merged).sort((a, b) => a.localeCompare(b));
  }, [employees]);

  const handleCheckIn = async () => {
    setError(null);
    setSuccess(null);

    if (!checkInPhoto) {
      setError('Foto check-in wajib diunggah.');
      return;
    }

    setBusyAction('check-in');
    try {
      const payload = new FormData();
      payload.append('photo', checkInPhoto);
      if (checkInNote.trim()) payload.append('note', checkInNote.trim());

      const res = await dashboardApi.checkIn(payload);
      parseWithSchema(dashboardAttendanceEnvelopeSchema, res.data);

      setCheckInNote('');
      setCheckInPhoto(null);
      setSuccess('Check-in berhasil disimpan.');
      await loadMyAttendances();
    } catch (actionError) {
      setError(
        extractDashboardErrorMessage(
          actionError,
          'Check-in gagal. Pastikan belum check-in hari ini dan format foto benar.',
        ),
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleCheckOut = async () => {
    setError(null);
    setSuccess(null);

    if (!checkOutPhoto) {
      setError('Foto check-out wajib diunggah.');
      return;
    }

    setBusyAction('check-out');
    try {
      const payload = new FormData();
      payload.append('photo', checkOutPhoto);
      if (checkOutNote.trim()) payload.append('note', checkOutNote.trim());

      const res = await dashboardApi.checkOut(payload);
      parseWithSchema(dashboardAttendanceEnvelopeSchema, res.data);

      setCheckOutNote('');
      setCheckOutPhoto(null);
      setSuccess('Check-out berhasil disimpan.');
      await loadMyAttendances();
    } catch (actionError) {
      setError(
        extractDashboardErrorMessage(
          actionError,
          'Check-out gagal. Pastikan sudah check-in hari ini dan belum check-out.',
        ),
      );
    } finally {
      setBusyAction(null);
    }
  };

  const handleCreateEmployee = async (formData: NewEmployeeForm) => {
    setError(null);
    setSuccess(null);

    const parsedForm = newEmployeeFormSchema.safeParse(formData);
    if (!parsedForm.success) {
      setError(parsedForm.error.issues[0]?.message ?? 'Form karyawan tidak valid.');
      return false;
    }
    const validForm = parsedForm.data;

    setBusyAction('create-employee');
    try {
      const res = await dashboardApi.createEmployee({
        name: validForm.name,
        email: validForm.email || undefined,
        password: validForm.password,
        employeeCode: validForm.employeeCode.trim() || undefined,
        department: validForm.department.trim() || undefined,
        position: validForm.position.trim() || undefined,
        status: validForm.status,
      });
      parseWithSchema(dashboardEmployeeEnvelopeSchema, res.data);

      setSuccess('Data karyawan berhasil ditambahkan.');
      await loadEmployees();
      return true;
    } catch (actionError) {
      setError(
        extractDashboardErrorMessage(
          actionError,
          'Gagal menambahkan karyawan. Cek email/password dan duplikasi data.',
        ),
      );
      return false;
    } finally {
      setBusyAction(null);
    }
  };

  const handleToggleEmployeeStatus = async (employee: Employee) => {
    setError(null);
    setSuccess(null);

    const nextStatus = employee.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    setBusyAction(`status-${employee.id}`);

    try {
      const res = await dashboardApi.updateEmployee(employee.id, {
        status: nextStatus,
      });
      parseWithSchema(dashboardEmployeeEnvelopeSchema, res.data);
      setSuccess(`Status ${employee.name} diubah ke ${nextStatus}.`);
      await loadEmployees();
    } catch {
      setError('Gagal mengubah status karyawan.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleDeleteEmployee = async (employee: Employee) => {
    setError(null);
    setSuccess(null);
    setBusyAction(`delete-${employee.id}`);

    try {
      await dashboardApi.deleteEmployee(employee.id);
      setSuccess(`Data ${employee.name} berhasil dihapus.`);
      await Promise.all([loadEmployees(), loadMonitoring()]);
    } catch {
      setError('Gagal menghapus data karyawan.');
    } finally {
      setBusyAction(null);
    }
  };

  const handleLogout = async () => {
    setBusyAction('logout');
    clearSessionStorage();
    setUser(null);
    navigate('/login', { replace: true });
    setBusyAction(null);
  };

  return {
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
  };
}
