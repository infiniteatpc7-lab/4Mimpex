import React from 'react';
import Link from 'next/link'
import blog6 from '/public/images/blog-details/author.jpg'
import gl1 from '/public/images/blog/img-1.jpg'
import gl2 from '/public/images/blog/img-2.jpg'
import blogs from '../../api/blogs';
import { useRouter } from 'next/router'
import BlogSidebar from '../BlogSidebar/BlogSidebar.js'
import Image from 'next/image.js';

const BlogSingle = (props) => {
    const router = useRouter()
    const BlogDetails = blogs.find(item => item.slug === router.query.slug) || blogs[0]

    const submitHandler = (e) => {
        e.preventDefault()
    }

    return (
        <section className="wpo-blog-single-section section-padding">
            <div className="container">
                <div className="row">
                    <div className={`col col-lg-8 col-12 ${props.blRight}`}>
                        <div className="wpo-blog-content">
                            <div className="post format-standard-image">
                                <div className="entry-media">
                                    <Image src={BlogDetails?.blogSingleImg} alt={BlogDetails?.title || '4M Impex Technical Guide'} />
                                </div>
                                <div className="entry-meta">
                                    <ul>
                                        <li><i className="fi flaticon-user"></i> By <Link href="/blog">{BlogDetails?.author}</Link> </li>
                                        <li><i className="fi flaticon-comment-white-oval-bubble"></i> Notes {BlogDetails?.comment}</li>
                                        <li><i className="fi flaticon-calendar"></i> {BlogDetails?.create_at}</li>
                                    </ul>
                                </div>
                                <h2>{BlogDetails?.title2}</h2>
                                <p>{BlogDetails?.body1}</p>
                                <blockquote>
                                    {BlogDetails?.quote}
                                </blockquote>
                                <p>{BlogDetails?.body2}</p>

                                <div className="gallery">
                                    <div>
                                        <Image src={gl1} alt="Jewellery plating workflow" />
                                    </div>
                                    <div>
                                        <Image src={gl2} alt="Jewellery chemical bath testing" />
                                    </div>
                                </div>
                            </div>

                            <div className="tag-share clearfix">
                                <div className="tag">
                                    <span>Topics: </span>
                                    <ul>
                                        <li><Link href="/service">Gold Plating</Link></li>
                                        <li><Link href="/service">Cyanide-Free</Link></li>
                                        <li><Link href="/service">Anti-Tarnish</Link></li>
                                    </ul>
                                </div>
                            </div>

                            <div className="author-box">
                                <div className="author-avatar">
                                    <Link href="/about"><Image src={blog6} alt="4M Impex Technical Team" /></Link>
                                </div>
                                <div className="author-content">
                                    <Link href="/about" className="author-name">Author: {BlogDetails?.author}</Link>
                                    <p>4M Impex shares practical workshop guidance on jewellery electroplating baths, cyanide-free make-up solutions, ultrasonic pre-cleaning, anti-tarnish protection, and gold purity testing.</p>
                                    <div className="socials">
                                        <ul className="social-link">
                                            <li><Link href="/contact"><i className="ti-facebook"></i></Link></li>
                                            <li><Link href="/contact"><i className="ti-twitter-alt"></i></Link></li>
                                            <li><Link href="/contact"><i className="ti-linkedin"></i></Link></li>
                                            <li><Link href="/contact"><i className="ti-instagram"></i></Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="more-posts">
                                <div className="previous-post">
                                    <Link href="/blog">
                                        <span className="post-control-link">All Guides</span>
                                        <span className="post-name">Browse all 4M Impex technical articles and plating workflows.</span>
                                    </Link>
                                </div>
                                <div className="next-post">
                                    <Link href="/contact">
                                        <span className="post-control-link">Technical Support</span>
                                        <span className="post-name">Request COA, MSDS, or bath troubleshooting at info@4mimpex.com</span>
                                    </Link>
                                </div>
                            </div>

                            <div className="comments-area">
                                <div className="comment-respond">
                                    <h3 className="comment-reply-title">Ask a Technical Question</h3>
                                    <form onSubmit={submitHandler} id="commentform" className="comment-form">
                                        <div className="form-textarea">
                                            <textarea id="comment" placeholder="Write your question about plating or testing..."></textarea>
                                        </div>
                                        <div className="form-inputs">
                                            <input placeholder="Company / Workshop" type="text" />
                                            <input placeholder="Name" type="text" />
                                            <input placeholder="Email" type="email" />
                                        </div>
                                        <div className="form-submit">
                                            <input id="submit" value="Send Inquiry" type="submit" />
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <BlogSidebar blLeft={props.blLeft} />
                </div>
            </div>
        </section>
    )
}

export default BlogSingle;
