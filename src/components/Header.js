import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import logo from '../assets/images/logo.png';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className=''>
            <div className='bg-[#FCF5F6]'>
                <div className='flex h-[40px] bg-[#FCF5F6] container mx-auto items-center'>
                    <ul className='hidden lg:flex gap-4 content-center mx-3'>
                        <li className='text-[#808080]'><i className="fa-solid fa-phone text-[#808080]"></i> HOTLINE: <span className='text-[#996633]'> 093 596 35 94 </span></li>
                        <li className='text-[#808080]'><i className="fa-brands fa-facebook-f text-[#808080]"></i> FACEBOOK: <a className='text-[#996633]' href="https://www.facebook.com/1309kimoanh" title="Oanh Vũ Spa"> Oanh Vũ Spa & Nail </a></li>
                        <li className='text-[#808080]'><i className="fa-solid fa-clock text-[#808080]"></i> GIỜ LÀM VIỆC: <span className='text-[#996633]'> 8h30 - 21h30 </span></li>
                    </ul>

                    <p className='lg:hidden text-[#000] mx-auto'>
                        OanhVuSpa kính chào quý khách!
                    </p>

                    <ul className='hidden lg:flex gap-4 ml-auto mx-3'>
                        <li>
                            <a href="https://www.facebook.com/1309kimoanh" target="_blank" className='text-[#808080]'><i className="fa-brands fa-facebook-f"></i></a>
                        </li>
                        <li> 
                            <a href="https://www.instagram.com/explore/locations/102323275813456/oanh-vu-spa-nail/" target="_blank" className='text-[#808080]'><i className="fa-brands fa-instagram"></i></a> 
                        </li>
                        <li> 
                            <a href="https://www.tiktok.com/@kimoanh.1309" target="_blank" className='text-[#808080]'><i className="fa-brands fa-tiktok"></i></a> 
                        </li>
                    </ul>
                </div>
            </div>

            <div className='bg-customBrown'>
                <div className='flex h-[70px] container mx-auto items-center bg-customBrown'>
                    <a href="#">
                        <img src={logo} alt="logo" className='h-[70px] w-[100%]' />
                    </a>
                    
                    {/* Icon 3 gạch ngang cho màn hình nhỏ */}
                    <div className='ml-auto lg:hidden'>
                        <button onClick={toggleMenu} className='text-white p-2'>
                            <i className="fa-solid fa-bars text-2xl"></i>
                        </button>
                    </div>

                    {/* Menu cho màn hình lớn */}
                    <ul className='hidden lg:flex h-[70px] gap-6 ml-auto mx-3 items-center'>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <Link to="/" className='text-[#ffffff] text-[300]'>TRANG CHỦ</Link>
                        </li>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <Link to="/GioiThieu" className='text-[#ffffff] text-[300]'>GIỚI THIỆU</Link>
                        </li>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <a href="#" className='text-[#ffffff] text-[300]'>DỊCH VỤ</a>
                        </li>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <a href="#" className='text-[#ffffff] text-[300]'>SẢN PHẨM</a>
                        </li>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <a href="#" className='text-[#ffffff] text-[300]'>TIN TỨC</a>
                        </li>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <a href="#" className='text-[#ffffff] text-[300]'>LIÊN HỆ</a>
                        </li>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <a href="#" className='text-[#ffffff] text-[300]'>
                                <i className="fa-solid fa-cart-shopping"></i>
                            </a>
                        </li>
                        <li className='hover:bg-[#CD853F] p-2 rounded'>
                            <a href="#" className='text-[#ffffff] text-[300]'>
                                <i className="fa-solid fa-user"></i>
                            </a>
                        </li>
                    </ul>

                    {/* Menu ẩn hiện cho màn hình nhỏ */}
                    {isMenuOpen && (
                        <ul className='lg:hidden absolute top-[110px] right-0 bg-[#CD853F] w-full p-4'>
                            <li className='p-2 border-b border-[#996633]'>
                                <a href="#" className='text-white'>TRANG CHỦ</a>
                            </li>
                            <li className='p-2 border-b border-[#996633]'>
                                <a href="#" className='text-white'>GIỚI THIỆU</a>
                            </li>
                            <li className='p-2 border-b border-[#996633]'>
                                <a href="#" className='text-white'>DỊCH VỤ</a>
                            </li>
                            <li className='p-2 border-b border-[#996633]'>
                                <a href="#" className='text-white'>SẢN PHẨM</a>
                            </li>
                            <li className='p-2 border-b border-[#996633]'>
                                <a href="#" className='text-white'>TIN TỨC</a>
                            </li>
                            <li className='p-2'>
                                <a href="#" className='text-white'>LIÊN HỆ</a>
                            </li>
                        </ul>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;
