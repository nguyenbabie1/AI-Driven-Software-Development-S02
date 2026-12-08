/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || !Number.isFinite(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }

  const today = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const counts = new Map();
  for (const { done, due, assignee } of tasks) {
    if (done === true || typeof due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(due)) continue;
    const dueDay = Number(due.replaceAll('-', ''));
    if (dueDay >= today) continue;

    const name = (typeof assignee === 'string' ? assignee.trim() : '') || 'Chưa giao';
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return Object.fromEntries(counts);
}
module.exports = { countOverdueByAssignee };
