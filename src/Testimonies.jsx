import React from 'react'

function Testimonies() {

    const testinmonyList=[
        {id:1,content:"Good App",user:"Ajith"},
        {id:2,content:"Average kind of services. But good enough",user:"Kiran"},
        {id:3,content:"Good App,Will suggest to my friends",user:"Hari"},
    ]

  return (
    <>
        <h2 className="text-center">
            Testimonies
        </h2>
        <div className='container-fluid d-flex justify-content-around flex-wrap'>
            {testinmonyList.map(item=>(
                <div className='border border-3 border-dark p-3 rounded'>
                    <p>
                        {item.content}
                    </p>
                    <h5 className='text-end'>- {item.user}</h5>
                </div>
            ))}
        </div>
    </>
  )
}

export default Testimonies