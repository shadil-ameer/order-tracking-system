
const allowedTransitions = {
  created: ['picked_up', 'cancelled'],
  picked_up: ['in_transit', 'cancelled'],
  in_transit: ['delivered'],
  delivered: [],
  cancelled: []
};

function validateTransition(oldStatus, newStatus) {
  return allowedTransitions[oldStatus]?.includes(newStatus);
}

module.exports = { validateTransition };
