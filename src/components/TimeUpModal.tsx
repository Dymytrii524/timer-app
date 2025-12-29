type Props = {
  open: boolean
  onClose: () => void
}

export function TimeUpModal({ open, onClose }: Props) {
  if (!open) return null

  return (
    <div className="modalOverlay" onClick={onClose} role="presentation">
      <div className="modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <div className="modalIcon">i</div>
        <h2 className="modalTitle">Time&apos;s up!</h2>
        <p className="modalText">Your countdown has finished!</p>
        <button className="modalBtn" onClick={onClose} type="button">
          OK
        </button>
      </div>
    </div>
  )
}
