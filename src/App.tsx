
function App() {
  return (
    <div className="min-h-screen w-full bg-[#f5f5f5] text-white flex items-center justify-center">
      <div className="flex flex-col items-center justify-center w-full h-full">
        <div className="flex flex-col items-center justify-center">
          <img
            src="/images/zanella_logo.webp"
            alt="Zanella Logo"
            className="w-[640px] max-w-[98vw] h-auto mb-12 drop-shadow-2xl mx-auto pr-3"
            style={{ objectFit: 'contain', display: 'block' }}
          />
          <p className="font-montserrat font-normal text-3xl md:text-5xl tracking-wide text-center mt-2 md:mt-6" style={{ color: 'black' }}>
            Próximamente
          </p>
        </div>
      </div>
    </div>
  );
}

export default App
