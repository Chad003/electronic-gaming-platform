export default function GameFrame() {
  return (
    <div
      className="fixed inset-0 z-4 h-full w-full backdrop-blur-[2vmin]"
      style={{
        backgroundColor: "rgba(var(--alphabg2), 0.4)",
      }}
    >
      <iframe src="https://jili.com"  className="h-full w-full" />

      <div className="floater">
        <img
          src="/assets/img/asset-icons/assistive-touch/assistive-logo.webp"
          alt="Assistive Touch"
        />

        <div className="menu-list">
          <div className="menu-item">
            <div className="icon">
              <img
                src="/assets/img/asset-icons/assistive-touch/assistive-exit.svg"
                alt="Exit"
              />
            </div>
            <label>Exit</label>
          </div>
        </div>
      </div>
    </div>
  );
}
