import { useState } from 'react';
import { Check, Plus, Save } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import type { AdminAccommodation, MaintenanceStatus } from '../types';

interface RoomManagementProps {
  rooms: AdminAccommodation[];
  onRefresh: () => Promise<void>;
}

export function RoomManagement({ rooms, onRefresh }: RoomManagementProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formState, setFormState] = useState<{
    room_name: string;
    max_occupancy: number;
    standard_tariff: number;
    weekend_tariff: string;
    is_active: boolean;
    maintenance_status: MaintenanceStatus;
    description: string;
  } | null>(null);

  const [showNewUnit, setShowNewUnit] = useState(false);
  const [newUnit, setNewUnit] = useState({
    room_code: '',
    room_name: '',
    category: 'A-Frame Cottage',
    max_occupancy: 3,
    standard_tariff: 0,
    weekend_tariff: '',
    description: '',
    cover_photo: '/images/property-exterior-deck.jpg',
  });

  const startEdit = (room: AdminAccommodation) => {
    setEditingId(room.id);
    setError(null);
    setFormState({
      room_name: room.room_name,
      max_occupancy: room.max_occupancy,
      standard_tariff: Number(room.standard_tariff || 0),
      weekend_tariff: room.weekend_tariff !== null ? String(room.weekend_tariff) : '',
      is_active: room.is_active,
      maintenance_status: room.maintenance_status,
      description: room.description,
    });
  };

  const handleSave = async (id: string) => {
    if (!supabase || !formState) return;
    setSaving(true);
    setError(null);

    const { error: updateErr } = await supabase
      .from('accommodations')
      .update({
        room_name: formState.room_name.trim(),
        max_occupancy: formState.max_occupancy,
        standard_tariff: formState.standard_tariff,
        weekend_tariff: formState.weekend_tariff ? Number(formState.weekend_tariff) : null,
        is_active: formState.is_active,
        maintenance_status: formState.maintenance_status,
        description: formState.description.trim(),
      })
      .eq('id', id);

    setSaving(false);
    if (updateErr) {
      setError(updateErr.message);
      return;
    }
    setEditingId(null);
    setSavedId(id);
    setTimeout(() => setSavedId(null), 2500);
    await onRefresh();
  };

  const handleCreateUnit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    setError(null);

    const slug = `${newUnit.room_name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const { error: insertErr } = await supabase.from('accommodations').insert({
      room_code: newUnit.room_code.trim().toUpperCase(),
      slug,
      room_name: newUnit.room_name.trim(),
      category: newUnit.category,
      max_occupancy: newUnit.max_occupancy,
      standard_tariff: newUnit.standard_tariff,
      weekend_tariff: newUnit.weekend_tariff ? Number(newUnit.weekend_tariff) : null,
      is_active: true,
      maintenance_status: 'operational',
      description: newUnit.description.trim(),
      cover_photo: newUnit.cover_photo,
      sort_order: rooms.length + 1,
    });

    setSaving(false);
    if (insertErr) {
      setError(insertErr.message);
      return;
    }
    setShowNewUnit(false);
    setNewUnit({
      room_code: '',
      room_name: '',
      category: 'A-Frame Cottage',
      max_occupancy: 3,
      standard_tariff: 0,
      weekend_tariff: '',
      description: '',
      cover_photo: '/images/property-exterior-deck.jpg',
    });
    await onRefresh();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#073D25] sm:text-3xl">
            Accommodation Units &amp; Tariffs
          </h2>
          <p className="text-xs text-[#073D25]/75">
            Update standard/weekend tariffs, toggle active availability, or mark units under maintenance.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNewUnit((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#073D25] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#073D25] hover:bg-[#073D25] hover:text-white cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Bookable Unit
        </button>
      </div>

      {error && (
        <p role="alert" className="rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-900">
          {error}
        </p>
      )}

      {showNewUnit && (
        <form
          onSubmit={handleCreateUnit}
          className="space-y-4 rounded-md border border-[#D9AD32]/60 bg-white p-5 shadow-sm"
        >
          <h3 className="font-serif text-xl font-semibold text-[#073D25]">
            Add Verified Bookable Unit
          </h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Room Code *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. FN-AFC-02"
                value={newUnit.room_code}
                onChange={(e) => setNewUnit({ ...newUnit, room_code: e.target.value })}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Room Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. A-Frame Cottage 2"
                value={newUnit.room_name}
                onChange={(e) => setNewUnit({ ...newUnit, room_name: e.target.value })}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Category
              </label>
              <select
                value={newUnit.category}
                onChange={(e) => setNewUnit({ ...newUnit, category: e.target.value })}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 px-3 text-sm"
              >
                <option>A-Frame Cottage</option>
                <option>Forest View Cottage</option>
                <option>Valley View Suite</option>
              </select>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Max Occupancy
              </label>
              <input
                type="number"
                min={1}
                value={newUnit.max_occupancy}
                onChange={(e) =>
                  setNewUnit({ ...newUnit, max_occupancy: Math.max(1, Number(e.target.value) || 1) })
                }
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Standard Tariff (INR)
              </label>
              <input
                type="number"
                min={0}
                value={newUnit.standard_tariff}
                onChange={(e) =>
                  setNewUnit({ ...newUnit, standard_tariff: Math.max(0, Number(e.target.value) || 0) })
                }
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Weekend Tariff (Optional)
              </label>
              <input
                type="number"
                min={0}
                value={newUnit.weekend_tariff}
                onChange={(e) => setNewUnit({ ...newUnit, weekend_tariff: e.target.value })}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 px-3 text-sm"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="min-h-[42px] rounded-sm bg-[#073D25] px-5 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer"
            >
              {saving ? 'Saving...' : 'Create Unit'}
            </button>
            <button
              type="button"
              onClick={() => setShowNewUnit(false)}
              className="min-h-[42px] rounded-sm border border-[#073D25]/25 px-4 text-xs font-semibold uppercase text-[#073D25] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rooms.map((room) => {
          const isEditing = editingId === room.id && formState;
          return (
            <div
              key={room.id}
              className="flex flex-col rounded-md border border-[#073D25]/15 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B5134]">
                    {room.room_code} • {room.category}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#073D25]">
                    {room.room_name}
                  </h3>
                </div>
                {savedId === room.id && (
                  <span className="inline-flex items-center gap-1 rounded-sm bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-900">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Saved
                  </span>
                )}
              </div>

              {isEditing ? (
                <div className="mt-4 space-y-3 text-xs">
                  <div>
                    <label className="mb-1 block font-semibold">Room Name</label>
                    <input
                      type="text"
                      value={formState.room_name}
                      onChange={(e) => setFormState({ ...formState, room_name: e.target.value })}
                      className="min-h-[40px] w-full rounded-sm border border-[#073D25]/25 px-2.5 text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block font-semibold">Standard Tariff (₹)</label>
                      <input
                        type="number"
                        min={0}
                        value={formState.standard_tariff}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            standard_tariff: Math.max(0, Number(e.target.value) || 0),
                          })
                        }
                        className="min-h-[40px] w-full rounded-sm border border-[#073D25]/25 px-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold">Weekend Tariff (₹)</label>
                      <input
                        type="number"
                        min={0}
                        value={formState.weekend_tariff}
                        onChange={(e) =>
                          setFormState({ ...formState, weekend_tariff: e.target.value })
                        }
                        className="min-h-[40px] w-full rounded-sm border border-[#073D25]/25 px-2.5 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block font-semibold">Max Occupancy</label>
                      <input
                        type="number"
                        min={1}
                        value={formState.max_occupancy}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            max_occupancy: Math.max(1, Number(e.target.value) || 1),
                          })
                        }
                        className="min-h-[40px] w-full rounded-sm border border-[#073D25]/25 px-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold">Maintenance</label>
                      <select
                        value={formState.maintenance_status}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            maintenance_status: e.target.value as MaintenanceStatus,
                          })
                        }
                        className="min-h-[40px] w-full rounded-sm border border-[#073D25]/25 px-2 text-sm"
                      >
                        <option value="operational">Operational</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="blocked">Blocked</option>
                      </select>
                    </div>
                  </div>
                  <label className="flex items-center gap-2 pt-1 font-semibold">
                    <input
                      type="checkbox"
                      checked={formState.is_active}
                      onChange={(e) =>
                        setFormState({ ...formState, is_active: e.target.checked })
                      }
                    />
                    Active for Bookings
                  </label>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => handleSave(room.id)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-sm bg-[#073D25] px-3 text-xs font-semibold uppercase text-white cursor-pointer"
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      {saving ? 'Saving...' : 'Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="min-h-[40px] rounded-sm border border-[#073D25]/25 px-3 text-xs font-semibold text-[#073D25] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="mt-2 text-xs leading-relaxed text-[#073D25]/80">
                    {room.description}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-[#073D25]/10 pt-3 text-xs">
                    <div>
                      <dt className="text-[#073D25]/60">Max Guests</dt>
                      <dd className="font-semibold">{room.max_occupancy}</dd>
                    </div>
                    <div>
                      <dt className="text-[#073D25]/60">Standard Tariff</dt>
                      <dd className="font-semibold">
                        {room.standard_tariff > 0 ? `₹${room.standard_tariff}` : 'Not set'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#073D25]/60">Weekend Tariff</dt>
                      <dd className="font-semibold">
                        {room.weekend_tariff ? `₹${room.weekend_tariff}` : '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#073D25]/60">Status</dt>
                      <dd className="font-semibold capitalize">
                        {room.is_active ? room.maintenance_status : 'Inactive'}
                      </dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => startEdit(room)}
                    className="mt-auto pt-4 text-left text-xs font-semibold uppercase tracking-wider text-[#0B5134] underline cursor-pointer"
                  >
                    Edit Tariff / Status
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
