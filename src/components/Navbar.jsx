import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 text-white '>
            <div className="mycontainer flex justify-between items-center px-4 py-5 h-20">

                <div className="logo font-bold text-white text-2xl">
                    <span className='text-blue-500'> &lt;</span>
                   
                    <span>Pass</span><span className='text-blue-500'>OP/&gt;</span>
                  
                    
                    </div>
                {/* <ul>
                    <li className='flex gap-4 '>
                        <a className='hover:font-bold' href='/'>Home</a>
                        <a className='hover:font-bold' href='#'>About</a>
                        <a className='hover:font-bold' href='#'>Contact</a>
                    </li>
                </ul> */}
                <a href="https://github.com/Mustafaaliansari8" target="_blank" rel="noopener noreferrer" className='text-white bg-blue-600 my-5 mx-2 rounded-full flex justify-between items-center ring-white ring-1 hover:bg-blue-700 transition-colors'> 
                    <img className='invert w-10 p-1' src="/icons/github.svg" alt="github logo" />
                    <div className='font-bold px-2'>GitHub</div>
                </a>
            </div>
        </nav>
    )
}

export default Navbar