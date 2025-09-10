import React, { useEffect } from "react"

const Loading = (props) => {
  const { show } = props
  useEffect(() => { }, [show])

  return show ? (
    <>
      <div
        className="w-screen h-screen fixed bg-slate-500 inset-0 z-[9999] opacity-80">
        <img className="rounded-full absolute right-[42%] translate-y-72 w-64" src={ 'image/muangyang.png'} />
      </div>
    </>
  ) : (
    <>

    </>
  )
}

export default Loading