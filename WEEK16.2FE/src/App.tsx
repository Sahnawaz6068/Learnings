

function App() {


  return (
    <div className='h-screen w-full bg-slate-950 pt-4 text-green-500 '>
      <div className='bg-slate-900 text-green-300 font-bold text-3xl flex justify-center py-5 rounded-full'>Real Time Chat APPLICATION</div>  
      <div className="flex justify-center ">
        <div className="bg-slate-800 rounded-lg pt-8 mt-18 w-96 h-[520px] flex flex-col justify-end ">
        <div>
          <div className=" mb-10 w-fit ml-12 ">
          <input className="bg-white p-2 rounded-lg" type="text" />
          <button className="bg-blue-500 ml-2 rounded-md p-2 px-4 text-white font-semibold">Send</button>
        </div>
        </div>
      </div>
      </div>
    </div>
  )
}
// 1:37:00 FrontEnd And Websocket Backend Connection.

export default App
