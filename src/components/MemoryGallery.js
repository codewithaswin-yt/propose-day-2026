export default function MemoryGallery() {
  const images = [
    {
      src: "https://picsum.photos/id/1005/400/300",
      msg: "Our first vacation – you looked so beautiful",
    },
    {
      src: "https://picsum.photos/id/1011/400/300",
      msg: "The day you said I love you",
    },
    // add more
  ];
  return (
    <div className="gallery-page">
      <h1>Digital Memory Lane</h1>
      <p>Hover Photos for hidden messages</p>
      <div className="gallery-grid">
        {images.map((item, i) => (
          <div key={i} className="photo-card">
            <img src={item.src} alt="images" />
            <div className="overlay">{item.msg}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
