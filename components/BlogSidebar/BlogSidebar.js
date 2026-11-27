import React from 'react';
import Link from 'next/link'
import about from '/public/images/blog/about-widget.jpg'
import blogs from '../../api/blogs'
import Services from '../../api/Services'
import Image from 'next/image';

const SubmitHandler = (e) => {
    e.preventDefault()
}

const ClickHandler = () => {
    window.scrollTo(10, 0);
}

const BlogSidebar = (props) => {
    return (
        <div className={`col col-lg-4 col-12 ${props.blLeft}`}>
            <div className="blog-sidebar">
                <div className="widget about-widget">
                    <div className="img-holder">
                        <Image src={about} alt="4M Impex Technical Lab" />
                    </div>
                    <h4>4M Impex Technical Lab</h4>
                    <p>Formulation guides, bath care tips, and purity testing insights for jewellery manufacturers and plating job-work workshops.</p>
                    <div className="social">
                        <ul className="clearfix">
                            <li><Link onClick={ClickHandler} href="/contact"><i className="ti-facebook"></i></Link></li>
                            <li><Link onClick={ClickHandler} href="/contact"><i className="ti-twitter-alt"></i></Link></li>
                            <li><Link onClick={ClickHandler} href="/contact"><i className="ti-linkedin"></i></Link></li>
                            <li><Link onClick={ClickHandler} href="/contact"><i className="ti-instagram"></i></Link></li>
                        </ul>
                    </div>
                </div>
                <div className="widget search-widget">
                    <h3>Search Guides</h3>
                    <form onSubmit={SubmitHandler}>
                        <div>
                            <input type="text" className="form-control" placeholder="Search guides..." />
                            <button type="submit"><i className="ti-search"></i></button>
                        </div>
                    </form>
                </div>
                <div className="widget category-widget">
                    <h3>Chemical Categories</h3>
                    <ul>
                        <ul>
                            {Services.map((service, idx) => (
                                <li key={idx}>
                                    <Link onClick={ClickHandler} href={'/service-single/[slug]'} as={`/service-single/${service.slug}`}>
                                        {service.title} <span>0{idx + 1}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </ul>
                </div>
                <div className="widget recent-post-widget">
                    <h3>Related Guides</h3>
                    <div className="posts">
                        {blogs.slice(0, 3).map((blog, bl) => (
                            <div className="post" key={bl}>
                                <div className="img-holder">
                                    <Image src={blog.screens} alt="" />
                                </div>
                                <div className="details">
                                    <h4><Link onClick={ClickHandler} href={'/blog-single/[slug]'} as={`/blog-single/${blog.slug}`}>{blog.title}</Link></h4>
                                    <span className="date">{blog.create_at}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="widget tag-widget">
                    <h3>Tags</h3>
                    <ul>
                        <li><Link onClick={ClickHandler} href="/service">Gold Plating</Link></li>
                        <li><Link onClick={ClickHandler} href="/service">Rose Gold</Link></li>
                        <li><Link onClick={ClickHandler} href="/service">Cyanide-Free</Link></li>
                        <li><Link onClick={ClickHandler} href="/service">Instant White</Link></li>
                        <li><Link onClick={ClickHandler} href="/service">Degreasing</Link></li>
                        <li><Link onClick={ClickHandler} href="/service">Anti-Tarnish</Link></li>
                        <li><Link onClick={ClickHandler} href="/service">COCO</Link></li>
                        <li><Link onClick={ClickHandler} href="/service">Gold Testing</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default BlogSidebar;
