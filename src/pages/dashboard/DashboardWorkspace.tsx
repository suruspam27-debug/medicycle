import { Route, Routes } from 'react-router-dom';
import { DashboardLayout } from '../../components/DashboardLayout';
import { useMedicines } from '../../hooks/useMedicines';
import { useNotifications } from '../../hooks/useNotifications';
import { useCollectionPoints } from '../../hooks/useCollectionPoints';
import { useDisposalRecords } from '../../hooks/useDisposalRecords';
import { OverviewPage } from './OverviewPage';
import { MedicinesPage } from './MedicinesPage';
import { ExpiryCalendarPage } from './ExpiryCalendarPage';
import { DisposalTrackerPage } from './DisposalTrackerPage';
import { CollectionPointsPage } from './CollectionPointsPage';
import { SettingsPage } from './SettingsPage';

export function DashboardWorkspace() {
  const {
    medicines,
    loading: medsLoading,
    error: medsError,
    fetchMedicines,
    addMedicine,
    updateMedicine,
    deleteMedicine,
  } = useMedicines();

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications(medicines);

  const {
    collectionPoints,
    loading: cpLoading,
    error: cpError,
  } = useCollectionPoints();

  const {
    records,
    loading: disposalLoading,
    markForDisposal,
    confirmDisposed,
    revertToInventory,
  } = useDisposalRecords();

  const handleMarkDisposal = async (params: {
    medicineId: string;
    collectionPointId: string | null;
    disposalChannelNote: string;
    notes: string;
    markImmediatelyDisposed: boolean;
  }) => {
    await markForDisposal(params);
    await fetchMedicines();
  };

  return (
    <Routes>
      <Route
        element={
          <DashboardLayout
            notifications={notifications}
            unreadCount={unreadCount}
            onMarkRead={markAsRead}
            onMarkAllRead={markAllAsRead}
          />
        }
      >
        <Route
          index
          element={
            <OverviewPage
              medicines={medicines}
              loading={medsLoading}
              onAddMedicine={addMedicine}
            />
          }
        />
        <Route
          path="medicines"
          element={
            <MedicinesPage
              medicines={medicines}
              collectionPoints={collectionPoints}
              loading={medsLoading}
              error={medsError}
              onAdd={addMedicine}
              onUpdate={updateMedicine}
              onDelete={deleteMedicine}
              onMarkDisposal={handleMarkDisposal}
            />
          }
        />
        <Route
          path="calendar"
          element={<ExpiryCalendarPage medicines={medicines} />}
        />
        <Route
          path="disposal"
          element={
            <DisposalTrackerPage
              medicines={medicines}
              records={records}
              collectionPoints={collectionPoints}
              loading={disposalLoading}
              onMarkDisposal={handleMarkDisposal}
              onConfirmDisposed={async (rec) => {
                await confirmDisposed(rec);
                await fetchMedicines();
              }}
              onRevertToInventory={async (rec) => {
                await revertToInventory(rec);
                await fetchMedicines();
              }}
            />
          }
        />
        <Route
          path="collection-points"
          element={
            <CollectionPointsPage
              collectionPoints={collectionPoints}
              loading={cpLoading}
              error={cpError}
            />
          }
        />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
