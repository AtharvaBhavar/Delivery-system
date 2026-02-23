import { Parcel } from '../models/Parcel.js';
import { User } from '../models/User.js';
import { optimizeDispatch } from './aiClient.js';

export async function autoAssignBySubstation(substationId, date) {
  const parcels = await Parcel.find({
    substationId,
    status: 'SCHEDULED',
    'pickup.preferredWindow.date': date
  }).lean();
  const couriers = await User.find({ role: 'COURIER', assignedSubstationId: substationId }).lean();

  const plan = await optimizeDispatch({ parcels, couriers, date, constraints: { minimizeViolations: true } });

  for (const assignment of plan.assignments) {
    await Parcel.findByIdAndUpdate(assignment.parcelId, {
      status: 'ASSIGNED',
      assignedCourierId: assignment.courierId
    });
  }

  return plan;
}
