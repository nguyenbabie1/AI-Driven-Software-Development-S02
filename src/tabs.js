/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const status = typeof current === 'string'
      ? current.trim().toLowerCase()
      : '';
  const selected = status === 'active' || status === 'done' ? status : 'all';

  const doneCount = tasks.filter(task => task.done === true).length;
  const tabs = [
    ['all', `Tất cả (${tasks.length})`],
    ['active', `Đang làm (${tasks.length - doneCount})`],
    ['done', `Đã xong (${doneCount})`],
  ];

  return tabs
      .map(([key, label]) => (key === selected ? `[${label}]` : label))
      .join(' · ');
}
module.exports = { renderTabs };
