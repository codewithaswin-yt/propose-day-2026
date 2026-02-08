export default function ProposalBox({ opened, setOpened }) {
  const handleOpen = () => !opened && setOpened(true);
  return (
    <div
      className={`proposal-container ${opened ? "opened" : ""}`}
      onClick={handleOpen}
    >
      <div className="gift-box">
        <div className="lid">
          <div className="bow"></div>
        </div>
        <div className="body"></div>
        <div className="ribbon-horizontal"></div>
        <div className="ribbon-vertical"></div>
        <div className="box-label">Open Me</div>
      </div>
      <div className="reveal-content">
        <div className="message">
          <h1>My Dearest Moon,</h1>
          <p>Every moment with you has been magical</p>
          <div className="proposal-question">Will You Marry Me?</div>
          <button className="yes-btn" onClick={() => alert("She said Yes 🥳 ")}>
            Yes I WILL!
          </button>
        </div>
      </div>
    </div>
  );
}
