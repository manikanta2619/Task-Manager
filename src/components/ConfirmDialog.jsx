import Modal from './Modal';

function ConfirmDialog({ open, title = 'Confirm', message, onConfirm, onCancel }) {
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <p className="text-sm text-slate-600">{message}</p>
      <div className="mt-4 flex justify-end gap-2">
        <button className="rounded border px-3 py-1" onClick={onCancel}>Cancel</button>
        <button className="rounded bg-red-500 px-3 py-1 text-white" onClick={onConfirm}>Confirm</button>
      </div>
    </Modal>
  );
}

export default ConfirmDialog;
