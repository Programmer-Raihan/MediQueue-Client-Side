import Link from 'next/link'
import React from 'react'
import { FaFacebook, FaInstagramSquare, FaLinkedin } from 'react-icons/fa'
import { FaSquareXTwitter } from 'react-icons/fa6'

export default function Footer() {
    return (
        <div className='bg-blue-900'>
            <footer className='text-white max-w-7xl mx-auto flex justify-between gap-10 py-10'>

                {/* Tutor services links */}
                <div>
                    <p className='font-bold text-xl mb-5'> tutor services</p>
                    <ul className='space-y-2'>
                        <li><Link href="/tutors">Browse tutors

                        </Link>
                        </li>

                        <li>
                            <Link href="/add-tutor">
                                Become a tutor
                            </Link>
                        </li>

                        <li>
                            <Link href="/sessions">
                                My booked sessions
                            </Link>
                        </li>
                        <li>
                            <Link href="/booked-sessions">

                                My booked sessions
                            </Link>
                        </li>
                    </ul>

                </div>
                {/* Contact information */}
                <div>
                    <p className='font-bold text-xl  mb-5'>Contact</p>
                    <ul className='space-y-2'>

                        <li>Email: medique@gmail.com</li>
                        <li>Phone: +88 01888999111</li>
                        <li>Location: Banani, Dhaka, Bangladesh</li>
                    </ul>
                </div>

                {/* Social links */}
                <div>
                    <p className='font-bold text-xl  mb-5'>Social</p>
                    <ul className=' text-2xl flex  space-x-2'>

                        <li>
                            <Link href="/twitter.com"><FaSquareXTwitter />


                            
                            </Link>
                            </li>
                        <li>
                            <Link href="/facbook.com"><FaFacebook />
</Link>
                            
                            </li>
                        <li>
                            <Link href="/instagram.xom"><FaInstagramSquare />

                            
                            </Link>
                            </li>
                        <li>

                            <Link href="/linkedin.com"><FaLinkedin />
</Link>
                            </li>
                    
                    </ul>
                </div>
            </footer>
            <p className='text-white text-center'>&copy; 2026 MediQueue. All rights reserved.</p>
        </div>
    )
}
